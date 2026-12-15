import { useId, type CSSProperties } from "react";
import { FLAVORS } from "../../data/flavors";
import { Sprite } from "./Sprites";

const BODY = "M52 205 L98 718 Q100 738 120 738 L280 738 Q300 738 302 718 L348 205 Z";

interface Props {
  f: number;
  /** simplified version for thumbnails and menu rows */
  mini?: boolean;
  className?: string;
  style?: CSSProperties;
  label?: string;
}

export default function Cup({ f, mini, className, style, label }: Props) {
  const fl = FLAVORS[f];
  const c = fl.cup;
  const u = "c" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const place = (x: number, y: number, s: number, r: number) =>
    `translate(${x} ${y}) rotate(${r}) translate(${-s / 2} ${-s / 2})`;

  return (
    <svg
      viewBox="0 0 400 780"
      className={className}
      style={style}
      role="img"
      aria-label={label ?? `${fl.name} cup`}
      overflow="visible"
    >
      <defs>
        <clipPath id={`${u}clip`}>
          <path d={BODY} />
        </clipPath>
        <linearGradient id={`${u}liq`} gradientUnits="userSpaceOnUse" x1="0" y1="240" x2="0" y2="738">
          {c.liquid.map(([o, col]) => (
            <stop key={o} offset={o} stopColor={col} />
          ))}
        </linearGradient>
        <linearGradient id={`${u}glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".3" />
          <stop offset=".14" stopColor="#fff" stopOpacity=".06" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset=".88" stopColor="#000" stopOpacity=".07" />
          <stop offset="1" stopColor="#000" stopOpacity=".24" />
        </linearGradient>
        <linearGradient id={`${u}hl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id={`${u}cr`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.cream[0]} />
          <stop offset="1" stopColor={c.cream[1]} />
        </linearGradient>
        <linearGradient id={`${u}st`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".18" />
          <stop offset=".4" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#000" stopOpacity=".2" />
        </linearGradient>
        <path id={`${u}t1`} d="M78 480 Q200 498 322 480" />
        <path id={`${u}t2`} d="M84 531 Q200 548 316 531" />
      </defs>

      {/* faint back wall of the glass */}
      <path d={BODY} fill="#fff" fillOpacity=".07" />

      {/* liquid + contents, clipped to the glass */}
      <g clipPath={`url(#${u}clip)`}>
        <path
          d="M0 242 Q50 230 100 242 T200 242 T300 242 T400 242 V745 H0Z"
          fill={`url(#${u}liq)`}
        />
        <path d="M0 242 Q50 230 100 242 T200 242 T300 242 T400 242" stroke="#fff" strokeOpacity=".55" strokeWidth="3" fill="none" />
        {!mini && (
          <g fill="none" stroke={c.swirl} strokeLinecap="round" opacity=".38">
            <path d="M70 300 C130 272 170 336 240 304 S320 286 350 312" strokeWidth="16" />
            <path d="M92 612 C150 584 196 646 262 612 S312 598 330 620" strokeWidth="14" />
            <path d="M110 668 C160 650 200 690 250 668" strokeWidth="10" />
          </g>
        )}
        {[
          [130, 400, 3],
          [240, 360, 2.4],
          [190, 610, 3.4],
          [270, 520, 2.2],
          [150, 680, 2.6],
          [310, 640, 2],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity=".32" />
        ))}
        {c.ice &&
          [
            [128, 296, 70, -12],
            [236, 288, 74, 14],
            [172, 372, 66, 8],
            [268, 392, 62, -18],
            [120, 410, 56, 20],
          ].map(([x, y, s, r], i) => (
            <g key={i} transform={place(x, y, s, r)} opacity={mini ? 0.5 : 0.7}>
              <Sprite k="ice" width={s} height={s} />
            </g>
          ))}
        {/* straw (inside the glass) */}
        <path d="M262 24 L206 690" stroke={c.straw[0]} strokeWidth="22" strokeLinecap="round" opacity=".92" />
        <path d="M262 24 L206 690" stroke={c.straw[1]} strokeWidth="22" strokeDasharray="16 20" opacity=".92" />
        <path d="M262 24 L206 690" stroke={`url(#${u}st)`} strokeWidth="22" strokeLinecap="round" />
      </g>

      {/* glass */}
      <path d={BODY} fill={`url(#${u}glass)`} stroke="#fff" strokeOpacity=".42" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M98 718 Q100 738 120 738 L280 738 Q300 738 302 718 Q200 730 98 718Z" fill="#fff" fillOpacity=".22" />
      <path d="M64 232 L78 232 L112 650 L102 650Z" fill={`url(#${u}hl)`} opacity=".8" strokeLinejoin="round" />
      <path d="M334 250 L340 250 L308 600 L303 600Z" fill="#fff" opacity=".28" />

      {/* sleeve */}
      <path d="M73.5 440 Q200 458 326.5 440 L315.5 560 Q200 578 84.5 560 Z" fill={c.sleeve} />
      <path d="M73.5 440 Q200 458 326.5 440 L315.5 560 Q200 578 84.5 560 Z" fill={`url(#${u}glass)`} />
      {!mini && (
        <g fill={c.sleeveInk} style={{ fontFamily: "Anton, Impact, sans-serif" }} textAnchor="middle">
          <text fontSize="40" letterSpacing="5">
            <textPath href={`#${u}t1`} startOffset="50%">
              SIP THEORY
            </textPath>
          </text>
          <text fontSize="18" letterSpacing="6" opacity=".85">
            <textPath href={`#${u}t2`} startOffset="50%">
              {fl.name.toUpperCase()}
            </textPath>
          </text>
        </g>
      )}
      {mini && <circle cx="200" cy="505" r="26" fill={c.sleeveInk} opacity=".8" />}

      {/* straw above the rim */}
      <path d="M263 10 L247 212" stroke={c.straw[0]} strokeWidth="22" strokeLinecap="round" />
      <path d="M263 10 L247 212" stroke={c.straw[1]} strokeWidth="22" strokeDasharray="16 20" />
      <path d="M263 10 L247 212" stroke={`url(#${u}st)`} strokeWidth="22" strokeLinecap="round" />

      {/* cream dome */}
      <g>
        <path d="M44 206 C30 176 62 152 104 150 L296 150 C338 152 370 176 356 206 Z" fill={`url(#${u}cr)`} />
        <path d="M84 158 C76 126 114 108 150 106 L250 106 C286 108 324 126 316 158 Z" fill={`url(#${u}cr)`} />
        <path d="M132 114 C128 88 160 72 200 70 C240 72 272 88 268 114 Z" fill={`url(#${u}cr)`} />
        <path d="M176 78 C178 58 196 48 204 32 C214 48 226 58 224 78 Z" fill={`url(#${u}cr)`} />
        <g fill="none" strokeLinecap="round">
          <path d="M52 198 C100 214 300 214 348 198" stroke={c.cream[2]} strokeOpacity=".55" strokeWidth="8" />
          <path d="M92 150 C130 166 270 166 308 150" stroke={c.cream[2]} strokeOpacity=".45" strokeWidth="7" />
          <path d="M138 108 C170 120 230 120 262 108" stroke={c.cream[2]} strokeOpacity=".4" strokeWidth="6" />
          <path d="M70 176 C84 164 108 160 132 160" stroke="#fff" strokeOpacity=".85" strokeWidth="6" />
          <path d="M112 128 C124 118 140 114 158 114" stroke="#fff" strokeOpacity=".85" strokeWidth="5" />
          <path d="M150 90 C160 82 172 78 186 78" stroke="#fff" strokeOpacity=".85" strokeWidth="4" />
          <path d="M66 182 C120 204 150 168 200 188 S290 196 336 178" stroke={c.drizzle} strokeWidth="8" strokeOpacity=".92" />
          <path d="M108 134 C150 148 190 124 232 138 S280 140 296 130" stroke={c.drizzle} strokeWidth="6" strokeOpacity=".85" />
        </g>
      </g>

      {/* rim */}
      <rect x="40" y="194" width="320" height="20" rx="10" fill="#fff" fillOpacity=".24" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
      <path d="M58 200 H190" stroke="#fff" strokeOpacity=".8" strokeWidth="3" strokeLinecap="round" />

      {/* garnish */}
      {!mini &&
        c.garnish.map((g, i) => (
          <g key={i} transform={place(g.x, g.y, g.s, g.r)}>
            <Sprite k={g.k} p={g.p} width={g.s} height={g.s} />
          </g>
        ))}
    </svg>
  );
}
