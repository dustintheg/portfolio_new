import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dustin Seehawer | Portfolio',
  description: 'Portfolio von Dustin Seehawer: Cover Design, Creative Direction und physische Designarbeiten.',
  metadataBase: new URL('https://dustintheg.github.io/portfolio_new/'),
  openGraph: {
    title: 'Dustin Seehawer | Portfolio',
    description: 'Cover Design, Creative Direction und physische Designarbeiten.',
    url: 'https://dustintheg.github.io/portfolio_new/',
    siteName: 'Dustin Seehawer Portfolio',
    type: 'website'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}