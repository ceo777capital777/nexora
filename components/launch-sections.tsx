import { Bell, CalendarDays, Check, ShoppingBag } from 'lucide-react';
import { content } from '../app/content';

const launchIcons = [Bell, ShoppingBag, CalendarDays];

export function CustomerConfirmation() {
  const { confirmation, demo } = content;
  return (
    <section className="section confirmation" id="confirmation" aria-labelledby="confirmation-title">
      <div className="shell confirmation-inner">
        <div>
          <h2 id="confirmation-title">{confirmation.title}</h2>
          <p className="section-lead">{confirmation.description}</p>
        </div>
        <div className="confirmation-example">
          <div className="confirmation-label"><span className="blue-dot" />{confirmation.example}</div>
          <div className="confirmation-message">
            <div className="confirmation-icon"><Check size={21} aria-hidden="true" /></div>
            <div>
              <p className="confirmation-request">{demo.request}</p>
              <p className="confirmation-status">{confirmation.status}</p>
              <p>{confirmation.message}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FirstLaunch() {
  const { firstLaunch } = content;
  return (
    <section className="section first-launch" id="first-launch" aria-labelledby="first-launch-title">
      <div className="shell">
        <h2 id="first-launch-title">{firstLaunch.title}</h2>
        <p className="section-lead">{firstLaunch.description}</p>
        <div className="first-launch-grid">
          {firstLaunch.items.map((item, index) => {
            const Icon = launchIcons[index];
            return (
              <article className="service" key={item.title}>
                <div className="service-icon"><Icon size={25} aria-hidden="true" /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
