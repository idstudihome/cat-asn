import React, { useEffect, useState } from 'react';
import {
  getRuntimeMotionEnvironment,
  shouldEnableSmoothMotion
} from '../../engine/motionCapabilities';

interface TextMorphProps {
  items: string[];
  intervalMs?: number;
  className?: string;
}

/**
 * Zero-CLS Text Morph using CSS Grid overlay (`grid-area: 1 / 1`).
 * Because all items occupy the same grid cell, the container reserves the exact
 * bounding box of the widest/tallest phrase and never causes Layout Shift (CLS = 0).
 */
export default function TextMorph({
  items,
  intervalMs = 3200,
  className = ''
}: TextMorphProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const env = getRuntimeMotionEnvironment();
    if (!shouldEnableSmoothMotion(env)) return;

    const id = window.setInterval(() => {
      setActiveIndex(prev => (prev + 1) % items.length);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [items.length, intervalMs]);

  if (!items.length) return null;

  return (
    <span
      className={`zero-cls-text-morph ${className}`.trim()}
      data-testid="hero-text-morph"
    >
      {items.map((phrase, idx) => {
        const isActive = idx === activeIndex;
        return (
          <span
            key={phrase}
            className={`text-morph-cell ${isActive ? 'is-active' : 'is-inactive'}`}
            aria-hidden={!isActive}
          >
            {phrase}
          </span>
        );
      })}
    </span>
  );
}
