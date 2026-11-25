// Personal actions on the read-only catalogue: saving entries and recording views.
import { api, invalidate, patch } from './api.ts';
import { toast } from './toast.ts';

const pending = new Set<string>();

/** Toggle Saved. The star flips at once; a second press while the first is in flight is ignored. */
export async function setSaved(id: string, saved: boolean) {
  if (pending.has(id)) return;
  pending.add(id);
  const key = `/assets/${id}`;
  patch<{ saved: boolean }>(key, (a) => ({ ...a, saved }));
  try {
    await api(key + '/saved', { method: saved ? 'PUT' : 'DELETE' });
  } catch (e) {
    patch<{ saved: boolean }>(key, (a) => ({ ...a, saved: !saved }));
    toast(e instanceof Error ? e.message : 'Something went wrong', { tone: 'error' });
  } finally {
    pending.delete(id);
    // Lists carry the saved mark too.
    invalidate('/assets?');
  }
}

/** Note that an entry was opened. Fire and forget: nothing on screen depends on the answer. */
export function recordView(id: string) {
  api(`/assets/${id}/view`, { method: 'POST' }).catch(() => {});
}
