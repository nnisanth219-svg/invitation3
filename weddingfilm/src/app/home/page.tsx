import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import WhyThisPlace from './components/WhyThisPlace';
import FilmStripDivider from './components/FilmStripDivider';
import TheJourney from './components/TheJourney';
import TheWeekend from './components/TheWeekend';
import RSVPSection from './components/RSVPSection';

export const metadata: Metadata = {
  title: 'Eterna — Sophia & Lucas · Tuscany, June 2026',
  description: 'A destination wedding in the heart of Tuscany. Join Sophia Romano and Lucas Conti at Villa di Borgo, Florence, Italy — June 14–15, 2026.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Eterna — Tuscan Wedding',
    description: 'Sophia & Lucas · Florence, Italy · June 2026. You are invited.',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            "name": "Sophia Romano & Lucas Conti Wedding",
            "startDate": "2026-06-14T17:00:00+02:00",
            "endDate": "2026-06-15T23:59:00+02:00",
            "location": {
              "@type": "Place",
              "name": "Villa di Borgo, Florence",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Florence",
                "addressCountry": "IT"
              }
            },
            "description": "A destination wedding in the heart of Tuscany at Villa di Borgo.",
            "organizer": {
              "@type": "Organization",
              "name": "Eterna"
            }
          }),
        }}
      />

      <Header />

      <main>
        {/* Section 1: The Opening Scene */}
        <HeroSection />

        {/* Section 2: Why This Place */}
        <WhyThisPlace />

        {/* Decorative Divider */}
        <FilmStripDivider dark />

        {/* Section 3: The Path */}
        <TheJourney />

        {/* Decorative Divider */}
        <FilmStripDivider label="JUNE 2026" />

        {/* Section 4: The Celebration */}
        <TheWeekend />

        {/* Section 5: Join Us */}
        <RSVPSection />
      </main>

      <Footer />
    </>
  );
}