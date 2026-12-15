import { useId, type CSSProperties, type ReactNode } from "react";
import type { SpriteKind, SpriteProps } from "../../data/flavors";

// Hand-built vector ingredients. Every sprite lives in a 100x100 box, has true
// transparency (no backgrounds, no halos) and its own gradient ids.

type Render = (p: Record<string, any>, u: string) => ReactNode;

const Leaf: Render = (p, u) => {
  const a = p.a ?? "#2c5a34";
  const b = p.b ?? "#9bbd6a";
  return (
    <>
      <defs>
        <linearGradient id={`${u}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={b} />
          <stop offset="1" stopColor={a} />
        </linearGradient>
      </defs>
      <path d="M50 3 C80 22 88 60 50 97 C12 60 20 22 50 3Z" fill={`url(#${u}g)`} />
      <path d="M50 3 C80 22 88 60 50 97Z" fill="#000" opacity=".14" />
      <path d="M50 10 L50 94" stroke={b} strokeOpacity=".6" strokeWidth="1.8" strokeLinecap="round" />
      {[24, 38, 52, 66, 80].map((y) => (
        <g key={y} stroke={b} strokeOpacity=".4" strokeWidth="1.2" fill="none" strokeLinecap="round">
          <path d={`M50 ${y + 8} Q63 ${y + 1} 72 ${y - 9}`} />
          <path d={`M50 ${y + 8} Q37 ${y + 1} 28 ${y - 9}`} />
        </g>
      ))}
      <path d="M32 30 C36 20 42 12 48 8" stroke="#fff" strokeOpacity=".25" strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  );
};

const LongLeaf: Render = (p, u) => {
  const a = p.a ?? "#1f7a3f";
  const b = p.b ?? "#86d36a";
  const veins = [0.14, 0.26, 0.38, 0.5, 0.62, 0.74, 0.86].map((t) => ({ x: 8 + 86 * t, y: 92 - 84 * t }));
  return (
    <>
      <defs>
        <linearGradient id={`${u}g`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <path d="M4 96 C8 50 46 10 98 4 C94 56 56 92 4 96Z" fill={`url(#${u}g)`} />
      <path d="M4 96 C46 60 70 30 98 4 C94 56 56 92 4 96Z" fill="#000" opacity=".12" />
      <path d="M6 94 Q52 52 96 6" stroke={b} strokeOpacity=".75" strokeWidth="2" fill="none" strokeLinecap="round" />
      {veins.map((v, i) => (
        <g key={i} stroke={b} strokeOpacity=".4" strokeWidth="1.2" fill="none" strokeLinecap="round">
          <path d={`M${v.x} ${v.y} Q${v.x - 6} ${v.y - 12} ${v.x - 16} ${v.y - 18}`} />
          <path d={`M${v.x} ${v.y} Q${v.x + 12} ${v.y + 4} ${v.x + 20} ${v.y + 4}`} />
        </g>
      ))}
    </>
  );
};

const Dust: Render = (p, u) => {
  const c = p.c ?? "#8EA85D";
  return (
    <>
      <defs>
        <radialGradient id={`${u}g`}>
          <stop offset="0" stopColor={c} stopOpacity=".95" />
          <stop offset=".6" stopColor={c} stopOpacity=".45" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </radialGradient>
      </defs>
      {[
        [50, 56, 42],
        [28, 52, 26],
        [72, 48, 28],
        [52, 30, 22],
        [34, 74, 20],
        [70, 76, 18],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={`url(#${u}g)`} />
      ))}
      {[
        [12, 30, 1.6],
        [88, 22, 2],
        [90, 70, 1.4],
        [16, 84, 2],
        [60, 8, 1.6],
        [44, 94, 1.4],
        [6, 56, 1.2],
        [78, 92, 1.8],
      ].map(([x, y, r], i) => (
        <circle key={`s${i}`} cx={x} cy={y} r={r} fill={c} opacity=".8" />
      ))}
    </>
  );
};

const Splash: Render = (p, u) => {
  const c1 = p.c1 ?? "#FBF9EC";
  const c2 = p.c2 ?? "#D4DDB4";
  return (
    <>
      <defs>
        <linearGradient id={`${u}g`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <path
        d="M10 80 C4 62 20 58 17 42 C15 30 27 24 29 10 C37 22 40 30 46 15 C50 26 54 28 60 5 C66 24 70 34 76 21 C80 34 95 44 86 58 C84 71 95 75 90 83 C70 98 28 98 10 80Z"
        fill={`url(#${u}g)`}
      />
      <circle cx="7" cy="30" r="4" fill={c1} />
      <circle cx="93" cy="26" r="5" fill={c1} />
      <circle cx="83" cy="6" r="3" fill={c1} />
      <circle cx="19" cy="14" r="2.6" fill={c1} />
      <path d="M26 60 C28 48 38 44 40 34" stroke="#fff" strokeOpacity=".55" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M18 78 C40 92 70 92 86 78" stroke="#000" strokeOpacity=".08" strokeWidth="6" fill="none" strokeLinecap="round" />
    </>
  );
};

const Ribbon: Render = (p, u) => {
  const c1 = p.c1 ?? "#F3B15E";
  const c2 = p.c2 ?? "#A5601E";
  return (
    <>
      <defs>
        <linearGradient id={`${u}g`} gradientUnits="userSpaceOnUse" x1="6" y1="10" x2="94" y2="90">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <path d="M8 72 C30 6 52 104 92 30" stroke={`url(#${u}g)`} strokeWidth="15" fill="none" strokeLinecap="round" />
      <path d="M10 66 C30 8 52 96 90 26" stroke="#fff" strokeOpacity=".4" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="94" cy="44" r="3.5" fill={c1} />
    </>
  );
};

const Ice: Render = (_p, u) => (
  <>
    <defs>
      <linearGradient id={`${u}g`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".85" />
        <stop offset=".5" stopColor="#dff4ff" stopOpacity=".35" />
        <stop offset="1" stopColor="#bfe6fb" stopOpacity=".5" />
      </linearGradient>
    </defs>
    <rect x="20" y="8" width="70" height="70" rx="15" fill="#fff" fillOpacity=".14" stroke="#fff" strokeOpacity=".4" strokeWidth="1.5" />
    <rect x="10" y="20" width="72" height="72" rx="16" fill={`url(#${u}g)`} stroke="#fff" strokeOpacity=".85" strokeWidth="1.8" />
    <rect x="19" y="29" width="54" height="54" rx="10" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.2" />
    <path d="M20 36 Q22 28 32 26" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" strokeOpacity=".9" />
    <path d="M30 70 L44 54 L40 46" stroke="#fff" strokeOpacity=".4" strokeWidth="1.2" fill="none" />
    <circle cx="62" cy="68" r="2.6" fill="#fff" fillOpacity=".7" />
    <circle cx="54" cy="74" r="1.5" fill="#fff" fillOpacity=".7" />
  </>
);

const Bean: Render = (_p, u) => (
  <>
    <defs>
      <radialGradient id={`${u}g`} cx=".35" cy=".3" r=".85">
        <stop offset="0" stopColor="#99633d" />
        <stop offset=".55" stopColor="#4a2a17" />
        <stop offset="1" stopColor="#1f100a" />
      </radialGradient>
    </defs>
    <g transform="rotate(25 50 50)">
      <ellipse cx="50" cy="50" rx="31" ry="43" fill={`url(#${u}g)`} />
      <path d="M50 9 C33 34 67 62 50 91" stroke="#120804" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M52 10 C36 34 70 62 53 90" stroke="#b27b52" strokeOpacity=".4" strokeWidth="1.2" fill="none" />
      <ellipse cx="36" cy="30" rx="5" ry="13" fill="#fff" opacity=".2" transform="rotate(18 36 30)" />
    </g>
  </>
);

const Cube: Render = (p, u) => {
  const choc = p.c === "choc";
  const top = choc ? "#865236" : "#FBD895";
  const left = choc ? "#4d2b1a" : "#DC9B41";
  const right = choc ? "#311a10" : "#B3711F";
  const op = choc ? 1 : 0.94;
  return (
    <>
      <defs>
        <linearGradient id={`${u}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g opacity={op}>
        <polygon points="12,30 50,50 50,92 12,72" fill={left} />
        <polygon points="50,50 88,30 88,72 50,92" fill={right} />
        <polygon points="50,8 88,30 50,50 12,30" fill={top} />
      </g>
      {choc && (
        <g stroke="#000" strokeOpacity=".35" strokeWidth="1.3" fill="none">
          <path d="M69 19 L31 40 M31 19 L69 40" />
          <path d="M31 40 L31 82 M12 51 L50 71" />
          <path d="M69 40 L69 82 M50 71 L88 51" />
        </g>
      )}
      <polygon points="50,8 88,30 50,50 12,30" fill={`url(#${u}g)`} />
      <path d="M16 36 L16 62" stroke="#fff" strokeOpacity={choc ? 0.15 : 0.45} strokeWidth="3" strokeLinecap="round" />
    </>
  );
};

const Strawberry: Render = (_p, u) => {
  const seeds = [
    [34, 40], [50, 36], [66, 40], [26, 54], [42, 52], [58, 52], [74, 54],
    [34, 66], [50, 66], [66, 66], [42, 79], [58, 79], [50, 90],
  ];
  return (
    <>
      <defs>
        <radialGradient id={`${u}g`} cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#FF6A82" />
          <stop offset=".55" stopColor="#E3304F" />
          <stop offset="1" stopColor="#9C1238" />
        </radialGradient>
      </defs>
      <path d="M50 96 C18 76 4 52 9 34 C14 17 35 15 50 26 C65 15 86 17 91 34 C96 52 82 76 50 96Z" fill={`url(#${u}g)`} />
      {seeds.map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y + 1} rx="2.4" ry="3.6" fill="#7a0e28" opacity=".5" />
          <ellipse cx={x} cy={y} rx="2.2" ry="3.4" fill="#FFE59A" />
        </g>
      ))}
      <ellipse cx="30" cy="38" rx="6" ry="14" fill="#fff" opacity=".28" transform="rotate(25 30 38)" />
      {[-72, -36, 0, 36, 72].map((a) => (
        <ellipse key={a} cx="50" cy="14" rx="7.5" ry="14" fill="#3d9c47" transform={`rotate(${a} 50 26)`} />
      ))}
      {[-54, -18, 18, 54].map((a) => (
        <ellipse key={a} cx="50" cy="16" rx="5" ry="10" fill="#69c25c" transform={`rotate(${a} 50 26)`} />
      ))}
      <path d="M50 26 Q52 14 58 6" stroke="#2f7a3c" strokeWidth="4" fill="none" strokeLinecap="round" />
    </>
  );
};

const Mango: Render = (_p, u) => (
  <>
    <defs>
      <linearGradient id={`${u}g`} x1="0.9" y1="0" x2="0.1" y2="1">
        <stop offset="0" stopColor="#FFD84A" />
        <stop offset=".5" stopColor="#FFA21A" />
        <stop offset="1" stopColor="#F0561C" />
      </linearGradient>
    </defs>
    <path d="M50 12 C84 10 98 44 86 72 C76 94 40 98 20 78 C4 60 16 14 50 12Z" fill={`url(#${u}g)`} />
    <path d="M30 28 C36 20 44 16 52 16" stroke="#fff" strokeOpacity=".5" strokeWidth="5" fill="none" strokeLinecap="round" />
    <ellipse cx="64" cy="80" rx="22" ry="8" fill="#d8381a" opacity=".25" />
    <path d="M50 14 Q50 6 56 2" stroke="#6b4a1a" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M54 10 C66 0 82 2 90 10 C80 18 62 18 54 10Z" fill="#3a9a48" />
  </>
);

const Passion: Render = (_p, u) => {
  const seeds = [
    [50, 36], [38, 44], [62, 44], [30, 56], [50, 52], [70, 56], [40, 66], [60, 66], [50, 74], [34, 36], [66, 34], [28, 68], [72, 68],
  ];
  return (
    <>
      <defs>
        <radialGradient id={`${u}g`} cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#FFE04A" />
          <stop offset=".6" stopColor="#FFA81E" />
          <stop offset="1" stopColor="#E8730D" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="52" r="45" fill="#6E2A5E" />
      <circle cx="50" cy="52" r="45" fill="none" stroke="#9c4a86" strokeWidth="2" opacity=".5" />
      <circle cx="50" cy="52" r="39" fill="#FFF1C9" />
      <circle cx="50" cy="52" r="33" fill={`url(#${u}g)`} />
      {seeds.map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="4.6" ry="6.2" fill="#2d1608" transform={`rotate(${(i * 37) % 80 - 40} ${x} ${y})`} />
          <ellipse cx={x - 1.4} cy={y - 2} rx="1.3" ry="2" fill="#fff" opacity=".5" />
        </g>
      ))}
      <path d="M22 36 C26 24 36 18 46 16" stroke="#fff" strokeOpacity=".5" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  );
};

const Blueberry: Render = (_p, u) => (
  <>
    <defs>
      <radialGradient id={`${u}g`} cx=".35" cy=".3" r=".85">
        <stop offset="0" stopColor="#8EA2F0" />
        <stop offset=".5" stopColor="#3C4CA8" />
        <stop offset="1" stopColor="#1A2060" />
      </radialGradient>
    </defs>
    <circle cx="50" cy="52" r="42" fill={`url(#${u}g)`} />
    <ellipse cx="38" cy="38" rx="22" ry="16" fill="#cfd8ff" opacity=".22" />
    <path d="M50 38 L54 47 L64 47 L56 53 L59 62 L50 56 L41 62 L44 53 L36 47 L46 47Z" fill="#141a4d" stroke="#0e1238" strokeWidth="1" />
    <circle cx="34" cy="34" r="3.5" fill="#fff" opacity=".6" />
  </>
);

const Lavender: Render = (_p, u) => {
  const buds = Array.from({ length: 9 }, (_, i) => ({ y: 14 + i * 6.4, s: i % 2 ? 1 : -1, w: 5 - i * 0.12 }));
  return (
    <>
      <defs>
        <linearGradient id={`${u}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C9B2F2" />
          <stop offset="1" stopColor="#6F4FB8" />
        </linearGradient>
      </defs>
      <path d="M48 98 Q52 60 50 12" stroke="#6e9a58" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M50 70 Q36 66 28 54" stroke="#6e9a58" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="50" cy="9" rx="3.4" ry="6" fill={`url(#${u}g)`} />
      {buds.map((b, i) => (
        <g key={i}>
          <ellipse cx={50 + b.s * 5} cy={b.y + 6} rx="3.6" ry={b.w + 2.4} fill={`url(#${u}g)`} transform={`rotate(${b.s * 28} ${50 + b.s * 5} ${b.y + 6})`} />
          <ellipse cx={50 - b.s * 4} cy={b.y + 9} rx="3.2" ry={b.w + 2} fill={`url(#${u}g)`} opacity=".9" transform={`rotate(${-b.s * 22} ${50 - b.s * 4} ${b.y + 9})`} />
        </g>
      ))}
    </>
  );
};

const Petal: Render = (p, u) => {
  const c1 = p.c1 ?? "#F4ECFF";
  const c2 = p.c2 ?? "#B79AE5";
  return (
    <>
      <defs>
        <linearGradient id={`${u}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <path d="M50 97 C14 77 3 34 26 11 C38 3 46 9 50 18 C54 9 62 3 74 11 C97 34 86 77 50 97Z" fill={`url(#${u}g)`} />
      <path d="M50 92 C50 70 50 44 50 22 M50 80 C36 66 30 46 32 28 M50 80 C64 66 70 46 68 28" stroke="#fff" strokeOpacity=".35" strokeWidth="1.4" fill="none" />
      <path d="M22 30 C26 22 32 16 40 14" stroke="#fff" strokeOpacity=".5" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  );
};

const Drop: Render = (p, u) => {
  const c1 = p.c1 ?? "#FFE98A";
  const c2 = p.c2 ?? "#F29A14";
  return (
    <>
      <defs>
        <linearGradient id={`${u}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <path d="M50 4 C70 34 86 54 86 69 C86 88 70 97 50 97 C30 97 14 88 14 69 C14 54 30 34 50 4Z" fill={`url(#${u}g)`} />
      <path d="M30 66 C30 56 36 48 42 40" stroke="#fff" strokeOpacity=".65" strokeWidth="5" fill="none" strokeLinecap="round" />
    </>
  );
};

const Orb: Render = (p, u) => {
  const c = p.c ?? "#fff";
  return (
    <>
      <defs>
        <radialGradient id={`${u}g`}>
          <stop offset="0" stopColor={c} stopOpacity=".75" />
          <stop offset=".7" stopColor={c} stopOpacity=".35" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill={`url(#${u}g)`} />
      <circle cx="50" cy="50" r="30" fill="none" stroke={c} strokeOpacity=".35" strokeWidth="1.2" />
    </>
  );
};

const REGISTRY: Record<SpriteKind, Render> = {
  leaf: Leaf,
  longleaf: LongLeaf,
  dust: Dust,
  splash: Splash,
  ribbon: Ribbon,
  ice: Ice,
  bean: Bean,
  cube: Cube,
  strawberry: Strawberry,
  mango: Mango,
  passion: Passion,
  blueberry: Blueberry,
  lavender: Lavender,
  petal: Petal,
  drop: Drop,
  orb: Orb,
};

interface Props {
  k: SpriteKind;
  p?: SpriteProps;
  className?: string;
  style?: CSSProperties;
  width?: number | string;
  height?: number | string;
}

export function Sprite({ k, p = {}, className, style, width, height }: Props) {
  const u = "s" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const R = REGISTRY[k];
  return (
    <svg
      viewBox="0 0 100 100"
      width={width}
      height={height}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
    >
      {R(p, u)}
    </svg>
  );
}
