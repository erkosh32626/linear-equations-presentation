import React, { useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion, Variants } from 'framer-motion';

export const CINE_EASE = [0.65, 0, 0.35, 1] as const;

export const TRANSITION_META: { id: number; name: string; duration: number }[] = [
  { id: 0, name: '1. Zoom Through', duration: 0.9 },
  { id: 1, name: '2. Diamond Iris', duration: 0.95 },
  { id: 2, name: '3. Liquid Morph', duration: 1.0 },
  { id: 3, name: '4. Split Curtain', duration: 0.9 },
  { id: 4, name: '5. Parallax Slide', duration: 0.85 },
  { id: 5, name: '6. 3D Cube Rotation', duration: 1.0 },
  { id: 6, name: '7. Prism Diagonal Slice', duration: 0.95 },
  { id: 7, name: '8. Light Sweep Wipe', duration: 0.9 },
  { id: 8, name: '9. 3D Portal Flip', duration: 0.95 },
  { id: 9, name: '10. Circular Reveal', duration: 1.0 },
  { id: 10, name: '11. Particle Dissolve', duration: 1.0 },
  { id: 11, name: '12. 3D Depth Cascade', duration: 0.9 },
  { id: 12, name: '13. Cosmic Vortex', duration: 0.95 },
  { id: 13, name: '14. Cinematic Zoom', duration: 1.1 },
];

