// Learning paths: curated routes through the library.
import type { DB } from './db.ts';
import { AppError, notFound } from './errors.ts';
import type { AssetType, PathDetail, PathSummary } from '../shared/schema.ts';

interface PathData {
  id: string;
  title: string;
  summary: string;
  steps: Array<{ assetId: string; note: string }>;
}

/** Insert or replace a path and its steps (paths are curated content, not user-edited). */
export function upsertPath(db: DB, p: PathData, position: number): void {
  const exists = db.prepare('SELECT 1 FROM assets WHERE id = ?');
  for (const s of p.steps) if (!exists.get(s.assetId)) throw new AppError(400, `Path “${p.id}” refers to unknown entry “${s.assetId}”`);
  db.prepare(
    `INSERT INTO paths (id, title, summary, position) VALUES (?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET title = excluded.title, summary = excluded.summary, position = excluded.position`,
  ).run(p.id, p.title, p.summary, position);
  db.prepare('DELETE FROM path_steps WHERE path_id = ?').run(p.id);
  const step = db.prepare('INSERT INTO path_steps (path_id, position, asset_id, note) VALUES (?, ?, ?, ?)');
  p.steps.forEach((s, i) => step.run(p.id, i, s.assetId, s.note));
}

type StepRow = { path_id: string; position: number; asset_id: string; code: string; note: string; title: string; type: AssetType; domain_id: string; summary: string };

function stepRows(db: DB, pathId?: string): StepRow[] {
  return db
    .prepare(
      `SELECT s.path_id, s.position, s.asset_id, s.note, a.code, a.title, a.type, a.domain_id, a.summary
         FROM path_steps s JOIN assets a ON a.id = s.asset_id
        WHERE a.deleted_at IS NULL ${pathId ? 'AND s.path_id = @pathId' : ''}
        ORDER BY s.path_id, s.position`,
    )
    .all(pathId ? { pathId } : {}) as StepRow[];
}

export function listPaths(db: DB): PathSummary[] {
  const paths = db.prepare('SELECT id, code, title, summary FROM paths ORDER BY position').all() as Array<{ id: string; code: string; title: string; summary: string }>;
  const steps = stepRows(db);
  return paths.map((p) => {
    const own = steps.filter((s) => s.path_id === p.id);
    return {
      ...p,
      steps: own.length,
      domains: [...new Set(own.map((s) => s.domain_id))],
      entries: own.map((s) => s.asset_id),
    };
  });
}

export function getPath(db: DB, id: string): PathDetail {
  const p = db.prepare('SELECT id, code, title, summary FROM paths WHERE id = ?').get(id) as { id: string; code: string; title: string; summary: string } | undefined;
  if (!p) throw notFound('Path');
  const steps = stepRows(db, id);
  return {
    ...p,
    steps: steps.map((s) => ({
      position: s.position,
      note: s.note,
      asset: { id: s.asset_id, code: s.code, title: s.title, type: s.type, domainId: s.domain_id, summary: s.summary },
    })),
  };
}
