'use client';

import React from 'react';
import { useState, useEffect, useRef } from 'react';

export function BlurReveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const t = setTimeout(() => setShown(true), delay);
      return () => clearTimeout(t);
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => setShown(true), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <span
      ref={ref}
      className={`inline-block transition-all duration-700 ${className}`}
      style={{
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        opacity: shown ? 1 : 0,
        filter: shown ? 'blur(0px)' : 'blur(10px)',
        transform: shown ? 'translateY(0px)' : 'translateY(14px)',
      }}
    >
      {children}
    </span>
  );
}

