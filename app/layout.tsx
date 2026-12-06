import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import './globals.css';

export const metadata: Metadata = {
  title: 'NEXORA — Digital-агентство',
  description: 'Разрабатываем сайты и Telegram-ботов, подключаем рекламу и CRM.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
