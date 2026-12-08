import { assetPath } from '../app/assets';
import { ArrowDownRight, ArrowUpRight, Bell, Globe2, Megaphone, MousePointer2, Send, UserRound } from 'lucide-react';
import { content } from '../app/content';

const d = content.demo;

function Signal() {
  return <i className="signal" aria-hidden="true" />;
}

export function AdPanel() {
  return <div className="ad-panel panel">
    <div className="ad-icon"><Megaphone size={18} /></div><div><small>{d.adLabel}</small><strong>{d.source}</strong></div><Signal />
  </div>;
}

export function SitePanel() {
  return <div className="site-panel panel">
    <div className="window-bar"><span className="window-dots"><i /><i /><i /></span><span><Globe2 size={11} /> {d.domain}</span><ArrowUpRight size={13} /></div>
    <div className="site-body">
      <img src={assetPath('/kitchen.jpg')} alt="Интерьер кухни мебельной студии" width="1080" height="720" />
      <div className="site-content"><strong className="studio">{d.studio}<i /></strong><div><b>{d.offer}</b><small>{d.tagline}</small><span className="demo-button">{d.calculate}<ArrowUpRight size={11} /></span></div></div>
    </div>
  </div>;
}

export function ChatPanel() {
  return <div className="chat-panel panel">
    <div className="chat-heading"><div className="telegram-icon"><Send size={16} /></div><div><strong>{d.bot}</strong><small>{d.telegram}</small></div><Signal /></div>
    <div className="chat-body"><span>{d.question}</span><span className="reply">{d.answer}</span><span>{d.channelQuestion}</span><span className="reply">{d.channel}</span><span className="reply contact">{d.contact}</span></div>
  </div>;
}

export function CrmPanel() {
  return <div className="crm-panel panel">
    <div className="crm-heading"><div className="crm-icon"><UserRound size={17} /></div><div><small>{d.crm}</small><strong>{d.lead}</strong></div><Signal /></div>
    <dl><div><dt>{d.requestLabel}</dt><dd>{d.request}</dd></div><div><dt>{d.contactLabel}</dt><dd>{d.contact}</dd></div><div><dt>{d.sourceLabel}</dt><dd>{d.source}</dd></div><div><dt>{d.statusLabel}</dt><dd><span className="status">{d.status}</span></dd></div></dl>
  </div>;
}

export function Notice() {
  return <div className="notice panel"><div className="ad-icon"><Bell size={17} /></div><div><small>{d.notification}</small><strong>{d.lead} · {d.request}</strong></div></div>;
}

export function Report() {
  const route = [d.source, ...content.stages.slice(0, 3).map(stage => stage.title)];
  return <div className="report panel">
    <div className="report-header"><strong>{d.report}</strong><Signal /></div>
    <div className="report-count"><strong>1</strong><div><b>{d.leadUnit}</b><small>{d.request} · {d.source}</small></div></div>
    <div className="report-route">{route.map(step => <span key={step}>{step}</span>)}</div>
  </div>;
}

export function HeroVisual() {
  return <div className="hero-visual" aria-hidden="true">
    <div className="visual-top"><span><i /> {d.label}</span><span>{d.stageLabel}</span></div>
    <div className="hero-orbits"><i /><i /><i /></div>
    <div className="hero-site"><SitePanel /></div>
    <div className="hero-ad"><AdPanel /></div>
    <div className="hero-crm"><CrmPanel /></div>
    <div className="hero-cursor"><MousePointer2 size={20} fill="currentColor" /></div>
    <svg className="hero-route" viewBox="0 0 640 520" preserveAspectRatio="none" fill="none"><path d="M110 156V225Q110 249 140 249H202M344 328H410Q439 328 439 358V390" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 5" /><path className="hero-route-signal" d="M110 156V225Q110 249 140 249H202C272 249 267 328 344 328H410Q439 328 439 358V390" pathLength="100" /><circle cx="110" cy="155" r="4" fill="currentColor" /><circle cx="439" cy="390" r="4" fill="currentColor" /></svg>
    <div className="visual-bottom">
      {[d.ad, content.stages[0].title, d.telegram, d.crm].map((step, index) => (
        <span key={step}>{index > 0 && <ArrowDownRight size={12} />}{step}</span>
      ))}
    </div>
  </div>;
}

export function StaticPanels({ index }: { index: number }) {
  if (index === 0) return <div className="static-site"><AdPanel /><SitePanel /></div>;
  if (index === 1) return <ChatPanel />;
  if (index === 2) return <div className="static-crm"><CrmPanel /><Notice /></div>;
  return <Report />;
}