// Generate a 24-point organic liquid blob polygon string around (50%, 50%)
function makeLiquidBlobPolygon(radiusPct: number, wobbleAmp: number, phase: number): string {
  const pts: string[] = [];
  const N = 24;
  for (let i = 0; i < N; i++) {
    const theta = (i / N) * Math.PI * 2;
    const wave =
      Math.sin(theta * 3 + phase) * 0.55 +
      Math.cos(theta * 5 - phase * 1.3) * 0.3 +
      Math.sin(theta * 2 + phase * 0.7) * 0.15;
    const r = Math.max(0, radiusPct + wave * wobbleAmp);
    const x = 50 + r * Math.cos(theta);
    const y = 50 + r * 1.12 * Math.sin(theta);
    pts.push(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  }
  return `polygon(${pts.join(', ')})`;
}

const LIQUID_STAGE_0 = makeLiquidBlobPolygon(0.5, 0.2, 0);
const LIQUID_STAGE_1 = makeLiquidBlobPolygon(28, 7.5, 1.1);
const LIQUID_STAGE_2 = makeLiquidBlobPolygon(68, 10.5, 2.3);
const LIQUID_STAGE_3 = makeLiquidBlobPolygon(148, 4.0, 3.4);

// Generate matching SVG points (0..100 viewBox) for the Liquid Morph glowing contour overlay
function makeLiquidSvgPoints(radius: number, wobble: number, phase: number): string {
  const pts: string[] = [];
  const N = 24;
  for (let i = 0; i < N; i++) {
    const theta = (i / N) * Math.PI * 2;
    const wave =
      Math.sin(theta * 3 + phase) * 0.55 +
      Math.cos(theta * 5 - phase * 1.3) * 0.3 +
      Math.sin(theta * 2 + phase * 0.7) * 0.15;
    const r = Math.max(0, radius + wave * wobble);
    const x = 50 + r * Math.cos(theta);
    const y = 50 + r * 1.12 * Math.sin(theta);
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pts.join(' ');
}

export interface TransitionContext {
  tIdx: number; // 0..13
  direction: 1 | -1;
  halfWidth: number;
}

function getSlideVariants(): Variants {
  return {
    initial: (ctx: TransitionContext) => {
      const { tIdx, direction, halfWidth } = ctx;
      const dur = TRANSITION_META[tIdx]?.duration ?? 0.95;
      const baseTransition = { duration: dur, ease: CINE_EASE };

      switch (tIdx) {
        // 1. Zoom Through (0.9s)
        case 0:
          return {
            opacity: 0,
            scale: direction > 0 ? 0.68 : 1.44,
            filter: 'blur(12px)',
            zIndex: 20,
            transition: baseTransition,
          };

        // 2. Diamond Iris (0.95s)
        case 1:
          return direction > 0
            ? {
                clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
                scale: 1.04,
                opacity: 1,
                zIndex: 20,
                transition: baseTransition,
              }
            : {
                clipPath: 'polygon(50% -65%, 165% 50%, 50% 165%, -65% 50%)',
                scale: 0.96,
                opacity: 1,
                zIndex: 10,
                transition: baseTransition,
              };

        // 3. Liquid Morph (1.0s)
        case 2:
          return direction > 0
            ? {
                clipPath: LIQUID_STAGE_0,
                scale: 1.03,
                opacity: 1,
                zIndex: 20,
                transition: baseTransition,
              }
            : {
                clipPath: LIQUID_STAGE_3,
                scale: 0.97,
                opacity: 1,
                zIndex: 10,
                transition: baseTransition,
              };

        // 4. Split Curtain (0.9s)
        case 3:
          return direction > 0
            ? {
                clipPath: 'inset(0% 50% 0% 50%)',
                scale: 1.02,
                opacity: 1,
                zIndex: 20,
                transition: baseTransition,
              }
            : {
                clipPath: 'inset(0% 0% 0% 0%)',
                scale: 0.97,
                opacity: 1,
                zIndex: 10,
                transition: baseTransition,
              };

        // 5. Parallax Slide (0.85s)
        case 4:
          return direction > 0
            ? {
                x: '100%',
                scale: 1,
                opacity: 1,
                zIndex: 20,
                transition: baseTransition,
              }
            : {
                x: '-42%',
                scale: 0.92,
                opacity: 0.4,
                zIndex: 10,
                transition: baseTransition,
              };

        // 6. 3D Cube Rotation (1.0s)
        case 5:
          return {
            rotateY: direction > 0 ? 90 : -90,
            opacity: 0.15,
            transformOrigin: `50% 50% -${halfWidth}px`,
            backfaceVisibility: 'hidden' as const,
            zIndex: 20,
            transition: baseTransition,
          };

        // 7. Prism Diagonal Slice (0.95s)
        case 6:
          return direction > 0
            ? {
                clipPath: 'polygon(-35% 135%, -35% 135%, -35% 135%, -35% 135%)',
                opacity: 1,
                zIndex: 20,
                transition: baseTransition,
              }
            : {
                clipPath: 'polygon(-25% -25%, 145% -25%, 145% 145%, -25% 145%)',
                scale: 0.97,
                opacity: 1,
                zIndex: 10,
                transition: baseTransition,
              };

        // 8. Light Sweep Wipe (0.9s)
        case 7:
          return direction > 0
            ? {
                clipPath: 'polygon(-25% 0%, -15% 0%, -35% 100%, -35% 100%)',
                opacity: 1,
                zIndex: 20,
                transition: baseTransition,
              }
            : {
                clipPath: 'polygon(-20% 0%, 135% 0%, 115% 100%, -35% 100%)',
                scale: 0.98,
                opacity: 1,
                zIndex: 10,
                transition: baseTransition,
              };

        // 9. 3D Portal Flip (0.95s)
        case 8:
          return {
            rotateY: direction > 0 ? 78 : -78,
            scale: 0.82,
            opacity: 0,
            filter: 'blur(6px)',
            zIndex: 20,
            transition: baseTransition,
          };

        // 10. Circular Reveal (1.0s)
        case 9:
          return direction > 0
            ? {
                clipPath: 'circle(0% at 50% 50%)',
                scale: 1.04,
                opacity: 1,
                zIndex: 20,
                transition: baseTransition,
              }
            : {
                clipPath: 'circle(115% at 50% 50%)',
                scale: 0.96,
                opacity: 1,
                zIndex: 10,
                transition: baseTransition,
              };

        // 11. Particle Dissolve (1.0s)
        case 10:
          return {
            opacity: 0,
            scale: direction > 0 ? 0.94 : 1.06,
            filter: 'blur(16px)',
            zIndex: 20,
            transition: baseTransition,
          };

        // 12. 3D Depth Cascade (0.9s)
        case 11:
          return {
            y: direction > 0 ? '88%' : '-88%',
            rotateX: direction > 0 ? 26 : -26,
            scale: 0.86,
            opacity: 0,
            zIndex: 20,
            transition: baseTransition,
          };

        // 13. Cosmic Vortex (0.95s)
        case 12:
          return {
            rotateZ: direction > 0 ? -10 : 10,
            scale: direction > 0 ? 0.78 : 1.16,
            opacity: 0,
            filter: 'blur(8px)',
            zIndex: 20,
            transition: baseTransition,
          };

        // 14. Cinematic Zoom (1.1s)
        case 13:
        default:
          return {
            scale: direction > 0 ? 1.24 : 0.82,
            opacity: 0,
            filter: 'blur(10px)',
            zIndex: 20,
            transition: baseTransition,
          };
      }
    },

    animate: (ctx: TransitionContext) => {
      const { tIdx, direction, halfWidth } = ctx;
      const dur = TRANSITION_META[tIdx]?.duration ?? 0.95;
      const baseTransition = { duration: dur, ease: CINE_EASE };

      if (tIdx === 2 && direction > 0) {
        return {
          clipPath: [LIQUID_STAGE_0, LIQUID_STAGE_1, LIQUID_STAGE_2, LIQUID_STAGE_3],
          scale: 1,
          opacity: 1,
          x: '0%',
          y: '0%',
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          filter: 'blur(0px)',
          zIndex: 20,
          transition: baseTransition,
        };
      }

      if (tIdx === 5) {
        return {
          rotateY: 0,
          opacity: 1,
          transformOrigin: `50% 50% -${halfWidth}px`,
          backfaceVisibility: 'hidden' as const,
          zIndex: 20,
          transition: baseTransition,
        };
      }

      let targetClip: string | undefined;
      if (tIdx === 1) targetClip = 'polygon(50% -65%, 165% 50%, 50% 165%, -65% 50%)';
      else if (tIdx === 2) targetClip = LIQUID_STAGE_3;
      else if (tIdx === 3) targetClip = 'inset(0% 0% 0% 0%)';
      else if (tIdx === 6) targetClip = 'polygon(-25% -25%, 145% -25%, 145% 145%, -25% 145%)';
      else if (tIdx === 7) targetClip = 'polygon(-20% 0%, 135% 0%, 115% 100%, -35% 100%)';
      else if (tIdx === 9) targetClip = 'circle(115% at 50% 50%)';

      return {
        opacity: 1,
        scale: 1,
        x: '0%',
        y: '0%',
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        filter: 'blur(0px)',
        ...(targetClip ? { clipPath: targetClip } : {}),
        zIndex: 20,
        transition: baseTransition,
      };
    },

    exit: (ctx: TransitionContext) => {
      const { tIdx, direction, halfWidth } = ctx;
      const dur = TRANSITION_META[tIdx]?.duration ?? 0.95;
      const baseTransition = { duration: dur, ease: CINE_EASE };

      switch (tIdx) {
        // 1. Zoom Through
        case 0:
          return {
            opacity: 0,
            scale: direction > 0 ? 1.44 : 0.68,
            filter: 'blur(14px)',
            zIndex: 10,
            transition: baseTransition,
          };

        // 2. Diamond Iris (reverse collapses diamond on top!)
        case 1:
          return direction > 0
            ? {
                scale: 0.95,
                opacity: 0.25,
                zIndex: 10,
                transition: baseTransition,
              }
            : {
                clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
                scale: 1.03,
                opacity: 1,
                zIndex: 30,
                transition: baseTransition,
              };

        // 3. Liquid Morph (reverse collapses 24-pt liquid blob!)
        case 2:
          return direction > 0
            ? {
                scale: 0.96,
                opacity: 0.25,
                zIndex: 10,
                transition: baseTransition,
              }
            : {
                clipPath: [LIQUID_STAGE_3, LIQUID_STAGE_2, LIQUID_STAGE_1, LIQUID_STAGE_0],
                scale: 1.02,
                opacity: 1,
                zIndex: 30,
                transition: baseTransition,
              };

        // 4. Split Curtain (reverse closes curtains to center!)
        case 3:
          return direction > 0
            ? {
                scale: 0.96,
                opacity: 0.3,
                zIndex: 10,
                transition: baseTransition,
              }
            : {
                clipPath: 'inset(0% 50% 0% 50%)',
                opacity: 1,
                zIndex: 30,
                transition: baseTransition,
              };

        // 5. Parallax Slide (reverse slides current out to +100% while previous comes from -42%)
        case 4:
          return direction > 0
            ? {
                x: '-42%',
                scale: 0.92,
                opacity: 0.32,
                zIndex: 10,
                transition: baseTransition,
              }
            : {
                x: '100%',
                scale: 1,
                opacity: 1,
                zIndex: 30,
                transition: baseTransition,
              };

        // 6. 3D Cube Rotation
        case 5:
          return {
            rotateY: direction > 0 ? -90 : 90,
            opacity: 0.15,
            transformOrigin: `50% 50% -${halfWidth}px`,
            backfaceVisibility: 'hidden' as const,
            zIndex: 10,
            transition: baseTransition,
          };

        // 7. Prism Diagonal Slice
        case 6:
          return direction > 0
            ? {
                scale: 0.96,
                opacity: 0.3,
                zIndex: 10,
                transition: baseTransition,
              }
            : {
                clipPath: 'polygon(-35% 135%, -35% 135%, -35% 135%, -35% 135%)',
                opacity: 1,
                zIndex: 30,
                transition: baseTransition,
              };

        // 8. Light Sweep Wipe
        case 7:
          return direction > 0
            ? {
                scale: 0.97,
                opacity: 0.3,
                zIndex: 10,
                transition: baseTransition,
              }
            : {
                clipPath: 'polygon(-25% 0%, -15% 0%, -35% 100%, -35% 100%)',
                opacity: 1,
                zIndex: 30,
                transition: baseTransition,
              };

        // 9. 3D Portal Flip
        case 8:
          return {
            rotateY: direction > 0 ? -78 : 78,
            scale: 0.82,
            opacity: 0,
            filter: 'blur(6px)',
            zIndex: 10,
            transition: baseTransition,
          };

        // 10. Circular Reveal
        case 9:
          return direction > 0
            ? {
                scale: 0.96,
                opacity: 0.3,
                zIndex: 10,
                transition: baseTransition,
              }
            : {
                clipPath: 'circle(0% at 50% 50%)',
                opacity: 1,
                zIndex: 30,
                transition: baseTransition,
              };

        // 11. Particle Dissolve
        case 10:
          return {
            opacity: 0,
            scale: direction > 0 ? 1.06 : 0.94,
            filter: 'blur(16px)',
            zIndex: 10,
            transition: baseTransition,
          };

        // 12. 3D Depth Cascade
        case 11:
          return {
            y: direction > 0 ? '-88%' : '88%',
            rotateX: direction > 0 ? -26 : 26,
            scale: 0.86,
            opacity: 0,
            zIndex: 10,
            transition: baseTransition,
          };

        // 13. Cosmic Vortex
        case 12:
          return {
            rotateZ: direction > 0 ? 10 : -10,
            scale: direction > 0 ? 1.16 : 0.78,
            opacity: 0,
            filter: 'blur(8px)',
            zIndex: 10,
            transition: baseTransition,
          };

        // 14. Cinematic Zoom
        case 13:
        default:
          return {
            scale: direction > 0 ? 0.82 : 1.24,
            opacity: 0,
            filter: 'blur(10px)',
            zIndex: 10,
            transition: baseTransition,
          };
      }
    },
  };
}

/* HTML5 Canvas 220 Neon Particles Burst for Transition #11 (Particle Dissolve) */
const ParticleBurstCanvas: React.FC<{ triggerKey: number; direction: 1 | -1 }> = ({
  triggerKey,
  direction,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);

    const palette = ['#C084FC', '#F472B6', '#38BDF8', '#34D399', '#FFFFFF', '#FBBF24'];
    const count = 220;
    const particles = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.6 + Math.random() * 7.5;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: Math.cos(angle) * speed + direction * 2.4,
        vy: Math.sin(angle) * speed - 0.8,
        r: 1.8 + Math.random() * 4.2,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: 0.013 + Math.random() * 0.012,
      };
    });

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      let alive = 0;

      for (const p of particles) {
        if (p.life <= 0) continue;
        alive++;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        const alpha = Math.max(0, p.life);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (alive > 0) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [triggerKey, direction]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-45"
      aria-hidden="true"
    />
  );
};

