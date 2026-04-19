import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TOEFL5000 - Master 5000 TOEFL Words',
  description: 'The ultimate iOS app to master 5000 essential TOEFL vocabulary words. Learn, practice, and ace your TOEFL exam.',
  keywords: 'TOEFL, vocabulary, English, learning, app, iOS, TOEFL5000',
  openGraph: {
    title: 'TOEFL5000 - Master 5000 TOEFL Words',
    description: 'The ultimate iOS app to master 5000 essential TOEFL vocabulary words.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
