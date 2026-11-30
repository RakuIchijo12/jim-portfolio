/**
 * The sunset over Davao, as a few flat layers: a palm, the mountain range
 * (Mt. Apo on the left), and the city skyline with its lit windows. All of
 * it is computed once, at module scope, from a seeded generator, so the
 * server and the browser draw exactly the same shapes and nothing is
 * recomputed per render. The sky, the sun and the sea are CSS.
 */

const r1 = (n: number) => Math.round(n * 10) / 10;

/** A small seeded PRNG (mulberry32), so the skyline is stable. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Palm ─────────────────────────────────────────────────────────────── */

type Pt = [number, number];

const CROWN: Pt = [190, 150];

function trunkPath() {
  const p0: Pt = [140, 600];
  const p1: Pt = [118, 380];
  const p2 = CROWN;
  const left: Pt[] = [];
  const right: Pt[] = [];
  const steps = 22;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const cx = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0];
    const cy = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1];
    const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
    const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    // Tapers from the base to the crown, with a slight swell at each ring.
    const w = 15 * (1 - t) + 6.5 * t + (i % 3 === 0 ? 1.4 : 0);
    left.push([cx + nx * w, cy + ny * w]);
    right.push([cx - nx * w, cy - ny * w]);
  }
  const pts = [...left, ...right.reverse()];
  return `M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L")}Z`;
}

/** One frond: a drooping midrib with a feathered outline. */
function frondPath(angle: number, length: number, droop: number, width: number) {
  const a = (angle * Math.PI) / 180;
  const n = 16;
  const mid: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const s = i / n;
    mid.push([
      CROWN[0] + Math.cos(a) * length * s,
      CROWN[1] + Math.sin(a) * length * s + droop * length * s * s,
    ]);
  }
  const top: Pt[] = [];
  const bottom: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const s = i / n;
    const [x, y] = mid[i];
    const [px, py] = mid[Math.max(0, i - 1)];
    const [qx, qy] = mid[Math.min(n, i + 1)];
    const dx = qx - px;
    const dy = qy - py;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    // Widest a third of the way out, closing to a point at the tip; every
    // other point pulls in, which reads as separate leaflets.
    const profile = Math.sin(Math.PI * Math.min(1, s * 1.15)) ** 0.7;
    const jag = i % 2 === 0 ? 1 : 0.45;
    const w = width * profile * jag;
    // The leaflets hang: the lower edge is longer than the upper one.
    top.push([x + nx * w * 0.75, y + ny * w * 0.75]);
    bottom.push([x - nx * w * 1.25, y - ny * w * 1.25 + w * 0.5]);
  }
  const pts = [...top, ...bottom.reverse()];
  return `M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L")}Z`;
}

const FRONDS: [number, number, number, number][] = [
  [-172, 150, 0.42, 17],
  [-146, 140, 0.3, 16],
  [-118, 118, 0.22, 14],
  [-82, 104, 0.2, 13],
  [-48, 132, 0.28, 15],
  [-14, 158, 0.4, 17],
  [18, 138, 0.62, 15],
  [160, 128, 0.7, 14],
];

const TRUNK = trunkPath();
const CROWN_PATH = FRONDS.map((f) => frondPath(...f)).join("");

/**
 * A palm silhouette. Trunk and crown are separate drawings laid over each
 * other, so the crown can sway as a composited layer (a transform on an
 * element inside an SVG would repaint the whole drawing every frame).
 */
export function Palm({ className = "" }: { className?: string }) {
  return (
    <span className={`palm ${className}`} aria-hidden="true">
      <svg viewBox="0 0 320 600" className="palm__trunk" preserveAspectRatio="xMidYMax meet">
        <path d={TRUNK} />
      </svg>
      <svg viewBox="0 0 320 600" className="palm__crown" preserveAspectRatio="xMidYMax meet">
        <path d={CROWN_PATH} />
        <circle cx={CROWN[0] - 6} cy={CROWN[1] + 10} r="7" />
        <circle cx={CROWN[0] + 7} cy={CROWN[1] + 12} r="6.5" />
        <circle cx={CROWN[0]} cy={CROWN[1] + 19} r="6" />
      </svg>
    </span>
  );
}

/* ── Mountains ────────────────────────────────────────────────────────── */

/* The far range peaks left of centre, the way Mt. Apo stands west of the
   city; the near hills roll lower in front of it. */
const FAR =
  "M0 320V214L90 186L170 196L250 150L330 118L395 70L425 58L455 72L520 112L590 128L660 160L740 150L830 176L920 158L1010 180L1110 150L1200 170L1300 146L1380 168L1440 160V320Z";
const NEAR =
  "M0 320V250L70 236L150 248L240 218L330 230L420 204L520 226L610 214L700 236L800 220L900 240L1000 222L1090 238L1190 216L1290 236L1370 226L1440 234V320Z";

export function Mountains({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 320" className={`mountains ${className}`} aria-hidden="true" preserveAspectRatio="xMidYMax slice">
      <path className="mountains__far" d={FAR} />
      {/* A snow-less cap catching the last light */}
      <path className="mountains__cap" d="M395 70L425 58L455 72L440 82L425 76L410 84Z" />
      <path className="mountains__near" d={NEAR} />
    </svg>
  );
}

/* ── Skyline ──────────────────────────────────────────────────────────── */

function skyline() {
  const rand = rng(2026);
  let towers = "";
  let lit = "";
  let x = 0;
  const H = 260;
  while (x < 1440) {
    const w = 26 + Math.floor(rand() * 46);
    // Taller blocks cluster in the middle third, like a downtown.
    const centre = 1 - Math.abs(x + w / 2 - 760) / 760;
    const h = 36 + Math.floor(rand() * 70 + centre * centre * 150 * rand());
    const top = H - h;
    towers += `M${x} ${H}V${top}h${w}V${H}Z`;
    if (h > 120 && rand() > 0.55) {
      const ax = x + Math.floor(w / 2);
      towers += `M${ax - 1} ${top}v-${14 + Math.floor(rand() * 18)}h2V${top}Z`;
    }
    if (h > 70) {
      for (let wy = top + 8; wy < H - 10; wy += 11) {
        for (let wx = x + 5; wx < x + w - 6; wx += 8) {
          if (rand() < 0.2) lit += `M${wx} ${wy}h3v5h-3Z`;
        }
      }
    }
    x += w + (rand() > 0.7 ? 4 : 0);
  }
  return { towers, lit };
}

const SKYLINE = skyline();

export function Skyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 260" className={`skyline ${className}`} aria-hidden="true" preserveAspectRatio="xMidYMax slice">
      <path className="skyline__towers" d={SKYLINE.towers} />
      <path className="skyline__lit" d={SKYLINE.lit} />
    </svg>
  );
}
