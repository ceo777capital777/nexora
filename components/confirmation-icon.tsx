'use client';

import { Check } from 'lucide-react';
import { useEffect, useRef } from 'react';

export function ConfirmationIcon() {
  const icon = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = icon.current;
    if (!element || !window.IntersectionObserver) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (!motion.matches) element.classList.add('confirmation-icon-enter');
      observer.disconnect();
    }, { threshold: .6 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={icon} className="confirmation-icon" aria-hidden="true"><Check size={21} /></div>;
}
