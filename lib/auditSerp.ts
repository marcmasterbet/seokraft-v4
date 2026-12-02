/* Visibilité réelle sur Google : on fait la recherche « métier + ville » et on regarde si le site apparaît.
   Service utilisé : serper.dev (clé SERPER_API_KEY, uniquement côté serveur). Sans clé, sans métier ou sans ville
   identifiés, la vérification n'est pas faite et ne pèse pas dans la note. */
import type { AuditResult, Check } from '../components/auditTypes';

const norm = (x: string) => x.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/* Métiers reconnus dans le titre, le titre principal ou les titres des pages. Le premier trouvé dans le titre gagne. */
export const TRADES = ['plombier', 'chauffagiste', 'électricien', 'menuisier', 'ébéniste', 'charpentier', 'couvreur', 'zingueur', 'maçon', 'carreleur', 'peintre en bâtiment', 'plaquiste', 'façadier',
  'serrurier', 'vitrier', 'paysagiste', 'jardinier', 'élagueur', 'pisciniste', 'terrassier', 'cuisiniste', 'ramoneur', 'étancheur', 'climatisation', 'pompe à chaleur', 'isolation', 'rénovation',
  'garagiste', 'garage automobile', 'carrossier', 'contrôle technique', 'auto-école', 'taxi', 'vtc', 'ambulance', 'déménageur', 'dépannage',
  'coiffeur', 'salon de coiffure', 'barbier', 'institut de beauté', 'esthéticienne', 'onglerie', 'tatoueur', 'spa', 'massage',
  'boulangerie', 'pâtisserie', 'boucherie', 'traiteur', 'restaurant', 'pizzeria', 'brasserie', 'fleuriste', 'caviste', 'épicerie', 'opticien', 'bijouterie', 'pressing', 'cordonnier',
  'ostéopathe', 'kinésithérapeute', 'dentiste', 'orthodontiste', 'vétérinaire', 'psychologue', 'sophrologue', 'naturopathe', 'hypnothérapeute', 'diététicienne', 'podologue', 'orthophoniste', 'infirmière', 'sage-femme',
  'avocat', 'notaire', 'expert-comptable', 'comptable', 'architecte', 'géomètre', 'agence immobilière', 'courtier', 'assurance', 'diagnostic immobilier',
  'photographe', 'vidéaste', 'graphiste', 'imprimerie', 'agence web', 'community manager', 'coach sportif', 'salle de sport', 'professeur de yoga', 'école de danse', 'crèche', 'conciergerie',
  'nettoyage', 'ménage', 'aide à domicile', 'pompes funèbres', 'hôtel', 'gîte', 'chambre d’hôtes', 'camping', 'location de voiture', 'informatique', 'dépannage informatique'];

export function detectTrade(r: AuditResult): string {
  const zones = [r.title, r.content?.h1 || '', r.content?.description || '', ...(r.pagesDetail ?? []).map((p) => `${p.title} ${p.h1}`)].map(norm);
  for (const z of zones) {
    const hit = TRADES.filter((t) => new RegExp(`(^|[^a-z])${norm(t).replace(/[’' -]/g, "['’ -]?")}`).test(z)).sort((a, b) => b.length - a.length)[0];
    if (hit) return hit;
  }
  return '';
}

export function detectCity(r: AuditResult): string {
  const c = r.checks.find((x) => x.id === 'title-local');
  return c && c.status !== 'warn' ? (/\(([^)]+)\)/.exec(c.detail)?.[1] ?? '') : '';
}

/* Annuaires et réseaux : ce ne sont pas des concurrents, on ne les cite pas. */
const NOT_RIVAL = /pagesjaunes|facebook|instagram|linkedin|tripadvisor|yelp|mappy|google\.|wikipedia|leboncoin|starofservice|houzz|habitatpresto|travaux\.com|societe\.com|pappers|youtube|tiktok|indeed|doctolib|planity|thefork|ooreka|118|annuaire|trustpilot|hellowork|pinterest/i;
const hostOf = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, '').toLowerCase(); } catch { return ''; } };
const frDay = (d: Date) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' });

