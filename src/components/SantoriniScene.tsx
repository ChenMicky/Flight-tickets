// Original hand-drawn SVG of a whitewashed seaside village with blue domes.
// Pure vector art, so the hero needs no third-party photo.
const houses: Array<[number, number, number, number]> = [
  // x, y, width, height (front faces of the white cube houses, back to front)
  [20, 150, 52, 40],
  [66, 162, 46, 36],
  [104, 176, 50, 38],
  [148, 192, 44, 34],
  [186, 210, 48, 34],
  [10, 196, 58, 40],
  [60, 206, 50, 40],
  [104, 218, 54, 38],
  [152, 232, 46, 36],
  [194, 246, 52, 34],
  [0, 246, 48, 44],
  [44, 254, 58, 42],
  [96, 266, 50, 40],
  [142, 278, 56, 38],
  [190, 290, 50, 34],
  [16, 300, 54, 40],
  [66, 312, 48, 38],
  [110, 322, 58, 36],
  [164, 330, 44, 30],
];

const domes: Array<[number, number, number]> = [
  // cx, base y, radius
  [92, 162, 20],
  [40, 246, 16],
  [176, 232, 14],
  [128, 266, 12],
];

export function SantoriniScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 420"
      className={className}
      role="img"
      aria-label="Whitewashed seaside village with blue domes above the sea"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="ss-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fa8ec" />
          <stop offset="0.6" stopColor="#a9d3f7" />
          <stop offset="1" stopColor="#e3f1fd" />
        </linearGradient>
        <linearGradient id="ss-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f8fd6" />
          <stop offset="0.5" stopColor="#1f6fbf" />
          <stop offset="1" stopColor="#14549a" />
        </linearGradient>
        <linearGradient id="ss-cliff" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9a67e" />
          <stop offset="1" stopColor="#8a6748" />
        </linearGradient>
        <linearGradient id="ss-dome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a8ff0" />
          <stop offset="1" stopColor="#1546a8" />
        </linearGradient>
        <linearGradient id="ss-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e9eef5" />
        </linearGradient>
        <radialGradient id="ss-sun" cx="0.82" cy="0.18" r="0.5">
          <stop offset="0" stopColor="#fffbe8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fffbe8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="600" height="420" fill="url(#ss-sky)" />
      <rect width="600" height="420" fill="url(#ss-sun)" />

      {/* soft clouds */}
      <g fill="#fff" opacity="0.85">
        <ellipse cx="470" cy="70" rx="70" ry="18" />
        <ellipse cx="510" cy="58" rx="40" ry="20" />
        <ellipse cx="300" cy="40" rx="50" ry="12" opacity="0.7" />
      </g>

      {/* distant islands */}
      <path
        d="M230 205 C290 180 340 178 400 190 C450 198 520 186 600 194 L600 214 L230 214 Z"
        fill="#7f9fbf"
        opacity="0.7"
      />
      <path
        d="M380 210 C430 196 480 198 530 206 L600 204 L600 216 L380 216 Z"
        fill="#6a8db1"
        opacity="0.8"
      />

      {/* sea */}
      <rect x="0" y="212" width="600" height="208" fill="url(#ss-sea)" />
      <g stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round">
        <path d="M300 250 h40 M380 268 h60 M320 300 h30 M460 238 h50 M420 330 h70 M520 290 h40 M300 360 h50 M470 380 h60" />
      </g>

      {/* cliff */}
      <path
        d="M0 120 C60 110 120 130 170 160 C220 190 250 230 270 270 C290 320 300 370 320 420 L0 420 Z"
        fill="url(#ss-cliff)"
      />
      <path
        d="M150 200 C200 240 230 300 250 420 L300 420 C280 340 260 270 220 220 Z"
        fill="#7a5a3e"
        opacity="0.45"
      />

      {/* village */}
      {houses.map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} rx="3" fill="url(#ss-wall)" />
          <rect x={x + w - 8} y={y} width="8" height={h} fill="#d7dee8" opacity="0.6" />
          <rect
            x={x + w * 0.2}
            y={y + h * 0.45}
            width={w * 0.16}
            height={h * 0.38}
            rx="2"
            fill={i % 3 === 0 ? "#2f6fd1" : "#8aa4c4"}
          />
          {w > 48 && (
            <rect
              x={x + w * 0.55}
              y={y + h * 0.3}
              width={w * 0.14}
              height={h * 0.2}
              rx="1.5"
              fill="#9fb4cf"
            />
          )}
        </g>
      ))}
      {domes.map(([cx, y, r], i) => (
        <g key={i}>
          <rect x={cx - r - 4} y={y - 4} width={(r + 4) * 2} height="8" rx="2" fill="#fff" />
          <path
            d={`M${cx - r} ${y - 2} A ${r} ${r} 0 0 1 ${cx + r} ${y - 2} Z`}
            fill="url(#ss-dome)"
          />
          <line x1={cx} y1={y - r - 2} x2={cx} y2={y - r - 12} stroke="#f4f6fa" strokeWidth="2" />
          <line
            x1={cx - 4}
            y1={y - r - 8}
            x2={cx + 4}
            y2={y - r - 8}
            stroke="#f4f6fa"
            strokeWidth="2"
          />
        </g>
      ))}

      {/* bell tower */}
      <g>
        <rect x="222" y="196" width="22" height="50" fill="#fff" />
        <path d="M222 196 A11 11 0 0 1 244 196 Z" fill="url(#ss-dome)" />
        <rect x="229" y="206" width="8" height="12" rx="4" fill="#5b7fb3" />
      </g>

      {/* greenery */}
      <g fill="#6f9a5a" opacity="0.9">
        <circle cx="12" cy="350" r="14" />
        <circle cx="30" cy="362" r="10" />
        <circle cx="150" cy="372" r="12" />
        <circle cx="210" cy="320" r="8" />
      </g>
    </svg>
  );
}
