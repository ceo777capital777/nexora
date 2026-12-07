import { Bell, CalendarDays, ShoppingBag } from 'lucide-react';
import { content } from '../app/content';
import { ConfirmationIcon } from './confirmation-icon';

const launchIcons = [
  { Icon: Bell, effect: 'notification' },
  { Icon: ShoppingBag, effect: 'product' },
  { Icon: CalendarDays, effect: 'time-slot' },
];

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
            <ConfirmationIcon />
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
            const { Icon, effect } = launchIcons[index];
            return (
              <article className="service first-launch-card" key={item.title}>
                <div className="service-icon launch-icon" data-effect={effect} aria-hidden="true"><Icon size={25} /></div>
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
