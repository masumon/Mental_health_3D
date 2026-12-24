// One picture of the body from its name. Used by the app (React) and by the story tools (Node), so both always show the same.

/** How strongly the drawn body answers at each age. Values for the picture, never a measurement. */
export function forAge(scenes, physiology, ageId = 'adult') {
  const age = scenes.ages.find((a) => a.id === ageId),
    rest = scenes.bodies.rest;
  if (!age) throw new Error(`Unknown age: ${ageId}`);
  const keep = (n, lo, hi) => Math.round(Math.min(hi, Math.max(lo, n)) * 100) / 100;
  return {
    heartRate: keep(rest.heartRate + age.rest + (physiology.heartRate - rest.heartRate) * age.rise, 40, 160),
    breathRate: keep(physiology.breathRate + age.breath, 4, 40),
    breathDepth: physiology.breathDepth,
    tension: keep(physiology.tension * Math.min(1.1, age.rise + 0.1), 0, 1),
  };
}

/**
 * @param scenes  src/content/body-scenes.json
 * @param partIds every part id of src/content/anatomy.json; what the moment does not name is hidden
 * @param id      name of the moment
 */
export function picture(scenes, partIds, id, ageId = 'adult') {
  const m = scenes.moments[id];
  if (!m) throw new Error(`Unknown body moment: ${id}. The list is in src/content/body-scenes.json`);
  const look = scenes.looks[m.look];
  const parts = Object.fromEntries(partIds.map((p) => [p, 'hidden']));
  for (const p of [...look.ghost, ...(m.ghost ?? [])]) parts[p] = 'ghost';
  for (const p of [...look.solid, ...(m.solid ?? [])]) parts[p] = 'solid';
  for (const p of m.ghost ?? []) parts[p] = 'ghost';
  for (const p of m.hidden ?? []) parts[p] = 'hidden';
  return {
    view: m.view,
    parts,
    highlight: [...m.highlight],
    labels: [...m.labels],
    paths: [...m.paths],
    physiology: forAge(scenes, scenes.bodies[m.body], ageId),
    cut: m.cut ?? 0,
    ease: m.ease,
    narrow: m.narrow ?? 0,
  };
}

/** The outline that goes with an age. A child's is one for girls and boys. Without one, it is the model itself, a grown man. */
export const shapeOf = (ageId = 'adult', sex = 'man') =>
  ageId === 'child' ? 'child' : ageId === 'teen' ? (sex === 'woman' ? 'girl' : 'teen') : sex === 'woman' ? 'woman' : undefined;
