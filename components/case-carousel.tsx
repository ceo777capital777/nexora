'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export function CaseCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  function updateEdges() {
    const element = track.current;
    if (!element) return;
    const start = element.scrollLeft <= 2;
    const end = element.scrollWidth - element.clientWidth - element.scrollLeft <= 2;
    setEdges(previous => previous.start === start && previous.end === end ? previous : { start, end });
  }

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function move(direction: number) {
    const element = track.current;
    if (!element || (direction < 0 ? edges.start : edges.end)) return;
    const [first, second] = element.children;
    if (!first || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    if (!Number.isFinite(step)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollBy({ left: Math.round(step * direction), behavior: reduced ? 'instant' : 'smooth' });
  }

  return <>
    <div className="case-carousel-controls" aria-label="Листать кейсы" role="group">
      <button type="button" aria-controls="case-carousel-track" aria-label="Предыдущий кейс" aria-disabled={edges.start} onClick={() => move(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
      <button type="button" aria-controls="case-carousel-track" aria-label="Следующий кейс" aria-disabled={edges.end} onClick={() => move(1)}><ArrowRight size={20} aria-hidden="true" /></button>
    </div>
    <div className="case-grid case-carousel-track" id="case-carousel-track" role="region" aria-label="Галерея кейсов" ref={track} onScroll={updateEdges}>
      {children}
    </div>
  </>;
}
