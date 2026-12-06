'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { content } from '../app/content';
import { StaticPanels } from './panels';

const Scene = dynamic(() => import('./scene'), { ssr: false });

function supportsWebGL() {
  try {
    const context = document.createElement('canvas').getContext('webgl2');
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

export function Funnel() {
  const [interactive, setInteractive] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 1000px) and (hover: hover) and (pointer: fine)');
    let webgl: boolean | undefined;
    function update() {
      if (motion.matches || !desktop.matches) {
        setInteractive(false);
        setReady(false);
        return;
      }
      webgl ??= supportsWebGL();
      setInteractive(webgl);
    }
    update();
    motion.addEventListener('change', update);
    desktop.addEventListener('change', update);
    return () => {
      motion.removeEventListener('change', update);
      desktop.removeEventListener('change', update);
    };
  }, []);

  const enabled = interactive && !failed && ready;
  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    function update() {
      frame = 0;
      const element = track.current;
      if (!element) return;
      const sticky = element.firstElementChild as HTMLElement;
      const distance = element.offsetHeight - sticky.offsetHeight;
      const travelled = parseFloat(getComputedStyle(sticky).top) - element.getBoundingClientRect().top;
      setProgress(Math.max(0, Math.min(3, travelled / Math.max(distance, 1) * 3)));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [enabled]);

  const active = Math.round(progress);
  const stage = content.stages[active];

  return <section id="funnel" className="funnel" aria-labelledby="funnel-title">
    <div className="shell funnel-intro">
      <div><div className="eyebrow"><span className="blue-dot" />{content.demo.label}</div><h2 id="funnel-title">{content.demo.title}</h2></div>
      <div className="funnel-route">{[content.demo.ad, ...content.stages.map(item => item.title)].map((item, index) => <span key={item}>{index > 0 && <ArrowRight size={13} />}{item}</span>)}</div>
    </div>
    <div className={enabled ? 'shell scene-track enabled' : 'shell scene-track pending'} ref={track}>
      {interactive && !failed && <div className="scene-sticky">
        <div className="stage-copy">
          <div className="stage-count"><span>0{active + 1}</span> / 04</div>
          <h3>{stage.title}</h3><p>{stage.description}</p>
          <div className="stage-steps" aria-hidden="true">{content.stages.map((item, index) => <i className={active === index ? 'current' : ''} key={item.title} />)}</div>
          <div className="scroll-hint"><ArrowDown size={17} /> {content.demo.scroll}</div>
        </div>
        <Scene progress={progress} onReady={onReady} onFailure={onFailure} />
      </div>}
    </div>
    {!enabled && <ol className="shell static-stages">{content.stages.map((item, index) => <li key={item.title}>
      <div className="static-copy"><span>0{index + 1} / 04</span><h3>{item.title}</h3><p>{item.description}</p></div>
      <div className="static-visual"><StaticPanels index={index} /></div>
    </li>)}</ol>}
  </section>;
}
