import { NextResponse } from 'next/server';
import { loadBulletin, saveBulletin } from '../../../../lib/auditEngine';
import { rejudge, type Judgments } from '../../../../components/factAudit';
import { upsertProspect, event } from '../../../../lib/crmStore';

export const runtime = 'nodejs';

/* Relecture de Marc : il juge ce qu'un programme ne sait pas évaluer (promesse, textes tournés vers le client,
   réponses aux questions), et la note est recalculée. Accès : mot de passe de l'outil d'audit. */
function authorised(request: Request) {
  const expected = process.env.AUDIT_TOOL_PASSWORD;
  const given = request.headers.get('x-audit-key') || '';
  if (!expected || given.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ given.charCodeAt(i);
  return diff === 0;
}
const pick = (v: unknown): 'ok' | 'bad' | undefined => (v === 'ok' || v === 'bad' ? v : undefined);

export async function POST(request: Request) {
  if (!authorised(request)) return NextResponse.json({ error: 'Accès refusé' }, { status: 401 });
  const d = (await request.json().catch(() => ({}))) as { id?: unknown; jugements?: Record<string, unknown> };
  const b = typeof d.id === 'string' ? await loadBulletin(d.id) : null;
  if (!b?.facts) return NextResponse.json({ error: 'Audit introuvable.' }, { status: 404 });
  const j: Judgments = { promesse: pick(d.jugements?.promesse), client: pick(d.jugements?.client), objections: pick(d.jugements?.objections) };
  const { report, global } = rejudge(b.facts, j);
  const next = { ...b, global, facts: report, verdict: report.verdictTitle, essentiel: report.verdictSub, positives: report.strengths,
    priorities: report.problems.map((id) => report.points.find((p) => p.id === id)!).map((p) => ({ level: p.status === 'bad' ? 'critique' as const : 'important' as const, title: p.title, text: p.text })) };
  await saveBulletin(next, true);
  try {
    await upsertProspect({ website: b.url }, { source: 'outil', website: b.url }, (x) => {
      if (x.bulletinId === b.id) { x.score = global; x.history.push(event(`Audit relu · note ${String(global).replace('.', ',')}/20`)); }
    });
  } catch (e) { console.error('CRM (relecture)', e instanceof Error ? e.message : e); }
  return NextResponse.json(next);
}