/* Cinematic Overlay FX Layer matching each transition */
const TransitionOverlayFX: React.FC<{
  transitionSeq: number;
  ctx: TransitionContext;
}> = ({ transitionSeq, ctx }) => {
  if (transitionSeq === 0) return null;
  const { tIdx, direction } = ctx;
  const dur = TRANSITION_META[tIdx]?.duration ?? 0.95;

  // #2 Diamond Iris Glowing Rim
  if (tIdx === 1) {
    const startScale = direction > 0 ? 0.02 : 2.3;
    const endScale = direction > 0 ? 2.3 : 0.02;
    return (
      <motion.div
        key={`fx-${transitionSeq}`}
        initial={{ opacity: 0.95, scale: startScale }}
        animate={{ opacity: 0, scale: endScale }}
        transition={{ duration: dur, ease: CINE_EASE }}
        className="pointer-events-none fixed inset-0 z-45 flex items-center justify-center"
      >
        <div
          className="h-[64vmin] w-[64vmin] rotate-45 border-[3px] border-sky-300"
          style={{
            boxShadow: '0 0 32px #38bdf8, 0 0 64px #a855f7, inset 0 0 28px #c084fc',
          }}
        />
      </motion.div>
    );
  }

  // #3 Liquid Morph Glowing Organic Contour
  if (tIdx === 2) {
    const startScale = direction > 0 ? 0.05 : 2.5;
    const endScale = direction > 0 ? 2.5 : 0.05;
    const blobPts = makeLiquidSvgPoints(34, 4.5, 1.4);
    return (
      <motion.div
        key={`fx-${transitionSeq}`}
        initial={{ opacity: 0.95, scale: startScale, rotate: 0 }}
        animate={{ opacity: 0, scale: endScale, rotate: direction * 24 }}
        transition={{ duration: dur, ease: CINE_EASE }}
        className="pointer-events-none fixed inset-0 z-45 flex items-center justify-center"
      >
        <svg viewBox="0 0 100 100" className="h-[80vmin] w-[80vmin] overflow-visible">
          <polygon
            points={blobPts}
            fill="none"
            stroke="#e879f9"
            strokeWidth="1.4"
            style={{ filter: 'drop-shadow(0 0 8px #e879f9) drop-shadow(0 0 18px #38bdf8)' }}
          />
        </svg>
      </motion.div>
    );
  }

  // #4 Split Curtain Two Neon Vertical Laser Lines
  if (tIdx === 3) {
    const leftFrom = direction > 0 ? '50%' : '0%';
    const leftTo = direction > 0 ? '0%' : '50%';
    const rightFrom = direction > 0 ? '50%' : '100%';
    const rightTo = direction > 0 ? '100%' : '50%';
    return (
      <div key={`fx-${transitionSeq}`} className="pointer-events-none fixed inset-0 z-45">
        <motion.div
          initial={{ left: leftFrom, opacity: 1 }}
          animate={{ left: leftTo, opacity: 0 }}
          transition={{ duration: dur, ease: CINE_EASE }}
          className="absolute top-0 bottom-0 w-[3px] bg-gradient-to-b from-sky-300 via-white to-fuchsia-400 shadow-[0_0_24px_#e879f9,0_0_48px_#38bdf8]"
        />
        <motion.div
          initial={{ left: rightFrom, opacity: 1 }}
          animate={{ left: rightTo, opacity: 0 }}
          transition={{ duration: dur, ease: CINE_EASE }}
          className="absolute top-0 bottom-0 w-[3px] bg-gradient-to-b from-sky-300 via-white to-fuchsia-400 shadow-[0_0_24px_#e879f9,0_0_48px_#38bdf8]"
        />
      </div>
    );
  }

  // #7 Prism Diagonal Slice Spectral Light Overlay
  if (tIdx === 6) {
    const fromXY = direction > 0 ? '-110%' : '110%';
    const toXY = direction > 0 ? '110%' : '-110%';
    return (
      <motion.div
        key={`fx-${transitionSeq}`}
        initial={{ x: fromXY, y: direction > 0 ? '80%' : '-80%', opacity: 0.95 }}
        animate={{ x: toXY, y: direction > 0 ? '-80%' : '80%', opacity: 0 }}
        transition={{ duration: dur, ease: CINE_EASE }}
        style={{
          mixBlendMode: 'screen',
          background:
            'linear-gradient(135deg, transparent 32%, rgba(56,189,248,0.55) 45%, rgba(255,255,255,0.85) 50%, rgba(217,70,239,0.65) 55%, transparent 68%)',
        }}
        className="pointer-events-none fixed -inset-32 z-45"
      />
    );
  }

  // #8 Light Sweep Wipe Oblique White-Violet Ray
  if (tIdx === 7) {
    const fromX = direction > 0 ? '-55vw' : '115vw';
    const toX = direction > 0 ? '115vw' : '-55vw';
    return (
      <motion.div
        key={`fx-${transitionSeq}`}
        initial={{ x: fromX, opacity: 0.95 }}
        animate={{ x: toX, opacity: 0.15 }}
        transition={{ duration: dur, ease: CINE_EASE }}
        style={{
          mixBlendMode: 'screen',
          transform: 'skewX(-18deg)',
          background:
            'linear-gradient(90deg, transparent, rgba(167,139,250,0.45), rgba(255,255,255,0.92), rgba(232,121,249,0.45), transparent)',
        }}
        className="pointer-events-none fixed top-0 bottom-0 left-0 z-45 w-52 blur-[2px]"
      />
    );
  }

  // #10 Circular Reveal Expanding Ring
  if (tIdx === 9) {
    const s0 = direction > 0 ? 0.02 : 2.5;
    const s1 = direction > 0 ? 2.5 : 0.02;
    return (
      <motion.div
        key={`fx-${transitionSeq}`}
        initial={{ scale: s0, opacity: 0.95 }}
        animate={{ scale: s1, opacity: 0 }}
        transition={{ duration: dur, ease: CINE_EASE }}
        className="pointer-events-none fixed inset-0 z-45 flex items-center justify-center"
      >
        <div
          className="h-[72vmin] w-[72vmin] rounded-full border-[3px] border-violet-200"
          style={{
            boxShadow: '0 0 32px #c084fc, 0 0 64px #38bdf8, inset 0 0 28px #e879f9',
          }}
        />
      </motion.div>
    );
  }

  // #11 Particle Dissolve Canvas
  if (tIdx === 10) {
    return <ParticleBurstCanvas key={`fx-${transitionSeq}`} triggerKey={transitionSeq} direction={direction} />;
  }

  // #13 Cosmic Vortex Conic Light Swirl
  if (tIdx === 12) {
    return (
      <motion.div
        key={`fx-${transitionSeq}`}
        initial={{ opacity: 0, rotate: 0, scale: 0.7 }}
        animate={{ opacity: [0, 0.72, 0], rotate: direction * 155, scale: 1.45 }}
        transition={{ duration: dur, ease: CINE_EASE }}
        style={{
          mixBlendMode: 'screen',
          background:
            'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(168,85,247,0.55) 70deg, rgba(56,189,248,0.55) 140deg, transparent 210deg, rgba(236,72,153,0.5) 290deg, transparent 360deg)',
        }}
        className="pointer-events-none fixed -inset-32 z-45 blur-2xl"
      />
    );
  }

  // #14 Cinematic Zoom 13vh Letterbox Bars
  if (tIdx === 13) {
    return (
      <div key={`fx-${transitionSeq}`} className="pointer-events-none fixed inset-0 z-45">
        <motion.div
          initial={{ y: '-100%' }}
          animate={{ y: ['-100%', '0%', '0%', '-100%'] }}
          transition={{ duration: dur, times: [0, 0.25, 0.76, 1], ease: CINE_EASE }}
          className="absolute top-0 right-0 left-0 h-[13vh] bg-[#040309] shadow-[0_8px_32px_rgba(0,0,0,0.85)]"
        />
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: ['100%', '0%', '0%', '100%'] }}
          transition={{ duration: dur, times: [0, 0.25, 0.76, 1], ease: CINE_EASE }}
          className="absolute right-0 bottom-0 left-0 h-[13vh] bg-[#040309] shadow-[0_-8px_32px_rgba(0,0,0,0.85)]"
        />
      </div>
    );
  }

  return null;
};

