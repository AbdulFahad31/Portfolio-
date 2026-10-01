import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#131317',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  title: 'Abdul Fahad M — Software Developer (Mobile & Full-Stack)',
  description: 'Software Developer specializing in Flutter, Firebase, and LLM integrations. Computer Science Engineering student building production-ready mobile and web applications.',
  keywords: ['Abdul Fahad M', 'Software Developer', 'Flutter Developer', 'Firebase', 'Mobile Applications', 'AI Integration', 'Coimbatore'],
  authors: [{ name: 'Abdul Fahad M', url: 'https://github.com/AbdulFahad31' }],
  openGraph: {
    title: 'Abdul Fahad M — Software Developer',
    description: 'I build mobile apps and the systems behind them — Flutter, Firebase, and increasingly, LLMs.',
    type: 'website',
    url: 'https://github.com/AbdulFahad31',
    siteName: 'Abdul Fahad M Portfolio',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} font-sans bg-surface text-ink-900 antialiased selection:bg-accent selection:text-surface grain-overlay`}>
        {children}
      </body>
    </html>
  );
}
