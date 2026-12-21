import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type AnimatedTextMode = 'words' | 'blur' | 'chars' | 'gradient' | 'reveal';

interface AnimatedTextProps {
  text: string;
  mode?: AnimatedTextMode;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  mode = 'words',
  as: Tag = 'div',
  className = '',
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  if (mode === 'gradient') {
    return (
      <Tag className={className}>
        <motion.span
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block bg-gradient-to-r from-white via-purple-100 to-pink-200 bg-clip-text text-transparent"
        >
          {text}
        </motion.span>
      </Tag>
    );
  }

  if (mode === 'reveal') {
    return (
      <Tag className={`overflow-hidden ${className}`}>
        <motion.span
          initial={{ y: '108%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {text}
        </motion.span>
      </Tag>
    );
  }

  if (mode === 'chars') {
    const words = text.split(' ');
    let charCounter = 0;
    return (
      <Tag className={className} style={{ perspective: '750px' }}>
        {words.map((word, wIdx) => (
          <span key={wIdx} className="mr-[0.28em] inline-block whitespace-nowrap">
            {Array.from(word).map((ch, cIdx) => {
              const idx = charCounter++;
              return (
                <motion.span
                  key={cIdx}
                  initial={{ opacity: 0, y: 18, rotateX: -75, rotateY: 18 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
                  transition={{
                    duration: 0.52,
                    delay: delay + idx * 0.02,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block origin-bottom"
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
        ))}
      </Tag>
    );
  }

  if (mode === 'blur') {
    const words = text.split(' ');
    return (
      <Tag className={className}>
        {words.map((word, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0, filter: 'blur(12px)', y: 8 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{
              duration: 0.52,
              delay: delay + idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mr-[0.28em] inline-block"
          >
            {word}
          </motion.span>
        ))}
      </Tag>
    );
  }

  // Default: 'words'
  const words = text.split(' ');
  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.46,
            delay: delay + idx * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mr-[0.28em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
};

interface CountUpProps {
  end: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const CountUp: React.FC<CountUpProps> = ({
  end,
  duration = 1.25,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState<number>(prefersReduced ? end : 0);

  useEffect(() => {
    if (prefersReduced) {
      setValue(end);
      return;
    }

    let startTs: number | null = null;
    let rafId = 0;

    const step = (ts: number) => {
      if (startTs === null) startTs = ts;
      const elapsed = (ts - startTs) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [end, duration, prefersReduced]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals).replace('.', ',')
      : Math.round(value).toLocaleString('ru-RU');

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export const StaggerGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayChildren?: number;
  stagger?: number;
}> = ({ children, className = '', delayChildren = 0.08, stagger = 0.07 }) => {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: prefersReduced
            ? { staggerChildren: 0 }
            : { delayChildren, staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
