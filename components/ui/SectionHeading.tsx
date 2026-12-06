'use client';

import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  mutedTitle?: string;
  description?: string;
  className?: string;
}

interface ScrubWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isPrimary: boolean;
}

function ScrubWord({ word, progress, range, isPrimary }: ScrubWordProps) {
  const opacity = useTransform(progress, range, [0.25, 1]);
  const whiteOverlayOpacity = useTransform(progress, range, [0, 1]);

  if (!isPrimary) {
    return (
      <motion.span style={{ opacity }} className="inline-block text-smoke">
        {word}
      </motion.span>
    );
  }

  return (
    <motion.span style={{ opacity }} className="relative inline-block">
      <span className="text-smoke" aria-hidden="true">
        {word}
      </span>
      <motion.span
        style={{ opacity: whiteOverlayOpacity }}
        className="absolute inset-0 text-primary"
      >
        {word}
      </motion.span>
    </motion.span>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  mutedTitle,
  description,
  className = '',
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ['start 0.92', 'start 0.45'],
  });

  const primaryWords = title.trim().split(/\s+/);
  const mutedWords = mutedTitle ? mutedTitle.trim().split(/\s+/) : [];
  const totalWords = primaryWords.length + mutedWords.length;

  const getWordRange = (index: number): [number, number] => {
    const start = (index / Math.max(totalWords, 1)) * 0.65;
    const end = Math.min(start + 0.35, 1);
    return [start, end];
  };

  return (
    <div className={`max-w-2xl ${className}`}>
      <div className="inline-flex items-center gap-2.5">
        <span className="w-4 h-[1px] bg-cherry shrink-0" aria-hidden="true" />
        <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-smoke antialiased uppercase">
          {eyebrow}
        </span>
      </div>

      <h2
        ref={headingRef}
        className="text-3xl sm:text-4xl lg:text-[42px] font-light tracking-[-0.025em] leading-[1.12] text-balance text-primary mt-3"
      >
        {prefersReducedMotion ? (
          <>
            <span className="text-primary">{title}</span>
            {mutedTitle ? (
              <>
                {' '}
                <span className="text-smoke">{mutedTitle}</span>
              </>
            ) : null}
          </>
        ) : (
          <>
            {primaryWords.map((word, idx) => (
              <React.Fragment key={`p-${idx}`}>
                <ScrubWord
                  word={word}
                  progress={scrollYProgress}
                  range={getWordRange(idx)}
                  isPrimary
                />
                {idx < primaryWords.length - 1 || mutedWords.length > 0 ? ' ' : ''}
              </React.Fragment>
            ))}
            {mutedWords.map((word, idx) => (
              <React.Fragment key={`m-${idx}`}>
                <ScrubWord
                  word={word}
                  progress={scrollYProgress}
                  range={getWordRange(primaryWords.length + idx)}
                  isPrimary={false}
                />
                {idx < mutedWords.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </>
        )}
      </h2>

      {description && (
        <p className="text-base text-smoke mt-4 leading-relaxed font-normal text-balance">
          {description}
        </p>
      )}
    </div>
  );
}
