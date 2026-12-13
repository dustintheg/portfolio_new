import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600']
});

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
      <body className={inter.className}>{children}</body>
    </html>
  );
}