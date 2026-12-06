'use client';

import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';

type ButtonVariant = 'primary' | 'ghost' | 'light';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type AnchorProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export type ButtonProps = AnchorProps | NativeButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-cherry hover:bg-cherry-hover active:bg-cherry-pressed text-primary border border-transparent group-hover:[&_svg:last-child]:translate-x-[3px]',
  ghost:
    'bg-transparent hover:bg-surface-card text-primary border border-surface-border hover:border-white/30 group-hover:[&_svg:last-child]:rotate-12',
  light:
    'bg-primary hover:bg-white active:bg-smoke-light text-ink-black border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs font-medium',
  md: 'min-h-[44px] px-6 py-2.5 text-sm font-medium',
  lg: 'min-h-[48px] px-7 py-3 text-sm font-medium',
};

export default function Button(props: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...rest
  } = props;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 240, damping: 24, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 240, damping: 24, mass: 0.6 });

  const enableMagnetic = variant === 'primary' && !prefersReducedMotion;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!enableMagnetic || !ref.current) return;
    if (e.pointerType === 'touch' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    const maxPull = 8;
    const clampedX = Math.max(-maxPull, Math.min(maxPull, (offsetX / (rect.width / 2)) * maxPull));
    const clampedY = Math.max(-maxPull, Math.min(maxPull, (offsetY / (rect.height / 2)) * maxPull));
    rawX.set(clampedX);
    rawY.set(clampedY);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseStyles =
    'group inline-flex items-center justify-center gap-2 rounded-pill transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-2 focus-visible:ring-offset-ink-black disabled:opacity-50 disabled:pointer-events-none select-none [&_svg:last-child]:transition-transform [&_svg:last-child]:duration-200';

  const classes = `${baseStyles} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as Omit<AnchorProps, keyof BaseProps>;
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        onPointerMove={enableMagnetic ? handlePointerMove : undefined}
        onPointerLeave={enableMagnetic ? handlePointerLeave : undefined}
        style={enableMagnetic ? { x: springX, y: springY } : undefined}
        className={classes}
        {...(anchorRest as Record<string, unknown>)}
      >
        {children}
      </motion.a>
    );
  }

  const buttonRest = rest as Omit<NativeButtonProps, keyof BaseProps>;
  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      onPointerMove={enableMagnetic ? handlePointerMove : undefined}
      onPointerLeave={enableMagnetic ? handlePointerLeave : undefined}
      style={enableMagnetic ? { x: springX, y: springY } : undefined}
      className={classes}
      {...(buttonRest as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}
