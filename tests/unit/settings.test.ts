import { afterAll, expect, test, vi } from 'vitest';

// The module asks the page about motion as soon as it loads, so a page stands in here.
vi.stubGlobal('window', {
  matchMedia: () => ({ matches: false, addEventListener: () => {} }),
  MindShell: { bars: () => {}, textScale: () => 1.3 },
});
afterAll(() => vi.unstubAllGlobals());

test("the phone's letter size is the app's first choice", async () => {
  const { getSettings, scaleFrom } = await import('../../src/ui/settings');
  expect([0.85, 1, 1.1, 1.15, 1.3, 1.5, 2].map((s) => scaleFrom(s))).toEqual([1, 1, 1.15, 1.15, 1.3, 1.5, 1.5]);
  expect(scaleFrom()).toBe(1);
  expect(getSettings().textScale).toBe(1.3);
});
