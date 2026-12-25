/** Finds the best picture this phone can keep up with, and remembers it. Pure: no DOM, no three.js. */
export interface Step {
  ratio: number;
  /** Shadows are redrawn at every n-th picture. 0: only when the scene changes, then left standing. */
  shadowEvery: number;
  lens: boolean;
}
/** From lightest to richest. */
export const STEPS: readonly Step[] = [
  { ratio: 0.8, shadowEvery: 0, lens: false },
  { ratio: 1, shadowEvery: 0, lens: false },
  { ratio: 1, shadowEvery: 4, lens: false },
  { ratio: 1.25, shadowEvery: 2, lens: false },
  { ratio: 1.5, shadowEvery: 2, lens: true },
];
const SKIP = 30,
  WINDOW = 45,
  SLOW = 36,
  FAST = 20;

export class Governor {
  private times: number[] = [];
  private skip = SKIP;
  private slow = 0;
  private good = 0;
  at: number;
  private ceiling: number;
  constructor(at = 1, ceiling = STEPS.length - 1) {
    this.ceiling = Math.min(Math.max(0, ceiling), STEPS.length - 1);
    this.at = Math.min(Math.max(0, at), this.ceiling);
  }
  /** Call after a new shot, a loaded file or a return to the app: those pauses say nothing about the phone. */
  settle() {
    this.times = [];
    this.skip = SKIP;
  }
  /** One frame's time in ms. True when the step has changed and should be applied and saved. */
  frame(ms: number): boolean {
    if (this.skip > 0) {
      this.skip--;
      return false;
    }
    this.times.push(ms);
    if (this.times.length < WINDOW) return false;
    const p75 = this.times.sort((a, b) => a - b)[Math.floor(WINDOW * 0.75)]!;
    this.times = [];
    this.slow = p75 > SLOW ? this.slow + 1 : 0;
    this.good = p75 <= FAST ? this.good + 1 : 0;
    if (this.slow >= 2 && this.at > 0) {
      this.ceiling = this.at - 1; // this step was tried and failed; do not try it again today
      return this.go(-1);
    }
    if (this.good >= 4 && this.at < this.ceiling) return this.go(1);
    return false;
  }
  private go(by: number) {
    this.at += by;
    this.slow = this.good = 0;
    this.settle();
    return true;
  }
  save() {
    return { at: this.at, ceiling: this.ceiling };
  }
}
