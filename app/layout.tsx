import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0B0B0C',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://abdulfahad.netlify.app'),
  title: 'Abdul Fahad M — Software Developer (Mobile & Full-Stack)',
  description: 'Software Developer specializing in Flutter, Firebase, and LLM integrations. Computer Science Engineering student building production-ready mobile and web applications.',
  keywords: ['Abdul Fahad M', 'Software Developer', 'Flutter Developer', 'Firebase', 'Mobile Applications', 'AI Integration', 'Coimbatore'],
  authors: [{ name: 'Abdul Fahad M', url: 'https://abdulfahad.netlify.app' }],
  openGraph: {
    title: 'Abdul Fahad M — Software Developer',
    description: 'I build mobile apps and the systems behind them — Flutter, Firebase, and increasingly, LLMs.',
    type: 'website',
    url: 'https://abdulfahad.netlify.app',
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
      <body className={`${inter.variable} font-sans bg-ink-black text-primary antialiased selection:bg-cherry selection:text-primary overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
