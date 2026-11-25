import { randomUUID } from 'node:crypto';
import type { DB } from './db.ts';
import { AppError } from './errors.ts';
import { now } from './assets.ts';
import { SYMMETRIC_RELATIONS, type RelationBasis, type RelationType } from '../shared/schema.ts';

interface RelationRecord {
  id: string;
  fromId: string;
  toId: string;
  type: RelationType;
  basis: RelationBasis;
  note: string;
}

function assertLive(db: DB, id: string, field: string) {
  if (!db.prepare('SELECT 1 FROM assets WHERE id = ? AND deleted_at IS NULL').get(id)) {
    throw new AppError(400, 'That entry does not exist', { [field]: 'Choose an existing entry' });
  }
}

function assertNoDuplicate(db: DB, fromId: string, toId: string, type: RelationType) {
  const dup = db
    .prepare(
      `SELECT id FROM relations WHERE type = @type AND
        ((from_id = @fromId AND to_id = @toId) OR (@symmetric AND from_id = @toId AND to_id = @fromId))`,
    )
    .get({ type, fromId, toId, symmetric: SYMMETRIC_RELATIONS.has(type) ? 1 : 0 });
  if (dup) throw new AppError(409, 'These entries are already linked this way', { type: 'Choose a different relationship' });
}

export function createRelation(
  db: DB,
  input: Omit<RelationRecord, 'id'>,
  opts: { id?: string; origin?: 'starter' | 'user'; at?: string } = {},
): RelationRecord {
  return db.transaction(() => {
    assertLive(db, input.fromId, 'fromId');
    assertLive(db, input.toId, 'toId');
    if (input.fromId === input.toId) throw new AppError(400, 'An entry cannot link to itself', { toId: 'Choose another entry' });
    assertNoDuplicate(db, input.fromId, input.toId, input.type);
    const id = opts.id ?? randomUUID();
    const at = opts.at ?? now();
    db.prepare(
      `INSERT INTO relations (id, from_id, to_id, type, basis, note, origin, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(id, input.fromId, input.toId, input.type, input.basis, input.note, opts.origin ?? 'user', at, at);
    return { id, ...input };
  })();
}
