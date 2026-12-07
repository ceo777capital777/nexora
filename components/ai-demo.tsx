'use client';

import { ArrowRight, MessageSquare, ScanLine } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { content } from '../app/content';

export function AiDemo() {
  const panel = useRef<HTMLDivElement>(null);
  const demo = content.aiDemo;

  useEffect(() => {
    const element = panel.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!element || motion.matches || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (!motion.matches) element.classList.add('ai-demo-play');
      observer.disconnect();
    }, { threshold: .22 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="shell ai-demo" id="ai-demo" aria-labelledby="ai-demo-title">
      <div className="ai-demo-panel" ref={panel}>
        <div className="ai-demo-label"><ScanLine size={17} aria-hidden="true" />{demo.label}</div>
        <h2 id="ai-demo-title">{demo.title}</h2>
        <p className="ai-demo-lead">{demo.description}</p>
        <div className="ai-demo-flow">
          <div className="ai-demo-input">
            <h3><MessageSquare size={17} aria-hidden="true" />{demo.messageLabel}</h3>
            <blockquote>{demo.message}</blockquote>
          </div>
          <div className="ai-demo-arrow" aria-hidden="true"><ArrowRight size={22} /></div>
          <div className="ai-demo-output">
            <h3>{demo.resultLabel}</h3>
            <dl>{demo.fields.map(field => <div key={field.label}><dt>{field.label}</dt><dd>{field.value}</dd></div>)}</dl>
            <p>{demo.followUp}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
