'use client';

import { X, ZoomIn } from 'lucide-react';
import { useId, useRef, useState } from 'react';

export function CaseScreenshot({ src, alt, title }: { src: string; alt: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [zoomed, setZoomed] = useState(false);

  return <>
    <button className="case-preview" type="button" aria-label={`Увеличить скриншот ${title}`} onClick={() => dialog.current?.showModal()}>
      <img className="case-image" src={src} alt={alt} width={1200} height={750} loading="lazy" decoding="async" />
      <span className="case-preview-icon" aria-hidden="true"><ZoomIn size={19} /></span>
    </button>
    <dialog
      className="case-dialog"
      ref={dialog}
      aria-labelledby={titleId}
      onClose={() => setZoomed(false)}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="case-dialog-content">
        <div className="case-dialog-bar">
          <h4 id={titleId}>{title}</h4>
          <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}>Масштаб 2×</button>
          <button type="button" aria-label="Закрыть скриншот" autoFocus onClick={() => dialog.current?.close()}><X size={21} /></button>
        </div>
        <div className="case-dialog-image" data-zoomed={zoomed} tabIndex={0} role="region" aria-label="Скриншот сайта">
          <img src={src} alt={alt} width={1200} height={750} loading="lazy" decoding="async" />
        </div>
      </div>
    </dialog>
  </>;
}