/* Le détail suit toujours la même forme, relue par components/factAudit.ts :
   « Recherche « métier ville » du 2 décembre 2026 : position 14. En tête : a.fr, b.fr, c.fr. » (ou « absent des 30 premiers résultats ») */
export async function serpCheck(r: AuditResult, forced = ''): Promise<Check | null> {
  const key = process.env.SERPER_API_KEY;
  if (!key) return null;
  const trade = detectTrade(r); const city = detectCity(r);
  const query = forced.trim().slice(0, 80) || (trade && city ? `${trade} ${city}` : '');
  if (!query) return null;
  try {
    const res = await fetch(process.env.SERP_BASE_URL || 'https://google.serper.dev/search', { method: 'POST', signal: AbortSignal.timeout(12000),
      headers: { 'X-API-KEY': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ q: query, gl: 'fr', hl: 'fr', num: 30 }) });
    if (!res.ok) return null;
    const data = (await res.json()) as { organic?: { link?: string; position?: number }[] };
    const organic = (data.organic ?? []).filter((o) => o.link);
    if (!organic.length) return null;
    const site = r.host.replace(/^www\./, '').toLowerCase();
    const idx = organic.findIndex((o) => { const h = hostOf(o.link!); return h === site || h.endsWith(`.${site}`) || site.endsWith(`.${h}`); });
    const pos = idx < 0 ? 0 : organic[idx].position || idx + 1;
    const rivals = [...new Set(organic.map((o) => hostOf(o.link!)).filter((h) => h && h !== site && !NOT_RIVAL.test(h)))].slice(0, 3);
    const where = pos ? `position ${pos}` : `absent des ${Math.max(10, Math.min(30, organic.length))} premiers résultats`;
    return { id: 'serp', cat: 'google', label: 'Trouvé sur Google (métier + ville)', weight: 3,
      status: !pos ? 'bad' : pos > 10 ? 'warn' : 'ok',
      detail: `Recherche « ${query} » du ${frDay(new Date())} : ${where}.${rivals.length ? ` En tête : ${rivals.join(', ')}.` : ''}`,
      advice: pos && pos <= 10 ? 'Rien à faire.' : 'Travailler le référencement local : métier et ville dans les titres, une page par service, fiche Google à jour.' };
  } catch { return null; }
}

/* Site récent : Google met plusieurs mois à classer un nouveau site, il serait injuste de le noter comme « introuvable ».
   On lit la date d'enregistrement du nom de domaine dans le registre public (RDAP). Inconnue = site traité normalement. */
export const YOUNG_DAYS = 183;
const registrable = (host: string) => { const p = host.replace(/^www\./, '').split('.'); const three = p.length > 2 && /^(co|com|org|net|gouv|asso|tm)$/.test(p[p.length - 2]) && p[p.length - 1].length === 2; return p.slice(three ? -3 : -2).join('.'); };
export async function siteAgeCheck(host: string, declaredRecent = false): Promise<Check | null> {
  const mk = (detail: string): Check => ({ id: 'site-age', cat: 'google', label: 'Ancienneté du site', status: 'warn', detail, advice: 'Laisser à Google le temps de classer le site, et travailler dès maintenant le référencement local.' });
  if (declaredRecent) return mk('Site indiqué comme récent (moins de 6 mois).');
  try {
    const res = await fetch(`${process.env.RDAP_BASE_URL || 'https://rdap.org/domain/'}${registrable(host)}`, { signal: AbortSignal.timeout(8000), headers: { accept: 'application/rdap+json' } });
    if (!res.ok) return null;
    const data = (await res.json()) as { events?: { eventAction?: string; eventDate?: string }[] };
    const reg = data.events?.find((e) => e.eventAction === 'registration')?.eventDate;
    const t = reg ? new Date(reg).getTime() : NaN;
    if (Number.isNaN(t)) return null;
    const days = Math.floor((Date.now() - t) / 86400000);
    if (days < 0 || days >= YOUNG_DAYS) return null;
    return mk(`Nom de domaine enregistré le ${frDay(new Date(t))} (il y a ${days < 45 ? `${days} jours` : `${Math.round(days / 30)} mois`}).`);
  } catch { return null; }
}
