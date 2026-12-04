import { get, writable } from 'svelte/store';

export type ToastKind = 'info' | 'success' | 'error';

export interface ToastOptions {
  kind?: ToastKind;
  duration?: number;
}

export interface Toast {
  id: number;
  message: string;
  kind: ToastKind;
  duration: number;
  remaining: number;
  startedAt: number;
}

const MAX_VISIBLE = 5;
const DEFAULT_DURATION = 5000;

const items = writable<Toast[]>([]);

/** Read-only list of the toasts currently on screen. */
export const toasts = { subscribe: items.subscribe };

const timers = new Map<number, ReturnType<typeof setTimeout>>();
let nextId = 1;

function disarm(id: number): void {
  const timer = timers.get(id);
  if (timer !== undefined) {
    clearTimeout(timer);
    timers.delete(id);
  }
}

function arm(toast: Toast): void {
  disarm(toast.id);
  timers.set(
    toast.id,
    setTimeout(() => dismiss(toast.id), toast.remaining)
  );
}

/**
 * Show a toast. Returns the id so callers can dismiss it early.
 * A duration of 0 keeps the toast open until it is dismissed.
 */
export function push(message: string, options: ToastOptions = {}): number {
  const duration = Math.max(0, options.duration ?? DEFAULT_DURATION);
  const toast: Toast = {
    id: nextId++,
    message,
    kind: options.kind ?? 'info',
    duration,
    remaining: duration,
    startedAt: Date.now()
  };

  items.update((list) => {
    const next = [...list, toast];
    const overflow = Math.max(0, next.length - MAX_VISIBLE);
    for (const dropped of next.slice(0, overflow)) {
      disarm(dropped.id);
    }
    return next.slice(overflow);
  });

  if (duration > 0) {
    arm(toast);
  }

  return toast.id;
}

export function dismiss(id: number): void {
  disarm(id);
  items.update((list) => list.filter((toast) => toast.id !== id));
}

/** Freeze the countdown, e.g. while the pointer is over the toast. */
export function pause(id: number): void {
  const toast = get(items).find((entry) => entry.id === id);
  if (!toast || toast.duration === 0) return;

  disarm(id);
  const elapsed = Date.now() - toast.startedAt;
  items.update((list) =>
    list.map((entry) =>
      entry.id === id
        ? { ...entry, remaining: Math.max(0, entry.remaining - elapsed) }
        : entry
    )
  );
}

/** Continue a paused countdown with whatever time is left. */
export function resume(id: number): void {
  const toast = get(items).find((entry) => entry.id === id);
  if (!toast || toast.duration === 0) return;

  const resumed: Toast = {
    ...toast,
    remaining: Math.max(toast.remaining, 1),
    startedAt: Date.now()
  };
  items.update((list) =>
    list.map((entry) => (entry.id === id ? resumed : entry))
  );
  arm(resumed);
}

/** Dismiss every toast at once. */
export function clear(): void {
  for (const id of timers.keys()) {
    disarm(id);
  }
  items.set([]);
}
