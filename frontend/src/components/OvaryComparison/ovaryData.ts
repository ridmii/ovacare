// ─── Types ────────────────────────────────────────────────────────────────────

export type PartKey = 'size' | 'follicles' | 'stroma';

export interface OvaryConfig {
  /** World-space X position of the ovary group */
  xPosition: number;
  /** [x, y, z] ellipsoid semi-radii for the outer shell */
  radii: [number, number, number];
  /** Central-tissue (stroma) sphere radius = radii * sizeFactor */
  sizeFactor: number;
  /** Base color of the central tissue mesh */
  stromaColor: string;
  /** Base emissive intensity of the stroma (acts as a glow) */
  stromaBaseGlow: number;
  /** Number of follicles */
  follicleCount: number;
  /** Follicle centres are placed at (radii * atFactor) — controls depth */
  follicleAtFactor: number;
  /** Per-follicle radii; a single value means uniform; array means per-follicle */
  follicleRadii: number | number[];
}

export interface PartInfo {
  label: string;
  healthy: string;
  pcos: string;
}

// ─── Ovary configs ────────────────────────────────────────────────────────────

export const HEALTHY_OVARY: OvaryConfig = {
  xPosition: -1.9,
  radii: [1.0, 0.7, 0.6],
  sizeFactor: 0.5,
  stromaColor: '#e7a596',
  stromaBaseGlow: 0.1,
  follicleCount: 7,
  follicleAtFactor: 0.66,
  follicleRadii: [0.2, 0.11, 0.1, 0.12, 0.1, 0.11, 0.1],
};

export const PCOS_OVARY: OvaryConfig = {
  xPosition: 1.9,
  radii: [1.35, 0.95, 0.8],
  sizeFactor: 0.62,
  stromaColor: '#cf6f5f',
  stromaBaseGlow: 0.35,
  follicleCount: 22,
  follicleAtFactor: 0.84,
  follicleRadii: 0.075,
};

export const PART_DATA: Record<PartKey, PartInfo> = {
  size: {
    label: 'Size',
    healthy: 'Usually under 10 mL in volume.',
    pcos: 'Often enlarged, at 10 mL or more in at least one ovary.',
  },
  follicles: {
    label: 'Follicles',
    healthy:
      'A few follicles at different stages. Usually one becomes dominant and releases an egg each cycle.',
    pcos: '20 or more small follicles (2–9 mm) per ovary, often lined up near the edge like a string of pearls. They tend to stall, so ovulation can be irregular.',
  },
  stroma: {
    label: 'Central tissue',
    healthy: 'Looks normal on ultrasound.',
    pcos: 'Often looks brighter and more prominent on ultrasound. It is common in PCOS scans, but it is not part of the formal criteria.',
  },
};

export const PILL_BUTTONS: { key: PartKey; label: string }[] = [
  { key: 'size', label: 'Size' },
  { key: 'follicles', label: 'Follicles' },
  { key: 'stroma', label: 'Central tissue' },
];

// ─── Type guard ───────────────────────────────────────────────────────────────

const VALID_PARTS = new Set<string>(['size', 'follicles', 'stroma']);

export function isPartKey(value: unknown): value is PartKey {
  return typeof value === 'string' && VALID_PARTS.has(value);
}