interface SlideTransitionEngineProps {
  slideIndex: number;
  transitionSeq: number;
  ctx: TransitionContext;
  children: React.ReactNode;
}

export const SlideTransitionEngine: React.FC<SlideTransitionEngineProps> = ({
  slideIndex,
  transitionSeq,
  ctx,
  children,
}) => {
  const prefersReduced = useReducedMotion();
  const variants = useMemo(() => getSlideVariants(), []);

  if (prefersReduced) {
    return (
      <div className="relative z-10 flex h-[100dvh] w-full items-center justify-center pt-16 pb-16 px-4 md:px-10">
        <div className="h-full w-full max-w-[1380px]">{children}</div>
      </div>
    );
  }

  return (
    <div
      className="relative z-10 h-[100dvh] w-full overflow-hidden"
      style={{
        perspective: '2200px',
        transformStyle: 'preserve-3d',
      }}
    >
      <TransitionOverlayFX transitionSeq={transitionSeq} ctx={ctx} />

      <AnimatePresence mode="sync" initial={false} custom={ctx}>
        <motion.div
          key={slideIndex}
          custom={ctx}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ transformStyle: 'preserve-3d' }}
          className="absolute inset-0 flex items-center justify-center pt-[68px] pb-[70px] px-4 md:px-9 lg:px-12 will-change-transform"
        >
          <div className="flex h-full w-full max-w-[1380px] flex-col justify-center">
            {children}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
