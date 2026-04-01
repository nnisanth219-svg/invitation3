import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/tailwind.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'WeddingFilm — An Amalfi Coast Wedding',
  description: 'Join us on the Amalfi Coast for a destination wedding. Book your journey, download the travel guide, and prepare for the most beautiful weekend of the year.',
  icons: {
    icon: [
      { url: '/assets/images/app_logo.png', type: 'image/x-icon' }
    ],
  },
  openGraph: {
    title: 'WeddingFilm — Amalfi Coast',
    description: 'A destination wedding on the cliffs of the Amalfi Coast. You are invited.',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}
</body>
    </html>
  );
}