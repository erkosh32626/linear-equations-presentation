import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface WaterfallItem {
  id: number;
  kind: 'symbol' | 'floret4' | 'floret5';
  symbol?: string;
  petalColor?: string;
  xPercent: number;
  sizePx: number;
  fallDuration: number;
  fallDelay: number;
  colorCycleDuration: number;
  colorAnim: 'satinLilacCycleA' | 'satinLilacCycleB' | 'satinLilacCycleC';
  depth: number;
  opacity: number;
}

// 28 flowing items combining 3D Satin Lilac 4/5-petal blossoms (цветки сирени) + 3D linear equation symbols
const ITEMS: WaterfallItem[] = [
  { id: 0, kind: 'floret4', petalColor: '#E9D5FF', xPercent: 3.2, sizePx: 36, fallDuration: 25, fallDelay: -3, colorCycleDuration: 8.5, colorAnim: 'satinLilacCycleA', depth: 0.9, opacity: 0.58 },
  { id: 1, kind: 'symbol', symbol: 'x', xPercent: 7.8, sizePx: 46, fallDuration: 22, fallDelay: -14, colorCycleDuration: 7.4, colorAnim: 'satinLilacCycleA', depth: 0.72, opacity: 0.38 },
  { id: 2, kind: 'floret5', petalColor: '#F5D0FE', xPercent: 12.2, sizePx: 30, fallDuration: 28, fallDelay: -8, colorCycleDuration: 9.8, colorAnim: 'satinLilacCycleB', depth: 0.65, opacity: 0.54 },
  { id: 3, kind: 'symbol', symbol: '=', xPercent: 16.5, sizePx: 42, fallDuration: 23, fallDelay: -19, colorCycleDuration: 8.8, colorAnim: 'satinLilacCycleB', depth: 0.8, opacity: 0.36 },
  { id: 4, kind: 'floret4', petalColor: '#D8B4FE', xPercent: 20.8, sizePx: 34, fallDuration: 21, fallDelay: -6, colorCycleDuration: 7.0, colorAnim: 'satinLilacCycleA', depth: 0.55, opacity: 0.52 },
  { id: 5, kind: 'symbol', symbol: '∅', xPercent: 25.0, sizePx: 44, fallDuration: 27, fallDelay: -22, colorCycleDuration: 10.6, colorAnim: 'satinLilacCycleC', depth: 0.75, opacity: 0.36 },
  { id: 6, kind: 'floret4', petalColor: '#FBCFE8', xPercent: 29.4, sizePx: 40, fallDuration: 30, fallDelay: -11, colorCycleDuration: 9.2, colorAnim: 'satinLilacCycleB', depth: 0.92, opacity: 0.56 },
  { id: 7, kind: 'symbol', symbol: '⇔', xPercent: 33.8, sizePx: 44, fallDuration: 24, fallDelay: -2, colorCycleDuration: 7.8, colorAnim: 'satinLilacCycleA', depth: 0.68, opacity: 0.35 },
  { id: 8, kind: 'floret4', petalColor: '#C4B5FD', xPercent: 37.8, sizePx: 28, fallDuration: 19, fallDelay: -10, colorCycleDuration: 6.8, colorAnim: 'satinLilacCycleA', depth: 0.45, opacity: 0.48 },
  { id: 9, kind: 'symbol', symbol: '+', xPercent: 42.0, sizePx: 40, fallDuration: 26, fallDelay: -17, colorCycleDuration: 9.4, colorAnim: 'satinLilacCycleC', depth: 0.82, opacity: 0.34 },
  { id: 10, kind: 'floret5', petalColor: '#E9D5FF', xPercent: 46.2, sizePx: 34, fallDuration: 22, fallDelay: -7, colorCycleDuration: 7.6, colorAnim: 'satinLilacCycleB', depth: 0.6, opacity: 0.54 },
  { id: 11, kind: 'symbol', symbol: 'a', xPercent: 50.4, sizePx: 42, fallDuration: 29, fallDelay: -24, colorCycleDuration: 10.4, colorAnim: 'satinLilacCycleA', depth: 0.76, opacity: 0.35 },
  { id: 12, kind: 'floret4', petalColor: '#F0ABFC', xPercent: 54.6, sizePx: 32, fallDuration: 20, fallDelay: -13, colorCycleDuration: 6.6, colorAnim: 'satinLilacCycleB', depth: 0.52, opacity: 0.52 },
  { id: 13, kind: 'symbol', symbol: '−', xPercent: 58.6, sizePx: 42, fallDuration: 25, fallDelay: -4, colorCycleDuration: 8.2, colorAnim: 'satinLilacCycleC', depth: 0.66, opacity: 0.34 },
  { id: 14, kind: 'floret4', petalColor: '#DDD6FE', xPercent: 62.6, sizePx: 38, fallDuration: 28, fallDelay: -20, colorCycleDuration: 11.2, colorAnim: 'satinLilacCycleA', depth: 0.86, opacity: 0.56 },
  { id: 15, kind: 'symbol', symbol: 'b', xPercent: 66.8, sizePx: 42, fallDuration: 21, fallDelay: -8, colorCycleDuration: 7.1, colorAnim: 'satinLilacCycleB', depth: 0.54, opacity: 0.34 },
  { id: 16, kind: 'floret5', petalColor: '#FBCFE8', xPercent: 70.8, sizePx: 32, fallDuration: 24, fallDelay: -16, colorCycleDuration: 8.9, colorAnim: 'satinLilacCycleA', depth: 0.64, opacity: 0.52 },
  { id: 17, kind: 'symbol', symbol: '÷', xPercent: 74.8, sizePx: 40, fallDuration: 19, fallDelay: -5, colorCycleDuration: 6.4, colorAnim: 'satinLilacCycleC', depth: 0.48, opacity: 0.32 },
  { id: 18, kind: 'floret4', petalColor: '#E9D5FF', xPercent: 78.6, sizePx: 36, fallDuration: 27, fallDelay: -21, colorCycleDuration: 9.6, colorAnim: 'satinLilacCycleA', depth: 0.82, opacity: 0.56 },
  { id: 19, kind: 'symbol', symbol: '0', xPercent: 82.5, sizePx: 38, fallDuration: 22, fallDelay: -9, colorCycleDuration: 7.8, colorAnim: 'satinLilacCycleB', depth: 0.56, opacity: 0.32 },
  { id: 20, kind: 'floret4', petalColor: '#F5D0FE', xPercent: 86.4, sizePx: 42, fallDuration: 30, fallDelay: -25, colorCycleDuration: 11.6, colorAnim: 'satinLilacCycleB', depth: 0.88, opacity: 0.58 },
  { id: 21, kind: 'symbol', symbol: '6', xPercent: 90.0, sizePx: 36, fallDuration: 20, fallDelay: -12, colorCycleDuration: 6.9, colorAnim: 'satinLilacCycleA', depth: 0.5, opacity: 0.31 },
  { id: 22, kind: 'floret5', petalColor: '#D8B4FE', xPercent: 93.6, sizePx: 34, fallDuration: 26, fallDelay: -18, colorCycleDuration: 9.2, colorAnim: 'satinLilacCycleA', depth: 0.74, opacity: 0.55 },
  { id: 23, kind: 'symbol', symbol: 'x', xPercent: 96.8, sizePx: 42, fallDuration: 23, fallDelay: -1, colorCycleDuration: 8.0, colorAnim: 'satinLilacCycleC', depth: 0.6, opacity: 0.34 },
  { id: 24, kind: 'floret4', petalColor: '#F9A8D4', xPercent: 14.5, sizePx: 29, fallDuration: 32, fallDelay: -27, colorCycleDuration: 10.2, colorAnim: 'satinLilacCycleB', depth: 0.44, opacity: 0.48 },
  { id: 25, kind: 'symbol', symbol: '1', xPercent: 48.4, sizePx: 34, fallDuration: 33, fallDelay: -28, colorCycleDuration: 10.8, colorAnim: 'satinLilacCycleA', depth: 0.46, opacity: 0.28 },
  { id: 26, kind: 'floret4', petalColor: '#E9D5FF', xPercent: 68.5, sizePx: 35, fallDuration: 31, fallDelay: -26, colorCycleDuration: 11.4, colorAnim: 'satinLilacCycleA', depth: 0.78, opacity: 0.54 },
  { id: 27, kind: 'symbol', symbol: '≠', xPercent: 84.5, sizePx: 40, fallDuration: 34, fallDelay: -29, colorCycleDuration: 11.8, colorAnim: 'satinLilacCycleC', depth: 0.7, opacity: 0.33 },
];

