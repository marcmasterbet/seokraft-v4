import { spamReason } from '../../../lib/spamFilter';
import { upsertProspect, event, advance } from '../../../lib/crmStore';
import { NextResponse, after } from 'next/server';
import { checkAndRecordQuota, isTransient, createFactAudit } from '../../../lib/auditEngine';
import { buildBulletinMail, fmt20 } from '../../../components/auditTypes';

export const runtime = 'nodejs';
export const maxDuration = 180;

const emailPattern = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

function clean(value: unknown, maxLength: number) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function oneLine(value: string) {
  return value.replace(/[\r\n\t]+/g, ' ');
}

/* Protection anti-abus : limite d'envois par adresse IP (mémoire de l'instance, au mieux). */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

/* Seuls les envois depuis le site lui-même sont acceptés. */
function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const o = new URL(origin).host;
    const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || '';
    return o === host || o === 'www.seokraft.fr' || o === 'seokraft.fr';
  } catch {
    return false;
  }
}


/* Adresse du site à auditer : http(s) uniquement, nom de domaine obligatoire. */
function normaliseUrl(value: string) {
  const v = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const u = new URL(v);
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes('.')) return '';
    return u.toString().slice(0, 300);
  } catch {
    return '';
  }
}

export async function POST(request: Request) {
  try {
    if (!sameOrigin(request)) return NextResponse.json({ error: 'Origine refusée' }, { status: 403 });
    if (!(request.headers.get('content-type') || '').includes('application/json')) {
      return NextResponse.json({ error: 'Requête invalide' }, { status: 415 });
    }
    const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'inconnu';
    if (tooMany(ip)) return NextResponse.json({ error: 'Trop de demandes' }, { status: 429 });
    const raw = await request.text();
    if (raw.length > 5000) return NextResponse.json({ error: 'Requête trop longue' }, { status: 413 });
    const data = JSON.parse(raw) as Record<string, unknown>;
    if (clean(data.website, 200)) return NextResponse.json({ ok: true });
    /* Robot : formulaire rempli en moins d'une seconde et demie (même avec le remplissage automatique du navigateur, un humain met plus longtemps). */
    if (typeof data.t !== 'number' || data.t < 1500) { console.warn('Robot bloqué (audit) : formulaire trop rapide', data.t); return NextResponse.json({ ok: true }); }

    const name = oneLine(clean(data.name, 120));
    const email = clean(data.email, 254);
    const url = normaliseUrl(oneLine(clean(data.url, 300)));
    /* Origine de la demande (page d'audit LinkedIn), notée dans la fiche CRM. */
    const source = clean(data.source, 20) === 'linkedin' ? 'linkedin' : '';
    /* Type de demande : audit Google (par défaut) ou audit de visibilité dans les IA (fait à la main par Marc). */
    const kind = clean(data.type, 10) === 'ia' ? 'ia' : '';

    if (!emailPattern.test(email) || !name || !url) {
      return NextResponse.json({ error: 'Données invalides' }, { status: 400 });
    }
    /* Spam : même réponse qu'une demande normale, mais aucun audit lancé et aucun e-mail. */
    /* Inutile d'auditer seokraft.fr depuis la page publique : demande ignorée. */
    if (/(^|\.)seokraft\.fr$/i.test(new URL(url).hostname)) { console.warn('Demande ignorée (audit de seokraft.fr)', email); return NextResponse.json({ ok: true }); }
    const spam = spamReason({ email, name, url });
    if (spam) { console.warn('Spam bloqué (audit)', spam); return NextResponse.json({ ok: true }); }

    const key = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;
    if (!key || !to || !from) {
      console.error('Variables Resend manquantes');
      return NextResponse.json({ error: 'Service non configuré' }, { status: 503 });
    }

    /* Audit de visibilité dans les IA : rien d'automatique, Marc fait l'analyse à la main. Mêmes limites que l'audit Google (compteurs séparés). */
    if (kind === 'ia') {
      after(async () => {
        const host = new URL(url).hostname.replace(/^www\./, '');
        const quota = await checkAndRecordQuota(url, email, 'ia');
        let subject = `SEOKRAFT — Audit IA : ${host}`;
        let crmLink = '';
        try {
          const p = await upsertProspect({ email, website: url }, { source: 'audit', contactName: name, email, website: url, company: host }, (x) => {
            advance(x, 'audit_demande');
            x.history.push(event(`Demande d’audit de visibilité dans les IA reçue${quota.ok ? '' : ' · limite atteinte'}` + (source ? ' · venue de LinkedIn' : '')));
          });
          crmLink = `FICHE DANS LE CRM : https://www.seokraft.fr/crm?p=${p.id}\n\n`;
        } catch (e) { console.error('CRM (audit IA)', e instanceof Error ? e.message : e); }
        if (!quota.ok) subject += ' — limite atteinte';
        const content = [
          'NOUVELLE DEMANDE D’AUDIT DE VISIBILITÉ DANS LES IA (à livrer sous 3 jours ouvrés)',
          '',
          `Prénom : ${name}`,
          `Email : ${email}`,
          `Site à analyser : ${url}`,
          source ? 'Origine : LinkedIn' : '',
          '',
          crmLink + (quota.ok
            ? 'À faire : poser les 30 questions à ChatGPT, Gemini et Perplexity, puis vérifier ce que le site répond. Rien n’est parti au prospect.'
            : `Limite atteinte : ${quota.reason} (protection contre les abus). À toi de voir si la demande est sérieuse.`),
        ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ from, to: [to], reply_to: email, subject, text: content }),
          signal: AbortSignal.timeout(10000),
        }).catch((e) => { console.error('Erreur Resend (audit IA)', e); return null; });
        if (res && !res.ok) console.error('Erreur Resend (audit IA)', res.status, (await res.text().catch(() => '')).slice(0, 500));
      });
      return NextResponse.json({ ok: true });
    }

    /* Réponse immédiate au visiteur ; l'analyse se fait ensuite et le résultat part par e-mail à Marc. */
    const firstName = name.split(/\s+/)[0] || '';
    after(async () => {
      let report = '';
      let subject = `SEOKRAFT — Audit gratuit : ${new URL(url).hostname}`;
      const tool = `https://www.seokraft.fr/outil-audit?${new URLSearchParams({ url, prenom: firstName })}`;
      /* L'audit part automatiquement dès la demande (sans IA, sans coût). Les quotas protègent seulement contre les abus. */
      const quota = await checkAndRecordQuota(url, email);
      if (!quota.ok) {
        subject += ' — non lancé automatiquement';
        report = `Audit NON lancé automatiquement : ${quota.reason} (protection contre les abus).\nSi la demande est sérieuse, lance-le en un clic depuis l’outil (adresse et prénom déjà remplis) : ${tool}`;
      } else try {
        /* Une panne passagère (serveur occupé) relance l'audit une fois, 5 secondes plus tard. */
        const run = await createFactAudit(url).catch(async (e) => { if (!isTransient(e)) throw e; await new Promise((ok) => setTimeout(ok, 5000)); return createFactAudit(url); });
        const b = run.bulletin;
        const top = (b.facts?.problems ?? []).map((id) => b.facts!.points.find((p) => p.id === id)!).filter(Boolean);
        subject = `SEOKRAFT — Audit gratuit : ${b.host} — ${fmt20(b.global)}/20`;
        report = [
          `NOTE DU SITE : ${fmt20(b.global)}/20 — ${b.verdict}`,
          top.length ? 'Les points mis en avant dans l’audit :' : 'Aucun problème important trouvé.',
          ...top.map((p, i) => `${i + 1}. ${p.title}`),
          run.speedError ? (process.env.PSI_API_KEY ? '⚠ Google n’a pas répondu à temps pour la mesure de vitesse : relance l’audit depuis l’outil dans quelques minutes avant d’envoyer.' : '⚠ Mesure de vitesse Google indisponible : ajoute la variable PSI_API_KEY dans Vercel, puis relance.') : '',
          '',
          '1) RELIRE L’AUDIT (en ligne, téléchargeable en PDF) :',
          `https://www.seokraft.fr/bulletin/${b.id}`,
          '',
          '2) MAIL À ENVOYER AU PROSPECT (copier-coller, rien n’est parti tout seul) :',
          `À : ${email}`,
          '────────────────────────',
          buildBulletinMail(b, firstName),
          '────────────────────────',
        ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
      } catch (e) {
        report = `L’analyse automatique n’a pas abouti (${e instanceof Error ? e.message : 'erreur'}).\nRelance-la en un clic depuis l’outil : ${tool}`;
        subject += ' — analyse à relancer';
      }
      /* Rangement dans le CRM (sans jamais bloquer le mail à Marc). */
      try {
        const done = /^NOTE DU SITE : ([\d,]+)\/20/.exec(report);
        const bid = /\/bulletin\/([a-f0-9]{24})/.exec(report)?.[1] || '';
        const p = await upsertProspect({ email, website: url }, { source: 'audit', contactName: name, email, website: url, company: new URL(url).hostname.replace(/^www\./, '') }, (x) => {
          if (bid) { x.bulletinId = bid; x.score = done ? Number(done[1].replace(',', '.')) : x.score; }
          advance(x, 'audit_demande');
          x.history.push(event((bid ? `Demande d’audit gratuit reçue · note ${done?.[1] ?? '?'}/20` : `Demande d’audit gratuit reçue · ${subject.split(' — ').pop()}`) + (source ? ' · venue de LinkedIn' : '')));
        });
        report = `FICHE DANS LE CRM : https://www.seokraft.fr/crm?p=${p.id}\n\n${report}`;
      } catch (e) { console.error('CRM (audit)', e instanceof Error ? e.message : e); }
      const content = `NOUVELLE DEMANDE D'AUDIT GRATUIT (à livrer sous 24 h)\n\nPrénom : ${name}\nEmail : ${email}\nSite à auditer : ${url}\n\n${report}`;
      if (process.env.AUDIT_DEBUG === '1') console.log('AUDIT-MAIL', subject, '\n' + content);
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, to: [to], reply_to: email, subject, text: content }),
        signal: AbortSignal.timeout(10000),
      }).catch((e) => { console.error('Erreur Resend (audit)', e); return null; });
      if (res && !res.ok) console.error('Erreur Resend (audit)', res.status, (await res.text().catch(() => '')).slice(0, 500));
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Erreur formulaire audit', err);
    return NextResponse.json({ error: 'Requête invalide' }, { status: 400 });
  }
}
