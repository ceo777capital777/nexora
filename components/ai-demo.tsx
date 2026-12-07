'use client';

import { ArrowRight, MessageSquare, ScanLine } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { content } from '../app/content';

export function AiDemo() {
  const panel = useRef<HTMLDivElement>(null);
  const demo = content.aiDemo;
  const groupName = useId();
  const [{ current, previous }, setScenario] = useState({ current: 0, previous: 0 });
  const scenario = demo.scenarios[current];
  const previousScenario = demo.scenarios[previous];

  useEffect(() => {
    const element = panel.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!element || motion.matches || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (!motion.matches && !element.dataset.interacted) element.classList.add('ai-demo-play');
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
        <fieldset className="ai-demo-options">
          <legend className="sr-only">{demo.scenarioLabel}</legend>
          {demo.scenarios.map((option, index) => (
            <label key={option.id}>
              <input
                className="sr-only"
                type="radio"
                name={groupName}
                checked={current === index}
                onChange={() => {
                  if (panel.current) {
                    panel.current.dataset.interacted = 'true';
                    panel.current.classList.remove('ai-demo-play');
                  }
                  setScenario(state => ({ current: index, previous: state.current }));
                }}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
        <div className="ai-demo-flow">
          <div className="ai-demo-input">
            <h3><MessageSquare size={17} aria-hidden="true" />{demo.messageLabel}</h3>
            <blockquote>{scenario.message}</blockquote>
          </div>
          <div className="ai-demo-arrow" aria-hidden="true"><ArrowRight size={22} /></div>
          <div className="ai-demo-output" aria-live="polite" aria-atomic="true">
            <h3>{demo.resultLabel}</h3>
            <dl>{demo.fields.map((label, index) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd key={scenario.values[index]} data-changed={scenario.values[index] !== previousScenario.values[index]}>
                  {scenario.values[index]}
                </dd>
              </div>
            ))}</dl>
            <p>{scenario.followUp}</p>
            {scenario.id === 'custom' && <blockquote className="ai-demo-original">{scenario.message}</blockquote>}
          </div>
        </div>
      </div>
    </section>
  );
}
