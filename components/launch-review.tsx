import { ChevronDown, ClipboardCheck } from 'lucide-react';
import { launchChecks } from '../app/launch-tools';

export function LaunchReview() {
  return (
    <section className="shell section launch-review" id="launch-review" aria-labelledby="launch-review-title">
      <h2 id="launch-review-title">{launchChecks.title}</h2>
      <p className="section-lead">{launchChecks.intro}</p>
      <div className="launch-review-list">
        {launchChecks.items.map(item => (
          <details key={item.title}>
            <summary><ClipboardCheck size={19} aria-hidden="true" />{item.title}<ChevronDown size={17} aria-hidden="true" /></summary>
            <p>{item.detail}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
