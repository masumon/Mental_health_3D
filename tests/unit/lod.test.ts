import * as THREE from 'three';
import { expect, test } from 'vitest';
import { copy } from '../../src/stage/lod';

test('a point copied straight from the file is the point three.js reads', () => {
  const mixed = new THREE.InterleavedBuffer(new Int16Array([9, 32767, -32768, 100, 9, -5, 0, 16000]), 4),
    a = new THREE.InterleavedBufferAttribute(mixed, 3, 1, true),
    plain = new THREE.BufferAttribute(new Float32Array([1, -2, 3, 4, 5, -6]), 3);
  for (const x of [a, plain]) {
    const out = new Float32Array(12);
    copy(x, out, 6, 3);
    for (let i = 0; i < 2; i++) for (const [k, v] of [x.getX(i), x.getY(i), x.getZ(i)].entries()) expect(out[i * 6 + 3 + k]).toBeCloseTo(v, 5);
  }
});
