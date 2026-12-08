import { ChevronDown } from 'lucide-react';
import { assetPath } from '../app/assets';
import { CaseScreenshot } from './case-screenshot';

export function FlowersOrder() {
  return (
    <details className="flowers-order">
      <summary>Посмотреть, как оформляется заказ <ChevronDown size={18} aria-hidden="true" /></summary>
      <ol>
        <li>
          <h4>1. Каталог</h4>
          <CaseScreenshot src={assetPath('/cases/flowers-catalog.webp')} alt="Каталог Flowers City с букетами, ценами и вариантами количества" title="Flowers City — каталог" />
        </li>
        <li>
          <h4>2. Корзина</h4>
          <CaseScreenshot src={assetPath('/cases/flowers-cart.webp')} alt="Корзина с 25 голландскими розами, итогом 30 000 тенге и кнопкой оформления в WhatsApp" title="Flowers City — корзина" />
        </li>
        <li>
          <h4>3. Сообщение для WhatsApp</h4>
          <blockquote className="flowers-message">{'Здравствуйте! Хочу оформить заказ на сайте:\n\n1. Розы Голландия — 25 цветков × 1 = 30 000 ₸ (HOL-025)\n\nИтого: 30 000 ₸'}</blockquote>
          <p>Фрагмент готового сообщения. Покупатель отправляет его флористу для подтверждения заказа.</p>
        </li>
      </ol>
    </details>
  );
}
