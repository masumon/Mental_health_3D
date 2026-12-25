import * as THREE from 'three';
import { worn } from './shape';

interface LabelItem {
  id: string;
  button: HTMLButtonElement;
  line: SVGLineElement;
  dot: SVGCircleElement;
  anchors: THREE.Vector3[];
  shown: boolean;
}

/**
 * Screen-space labels with leader lines. They are real buttons, so the same labels
 * work for touch, mouse, keyboard and screen readers.
 */
export class LabelLayer {
  private readonly svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  private readonly items = new Map<string, LabelItem>();
  private readonly v = new THREE.Vector3();

  constructor(
    private readonly root: HTMLElement,
    private readonly onPick: (id: string) => void,
  ) {
    this.svg.setAttribute('aria-hidden', 'true');
    this.svg.classList.add('label-lines');
    root.append(this.svg);
  }

  set(id: string, text: string, anchors: [number, number, number][]) {
    if (this.items.has(id)) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'label3d';
    button.textContent = text;
    button.dataset.part = id;
    button.hidden = true;
    button.addEventListener('click', () => this.onPick(id));
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('r', '3.5');
    this.svg.append(line, dot);
    this.root.append(button);
    this.items.set(id, { id, button, line, dot, anchors: anchors.map((a) => new THREE.Vector3(...a)), shown: false });
  }

  show(ids: string[], selected: string | null) {
    for (const item of this.items.values()) {
      item.shown = ids.includes(item.id);
      item.button.hidden = !item.shown;
      item.button.setAttribute('aria-pressed', String(item.id === selected));
      item.line.style.display = item.dot.style.display = item.shown ? '' : 'none';
    }
  }

  /** Places labels in two side columns ordered by height, so they never cover each other. */
  layout(camera: THREE.Camera, width: number, height: number, turn: THREE.Quaternion, under = 0, over = 0) {
    const rows: { item: LabelItem; x: number; y: number; w: number; h: number }[] = [];
    for (const item of this.items.values()) {
      if (!item.shown) continue;
      let best = Infinity;
      let x = 0;
      let y = 0;
      for (const a of item.anchors) {
        const [ax, ay, az] = worn([a.x, a.y, a.z]);
        this.v.set(ax, ay, az).applyQuaternion(turn).project(camera);
        if (this.v.z < best) {
          best = this.v.z;
          x = (this.v.x * 0.5 + 0.5) * width;
          y = (-this.v.y * 0.5 + 0.5) * height;
        }
      }
      rows.push({ item, x, y, w: item.button.offsetWidth, h: item.button.offsetHeight });
    }
    rows.sort((a, b) => a.x - b.x);
    const half = Math.ceil(rows.length / 2);
    this.column(rows.slice(0, half), 'left', width, height - under, over);
    this.column(rows.slice(half), 'right', width, height - under, over);
  }

  private column(
    rows: { item: LabelItem; x: number; y: number; w: number; h: number }[],
    side: 'left' | 'right',
    width: number,
    height: number,
    over: number,
  ) {
    const gap = 6;
    // Below the bar, and on the left below the small note that stands under it.
    const top = Math.max(40, over + (side === 'left' ? 34 : 8));
    // Leaves room for the 3D buttons in the lower right corner.
    const bottom = height - (side === 'right' ? 66 : 10);
    rows.sort((a, b) => a.y - b.y);
    let cursor = top;
    const ys = rows.map((r) => {
      const y = Math.max(cursor, r.y - r.h / 2);
      cursor = y + r.h + gap;
      return y;
    });
    let limit = bottom;
    for (let i = rows.length - 1; i >= 0; i--) {
      ys[i] = Math.min(ys[i]!, limit - rows[i]!.h);
      limit = ys[i]! - gap;
    }
    rows.forEach((r, i) => {
      const left = side === 'left' ? 10 : width - r.w - 10;
      const y = Math.max(0, ys[i]!);
      r.item.button.style.transform = `translate(${left.toFixed(1)}px,${y.toFixed(1)}px)`;
      const x1 = side === 'left' ? left + r.w : left;
      r.item.line.setAttribute('x1', String(x1));
      r.item.line.setAttribute('y1', String(y + r.h / 2));
      r.item.line.setAttribute('x2', r.x.toFixed(1));
      r.item.line.setAttribute('y2', r.y.toFixed(1));
      r.item.dot.setAttribute('cx', r.x.toFixed(1));
      r.item.dot.setAttribute('cy', r.y.toFixed(1));
    });
  }

  dispose() {
    this.root.replaceChildren();
    this.items.clear();
  }
}
