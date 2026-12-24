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
