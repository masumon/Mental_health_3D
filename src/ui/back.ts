/**
 * The phone's back button closes an open sheet before it leaves the page.
 * An open sheet puts one entry on the history. Closing it by hand takes that entry away again.
 */
export interface Stack {
  readonly state: unknown;
  pushState(data: unknown, title: string): void;
  back(): void;
}
const isSheet = (s: Stack) => (s.state as { sheet?: number } | null)?.sheet === 1;

let close: (() => void) | null = null;
let armed = false;
let skip = false;
let listening = false;
let timer: ReturnType<typeof setTimeout> | undefined;

export function onPop(stack: Stack) {
  if (skip) {
    skip = false;
    return;
  }
  if (armed) {
    armed = false;
    const c = close;
    close = null;
    c?.();
  } else if (isSheet(stack)) {
    // A link inside a sheet leaves the sheet's entry behind; nobody should have to press back twice for it.
    skip = true;
    stack.back();
  }
}
/** Call when a sheet opens; call the answer when it closes. One sheet that replaces another keeps the same entry. */
export function holdBack(onClose: () => void, stack: Stack = window.history): () => void {
  if (!listening && typeof window !== 'undefined') {
    listening = true;
    window.addEventListener('popstate', () => onPop(window.history));
  }
  clearTimeout(timer);
  close = onClose;
  if (!armed) {
    stack.pushState({ sheet: 1 }, '');
    armed = true;
  }
  return () => {
    if (close !== onClose) return;
    close = null;
    timer = setTimeout(() => {
      if (close || !armed) return;
      armed = false;
      if (isSheet(stack)) {
        skip = true;
        stack.back();
      }
    }, 0);
  };
}

/**
 * How many of the app's own pages lie behind this one, written on each entry of the history, so that it holds after a reload.
 * The first page has none: going back from there would leave the app.
 */
export interface Trail {
  readonly state: unknown;
  replaceState(data: unknown, title: string): void;
}
const LEAF = '#/calendar';
let depth = 0;
let last = '';
const depthOf = (s: Trail) => (s.state as { n?: number } | null)?.n;

export function step(hash: string, s: Trail = window.history) {
  const n = depthOf(s);
  // Hiding behind the calendar and coming back replaces the entry; it is no step.
  if (n !== undefined) depth = n;
  else if (s.state === null) {
    if (last && last !== LEAF && hash !== LEAF) depth++;
    s.replaceState({ n: depth }, '');
  }
  last = hash;
}
export const canGoBack = (s: Trail = window.history) => (depthOf(s) ?? 0) > 0;
