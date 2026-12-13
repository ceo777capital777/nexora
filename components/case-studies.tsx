import { CaseCarousel } from './case-carousel';
import { FlowersOrder } from './flowers-order';
import { CaseScreenshot } from './case-screenshot';
import { assetPath } from '../app/assets';
import { ArrowUpRight, Smartphone } from 'lucide-react';
import { portfolio } from '../app/cases';

export function CaseStudies() {
  return (
    <section className="case-studies section" id="cases" aria-labelledby="case-studies-title">
      <div className="shell">
        <h2 id="case-studies-title">{portfolio.title}</h2>
        <p className="section-lead">{portfolio.description}</p>
        <CaseCarousel>
          {portfolio.items.map((item) => (
            <article className="case-card" key={item.id}>
              {item.imageAlt ? (
                <CaseScreenshot src={assetPath(`/cases/${item.id}.webp`)} alt={item.imageAlt} title={item.title} />
              ) : (
                <div className="family-case-cover" aria-hidden="true">
                  <Smartphone size={32} />
                  <span>{item.title}</span>
                </div>
              )}
              <div className="case-copy">
                <div className="case-header">
                  <div>
                    <p className="case-category">{item.category}</p>
                    <h3>{item.title}</h3>
                  </div>
                  <a className="case-link" href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${item.linkLabel ?? portfolio.linkLabel} ${item.title}`}>
                    {item.linkLabel ?? portfolio.linkLabel}<ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
                <dl>
                  <div><dt>{portfolio.workLabel}</dt><dd>{item.work}</dd></div>
                  <div><dt>{portfolio.journeyLabel}</dt><dd>{item.journey}</dd></div>
                </dl>
                {item.id === 'flowers' && <FlowersOrder />}
              </div>
            </article>
          ))}
        </CaseCarousel>
      </div>
    </section>
  );
}
