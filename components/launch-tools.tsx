'use client';

import { ArrowUpRight, ChartNoAxesColumn, Workflow } from 'lucide-react';
import { useId, useState } from 'react';
import { content } from '../app/content';
import { dashboardDemo, stackOptions, suggestStack, type StackTool } from '../app/launch-tools';

export function DashboardDemo() {
  const group = useId();
  const [period, setPeriod] = useState(0);
  const total = dashboardDemo.traffic.reduce((sum, source) => sum + source.counts[period], 0);

  return (
    <section className="shell section launch-tools-section" id="dashboard-demo" aria-labelledby="dashboard-demo-title">
      <div className="ai-demo-panel dashboard-panel">
        <h2 id="dashboard-demo-title">{dashboardDemo.title}</h2>
        <p className="ai-demo-lead">{dashboardDemo.intro}</p>
        <fieldset className="ai-demo-options">
          <legend className="sr-only">{dashboardDemo.period}</legend>
          {dashboardDemo.periods.map((option, index) => (
            <label key={option.label}>
              <input className="sr-only" type="radio" name={group} checked={period === index} onChange={() => setPeriod(index)} />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
        <div className="dashboard-report" aria-live="polite">
          <dl className="dashboard-kpis">
            <div><dt>Всего заявок</dt><dd>{total}</dd></div>
            <div><dt>Дошли до менеджера</dt><dd>{dashboardDemo.periods[period].delivered}</dd></div>
          </dl>
          <div className="dashboard-sources">
            <h3><ChartNoAxesColumn size={18} aria-hidden="true" />Заявки по источникам</h3>
            <dl>{dashboardDemo.traffic.map(source => (
              <div key={source.label}>
                <dt>{source.label}</dt><dd>{source.counts[period]}</dd>
                <span className="dashboard-bar" aria-hidden="true"><i style={{ width: `${source.counts[period] / total * 100}%` }} /></span>
              </div>
            ))}</dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StackBuilder() {
  const [selected, setSelected] = useState<StackTool[]>([]);

  return (
    <section className="shell section launch-tools-section" id="stack-builder" aria-labelledby="stack-builder-title">
      <div className="stack-builder">
        <div>
          <h2 id="stack-builder-title">Соберите свою связку</h2>
          <p className="section-lead">Отметьте, что у вас уже есть. Подскажем, с чего можно начать.</p>
          <fieldset className="stack-options">
            <legend className="sr-only">Что уже есть у бизнеса</legend>
            {stackOptions.map(option => (
              <label key={option.id}>
                <input type="checkbox" checked={selected.includes(option.id)} onChange={event => {
                  const checked = event.currentTarget.checked;
                  setSelected(current => checked ? [...current, option.id] : current.filter(tool => tool !== option.id));
                }} />
                {option.label}
              </label>
            ))}
          </fieldset>
        </div>
        <div className="stack-result">
          <Workflow size={22} aria-hidden="true" />
          <h3>С чего начать</h3>
          <p aria-live="polite">{suggestStack(selected)}</p>
          <a className="action" href={content.final.manager.url} target="_blank" rel="noopener noreferrer">
            Обсудить с менеджером <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
