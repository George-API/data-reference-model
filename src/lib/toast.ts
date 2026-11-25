import { useSyncExternalStore } from 'react';

interface Toast {
  id: number;
  message: string;
  tone?: 'neutral' | 'error';
}

let toasts: Toast[] = [];
let nextId = 1;
const subs = new Set<() => void>();
const emit = () => subs.forEach((s) => s());

export function dismiss(id: number) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

/** Show a brief, non-blocking message. */
export function toast(message: string, opts: Omit<Toast, 'id' | 'message'> = {}) {
  const t: Toast = { id: nextId++, message, ...opts };
  toasts = [...toasts.slice(-2), t];
  emit();
  window.setTimeout(() => dismiss(t.id), 4000);
}

function subscribe(cb: () => void) {
  subs.add(cb);
  return () => subs.delete(cb);
}

export function useToasts() {
  return useSyncExternalStore(subscribe, () => toasts);
}
