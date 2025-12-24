import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PodcastAI Pro - Transform Your Content Into Compelling Podcasts',
  description:
    'Create professional, AI-powered podcasts from your business documents, websites, and custom content. Perfect for marketing, sales enablement, and internal communications.',
  keywords: [
    'AI podcast',
    'podcast generator',
    'text to speech',
    'business podcast',
    'content marketing',
    'audio content',
  ],
  authors: [{ name: 'PodcastAI Pro' }],
  openGraph: {
    title: 'PodcastAI Pro - AI-Powered Podcast Generation',
    description:
      'Transform your business content into compelling podcasts in minutes.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PodcastAI Pro',
    description:
      'Transform your business content into compelling podcasts in minutes.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