/* Single 3D Satin Lilac Floret (4-petal classic syringa or lucky 5-petal syringa!) */
const LilacFloretSVG: React.FC<{ petals: 4 | 5; size: number; color: string }> = ({
  petals,
  size,
  color,
}) => {
  const angles = Array.from({ length: petals }, (_, i) => (i * 360) / petals);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      style={{
        filter: 'drop-shadow(0 5px 10px rgba(24, 8, 42, 0.48)) drop-shadow(0 0 12px rgba(233, 213, 255, 0.35))',
      }}
    >
      {angles.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 24 24)`}>
          <path
            d="M24 23 C18 16, 16 7, 24 3 C32 7, 30 16, 24 23 Z"
            fill={color}
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="0.9"
          />
          <path
            d="M24 21 L24 9"
            stroke="rgba(126, 34, 206, 0.32)"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </g>
      ))}
      <circle cx="24" cy="24" r="3.4" fill="#FEF08A" />
      <circle cx="24" cy="24" r="1.6" fill="#F59E0B" />
    </svg>
  );
};

/* Decorative Blooming Lilac Panicle Cluster (Гроздь сирени) for background corners */
const LilacPanicleCluster: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => {
  const clusterFlorets = [
    { x: 58, y: 46, s: 1.05, c: '#F3E8FF', r: 12 },
    { x: 86, y: 40, s: 0.95, c: '#E9D5FF', r: -18 },
    { x: 112, y: 54, s: 1.0, c: '#F5D0FE', r: 25 },
    { x: 46, y: 74, s: 0.92, c: '#D8B4FE', r: -8 },
    { x: 76, y: 68, s: 1.12, c: '#FAF5FF', r: 15 },
    { x: 104, y: 80, s: 0.98, c: '#E9D5FF', r: -22 },
    { x: 134, y: 74, s: 0.88, c: '#F0ABFC', r: 10 },
    { x: 64, y: 98, s: 1.02, c: '#F5D0FE', r: 30 },
    { x: 94, y: 104, s: 1.08, c: '#E9D5FF', r: -14 },
    { x: 124, y: 100, s: 0.94, c: '#D8B4FE', r: 18 },
    { x: 152, y: 94, s: 0.84, c: '#FBCFE8', r: -10 },
    { x: 84, y: 130, s: 0.96, c: '#F3E8FF', r: 8 },
    { x: 114, y: 126, s: 0.9, c: '#E9D5FF', r: -24 },
    { x: 142, y: 120, s: 0.82, c: '#D8B4FE', r: 16 },
    { x: 104, y: 152, s: 0.85, c: '#F5D0FE', r: 20 },
    { x: 130, y: 146, s: 0.76, c: '#C4B5FD', r: -12 },
  ];

  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      style={{
        animation: 'lilacBreeze 8.5s ease-in-out infinite',
        transformOrigin: flip ? 'bottom right' : 'top left',
      }}
    >
      <svg
        width="240"
        height="220"
        viewBox="0 0 220 200"
        style={{
          transform: flip ? 'scale(-1, -1)' : undefined,
          opacity: 0.42,
          filter: 'blur(0.4px) drop-shadow(0 12px 24px rgba(24, 8, 44, 0.45))',
        }}
      >
        {/* Heart-shaped botanical Syringa leaves */}
        <path
          d="M18 52 C10 24, 44 10, 66 30 C76 40, 64 72, 34 78 C22 72, 20 62, 18 52 Z"
          fill="rgba(110, 231, 183, 0.28)"
          stroke="rgba(167, 243, 208, 0.35)"
          strokeWidth="1"
        />
        <path
          d="M36 122 C16 110, 14 80, 38 72 C58 66, 76 86, 70 118 C56 126, 46 126, 36 122 Z"
          fill="rgba(52, 211, 153, 0.24)"
          stroke="rgba(167, 243, 208, 0.3)"
          strokeWidth="1"
        />
        <path
          d="M118 36 C126 14, 158 14, 170 36 C176 50, 156 72, 130 66 Z"
          fill="rgba(110, 231, 183, 0.22)"
        />

        {/* Cluster of 4-petal Syringa florets */}
        {clusterFlorets.map((f, idx) => (
          <g key={idx} transform={`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s})`}>
            {[0, 90, 180, 270].map((deg) => (
              <path
                key={deg}
                transform={`rotate(${deg})`}
                d="M0 -1 C-6 -8, -7 -16, 0 -20 C7 -16, 6 -8, 0 -1 Z"
                fill={f.c}
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="0.7"
              />
            ))}
            <circle cx="0" cy="0" r="2.6" fill="#FEF08A" />
          </g>
        ))}
      </svg>
    </div>
  );
};

export const WaterfallBackground: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (prefersReduced) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.065;
      currentY += (targetY - currentY) * 0.065;

      for (let i = 0; i < ITEMS.length; i++) {
        const el = layerRefs.current[i];
        if (!el) continue;
        const d = ITEMS[i].depth;
        const px = (-currentX * 26 * d).toFixed(2);
        const py = (-currentY * 16 * d).toFixed(2);
        const rx = (currentY * 12 * d).toFixed(2);
        const ry = (-currentX * 14 * d).toFixed(2);
        el.style.transform = `translate3d(${px}px, ${py}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #351C4D 0%, #522B75 48%, #6F3E96 100%)',
        perspective: '900px',
      }}
      aria-hidden="true"
    >
      {/* 3 Soft Lilac / Rose-Orchid / Lavender Radial Light Blooms */}
      <div
        className="absolute -top-28 -left-24 h-[580px] w-[580px] rounded-full opacity-60 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(233, 213, 255, 0.42) 0%, rgba(192, 132, 252, 0.14) 52%, transparent 75%)',
        }}
      />
      <div
        className="absolute top-1/4 -right-24 h-[620px] w-[620px] rounded-full opacity-55 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(245, 208, 254, 0.38) 0%, rgba(168, 85, 247, 0.14) 55%, transparent 76%)',
        }}
      />
      <div
        className="absolute -bottom-36 left-1/3 h-[540px] w-[660px] rounded-full opacity-50 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(251, 207, 232, 0.30) 0%, rgba(196, 181, 253, 0.14) 55%, transparent 75%)',
        }}
      />

      {/* Blooming Lilac Panicles (Гроздья сирени) framing corners */}
      <LilacPanicleCluster className="absolute -top-3 -left-3" />
      <LilacPanicleCluster className="absolute -right-3 -bottom-3" flip />

      {/* 28 Waterfall Items: 3D Satin Lilac Blossoms + 3D Clay Linear Equation Symbols */}
      {ITEMS.map((item, idx) => (
        <div
          key={item.id}
          ref={(el) => {
            layerRefs.current[idx] = el;
          }}
          className="absolute top-0 will-change-transform"
          style={{
            left: `${item.xPercent}%`,
            opacity: prefersReduced ? item.opacity * 0.65 : item.opacity,
          }}
        >
          <div
            className="waterfall-glyph"
            style={{
              fontSize: `${item.sizePx}px`,
              animationName:
                item.kind === 'symbol'
                  ? prefersReduced
                    ? item.colorAnim
                    : `waterfallDrop, ${item.colorAnim}`
                  : prefersReduced
                  ? 'none'
                  : 'waterfallDrop',
              animationDuration:
                item.kind === 'symbol'
                  ? prefersReduced
                    ? `${item.colorCycleDuration}s`
                    : `${item.fallDuration}s, ${item.colorCycleDuration}s`
                  : `${item.fallDuration}s`,
              animationTimingFunction:
                item.kind === 'symbol'
                  ? prefersReduced
                    ? 'ease-in-out'
                    : 'linear, ease-in-out'
                  : 'linear',
              animationIterationCount:
                item.kind === 'symbol' ? 'infinite, infinite' : 'infinite',
              animationDelay: prefersReduced
                ? '0s'
                : item.kind === 'symbol'
                ? `${item.fallDelay}s, -${(item.id * 1.3) % 7}s`
                : `${item.fallDelay}s`,
              transform: prefersReduced
                ? `translate3d(0, ${(item.id * 19) % 88}vh, 0)`
                : undefined,
            }}
          >
            {item.kind === 'floret4' ? (
              <LilacFloretSVG petals={4} size={item.sizePx} color={item.petalColor || '#E9D5FF'} />
            ) : item.kind === 'floret5' ? (
              <LilacFloretSVG petals={5} size={item.sizePx} color={item.petalColor || '#F5D0FE'} />
            ) : (
              item.symbol
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
