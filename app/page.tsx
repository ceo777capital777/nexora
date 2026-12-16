import { LaunchReview } from '../components/launch-review';
import { DashboardDemo, StackBuilder } from '../components/launch-tools';
import { AutomationArchitecture } from '../components/automation-architecture';
import { AiDemo } from '../components/ai-demo';
import { ProcessSteps } from '../components/process-steps';
import { CustomerConfirmation, FirstLaunch } from '../components/launch-sections';
import { assetPath } from './assets';
import { ArrowDown, ArrowUpRight, Bot, CodeXml, Megaphone, Workflow } from 'lucide-react';
import { content } from './content';
import { CaseStudies } from '../components/case-studies';
import { Funnel } from '../components/funnel';
import { HeroVisual } from '../components/panels';

const serviceIcons = [CodeXml, Bot, Workflow, Megaphone];

function Action({ className = '' }: { className?: string }) {
  return <a className={`action ${className}`} href={content.bot} target="_blank" rel="noopener noreferrer">{content.action}<ArrowUpRight size={19} aria-hidden="true" /></a>;
}

export default function Home() {
  return <>
    <header className="header"><div className="shell header-inner">
      <a href="#top" className="brand" aria-label="NEXORA, в начало"><img src={assetPath('/nexora.webp')} width="147" height="29" alt="NEXORA" /></a>
      <nav aria-label="Основная навигация">{content.nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <Action className="header-action" />
    </div></header>
    <main id="top">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="blue-dot" />{content.hero.label}</div>
          <h1 id="hero-title">{content.hero.title[0]}<br className="desktop-break" /> {content.hero.title[1]}<br className="desktop-break" /> <span>{content.hero.title[2]}</span></h1>
          <p>{content.hero.description}</p>
          <div className="hero-actions"><Action /><a className="jump" href="#funnel"><ArrowDown size={17} aria-hidden="true" />{content.hero.demo}</a></div>
        </div>
        <HeroVisual />
      </section>
      <Funnel />
      <CustomerConfirmation />
      <AiDemo />
      <AutomationArchitecture />
      <section className="services shell section" id="services">
        <div className="eyebrow"><span className="blue-dot" />{content.nav[0].label}</div>
        <h2>{content.services.title}</h2><p className="section-lead">{content.services.description}</p>
        <div className="services-grid">{content.services.items.map((service, index) => {
          const Icon = serviceIcons[index];
          return <article className="service" key={service.title}><div className="service-icon"><Icon size={25} aria-hidden="true" /></div><h3>{service.title}</h3><p>{service.description}</p></article>;
        })}</div>
      </section>
      <FirstLaunch />
      <StackBuilder />
      <section className="process section" id="process"><div className="shell process-inner">
        <h2>{content.process.title}</h2>
        <ProcessSteps />
      </div></section>
      <LaunchReview />
      <DashboardDemo />
      <CaseStudies />
      {content.future.title && content.future.description && <section className="section shell"><h2>{content.future.title}</h2><p>{content.future.description}</p></section>}
      <section className="shell final-wrap"><div className="final-card"><div><h2>{content.final.title}</h2><p>{content.final.description}</p>
        <div className="final-actions">
          <Action />
          <a className="manager-link" href={content.final.manager.url} target="_blank" rel="noopener noreferrer">
            {content.final.manager.label}<ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div></div><div className="final-art" aria-hidden="true"><div /><div /><div /><ArrowUpRight /></div></div></section>
    </main>
    <footer className="shell footer"><a href="#top" className="brand" aria-label="NEXORA, в начало"><img src={assetPath('/nexora.webp')} width="115" height="23" alt="NEXORA" /></a><a href="https://nexora-sales-artem-718.stripyhero6.chatgpt.site" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold" title="Вход для команды NEXORA">CRM</a><a href={content.bot} target="_blank" rel="noopener noreferrer">Telegram <ArrowUpRight size={15} aria-hidden="true" /></a></footer>
  </>;
}
