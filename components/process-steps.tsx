'use client';

import { useEffect, useRef } from 'react';
import { content } from '../app/content';

export function ProcessSteps() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const steps = Array.from(element.querySelectorAll<HTMLElement>('.process-marker'));
    let frame = 0;

    function update() {
      frame = 0;
      if (!element) return;
      const top = element.getBoundingClientRect().top;
      const markers = steps.map(step => {
        const rect = step.getBoundingClientRect();
        return rect.top + rect.height / 2;
      });
      const first = markers[0];
      const last = markers[markers.length - 1];
      const threshold = window.innerHeight * .64;
      const distance = Math.max(0, Math.min(last - first, threshold - first));
      element.style.setProperty('--process-start', `${first - top}px`);
      element.style.setProperty('--process-length', `${last - first}px`);
      element.style.setProperty('--process-progress', `${distance}px`);
      const active = markers.filter(marker => marker <= threshold).length - 1;
      steps.forEach((step, index) => {
        step.dataset.active = String(index === active);
        step.dataset.reached = String(index <= active);
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const resize = new ResizeObserver(schedule);
    resize.observe(element);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={list} className="process-steps">
      {content.process.steps.map((step, index) => (
        <li key={step}>
          <span className="process-marker" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h3>{step}</h3>
            {index === content.process.steps.length - 1 && <p>{content.process.details}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
