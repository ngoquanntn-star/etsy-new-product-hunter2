import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Etsy Hunter Pro',
  description: 'POD research dashboard for Etsy ideas'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="vi"><body>{children}</body></html>;
}
