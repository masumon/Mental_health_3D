import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { differs, lookOf } from '../../src/engine/roomCache';

const wall = (m: THREE.Material = new THREE.MeshStandardMaterial()) => new THREE.Mesh(new THREE.BoxGeometry(), m);

describe('a room kept as a picture', () => {
  it('keeps a plain wall, and sees when it moves, changes colour or is hidden', () => {
    const mesh = wall(),
      was = lookOf(mesh)!;
    expect(differs(was, lookOf(mesh)!)).toBe(false);
    mesh.position.x = 0.1;
    mesh.updateMatrixWorld();
    expect(differs(was, lookOf(mesh)!)).toBe(true);
    mesh.position.x = 0;
    mesh.updateMatrixWorld();
    (mesh.material as THREE.MeshStandardMaterial).color.set('#000');
    expect(differs(was, lookOf(mesh)!)).toBe(true);
    const lamp = wall();
    const lit = lookOf(lamp)!;
    lamp.visible = false;
    expect(differs(lit, lookOf(lamp)!)).toBe(true);
  });
  it('never keeps glass, leaves or a surface with its own shader', () => {
    expect(lookOf(wall(new THREE.MeshStandardMaterial({ transparent: true })))).toBeNull();
    expect(lookOf(wall(new THREE.ShaderMaterial()))).toBeNull();
    const leaves = new THREE.MeshStandardMaterial();
    leaves.defines = { FOLIAGE: 1 };
    expect(lookOf(wall(leaves))).toBeNull();
  });
});
