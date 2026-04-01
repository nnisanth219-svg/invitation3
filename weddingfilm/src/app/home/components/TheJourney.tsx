'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';


const travelSections = [
{
  sceneNumber: '01',
  title: 'Getting There',
  subtitle: 'INT. DEPARTURE — YOUR CITY',
  icon: 'PaperAirplaneIcon' as const,
  color: 'sage',
  details: [
  {
    heading: 'From North America',
    body: 'Direct flights to Florence (FLR) from New York JFK on Delta and American Airlines — roughly 8 hours. From Los Angeles, connect through Rome FCO. Florence is your gateway. Budget: $800–1,200 return. Book by May 1 for best fares.'
  },
  {
    heading: 'From the UK & Europe',
    body: 'British Airways and Ryanair fly Florence from London, Paris, Amsterdam, and Barcelona. Journey under 2.5 hours. Trains from Rome Termini to Florence Santa Maria Novella run every 30 minutes — 1 hour 35 minutes, €25.'
  },
  {
    heading: 'The Last Leg',
    body: 'From Florence, a private transfer winds through Tuscan hills to Villa di Borgo (we\'ve arranged group rates — see the travel guide PDF). The drive through cypress-lined roads is an event in itself.'
  }]

},
{
  sceneNumber: '02',
  title: 'Where to Stay',
  subtitle: 'EXT. TUSCANY — NIGHT',
  icon: 'HomeIcon' as const,
  color: 'navy',
  details: [
  {
    heading: 'Villa di Borgo — Our Venue',
    body: 'Historic 16th-century villa surrounded by vineyards. Room block reserved at €280–420/night. Ask for a valley-facing room. Reserve using code CONTI26 by May 15. This is where the magic lives.'
  },
  {
    heading: 'Casa del Vino — Intimate Alternative',
    body: 'Family-run winery estate, 8 rooms, stunning terrace. €100–160/night. A 5-minute walk from the ceremony. The owners will know you\'re with us — mention the wedding. Wine tasting included.'
  },
  {
    heading: 'Palazzo Firenze — Historic Rooms',
    body: 'Restored 17th-century palazzo in Florence\'s historic center. €140–220/night. Frescoed ceilings, terracotta floors, the smell of old books. Ideal if you\'re staying the full week.'
  }]

},
{
  sceneNumber: '03',
  title: 'Getting Around',
  subtitle: 'EXT. TUSCAN ROADS — DAY',
  icon: 'MapPinIcon' as const,
  color: 'bronze',
  details: [
  {
    heading: 'Villa di Borgo Is Walkable',
    body: 'The villa grounds are expansive but mostly walkable. The ceremony and reception are both within 10 minutes\' walk of all recommended accommodations. Wear shoes comfortable for gravel paths and terracotta terraces.'
  },
  {
    heading: 'Regional Transport',
    body: 'Trains connect Florence to Siena, Pisa, and Lucca. Buses run through the Chianti region to smaller hill towns. A day-trip to San Gimignano takes 1 hour.'
  },
  {
    heading: 'Private Drivers',
    body: 'We\'ve arranged a shared shuttle service for the weekend. Pickup/dropoff from Florence Airport on Friday and Sunday. Details in the travel guide. For private transfers, contact Marco at +39 055 123 456.'
  }]

}];


export default function TheJourney() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-on-scroll');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="the-journey"
      ref={sectionRef}
      className="relative py-28 md:py-40 bg-charcoal overflow-hidden film-grain">
      
      {/* Atmospheric blobs */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-sage/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-navy/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-screen-xl mx-auto px-6 md:px-12">

        {/* Section label */}
        <div className="reveal-on-scroll flex items-center gap-4 mb-12">
          <div className="w-12 h-px bg-bronze" />
          <span className="text-bronze text-[10px] font-bold tracking-widest-2 uppercase font-inter">
            THE PATH — LOCATION GUIDE
          </span>
        </div>

        {/* Headline */}
        <div className="reveal-on-scroll mb-16">
          <h2 className="font-playfair text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-tight tracking-tight text-pearl mb-6
            relative inline-block
            before:absolute before:inset-0 before:text-charcoal before:translate-x-1 before:translate-y-1 before:opacity-30 before:z-[-1]
            after:absolute after:inset-0 after:text-sage after:translate-x-2 after:translate-y-2 after:opacity-20 after:z-[-1]">
            <span className="relative z-10">Getting to<br />
            <span className="italic text-bronze">the Tuscan countryside.</span></span>
          </h2>
          <p className="text-pearl/60 text-base md:text-lg max-w-2xl leading-relaxed font-inter
            relative inline-block
            before:absolute before:inset-0 before:text-charcoal before:translate-x-0.5 before:translate-y-0.5 before:opacity-20 before:z-[-1]">
            <span className="relative z-10">This is not a complicated journey — but it is a remarkable one. Here is everything you need, delivered with the warmth it deserves.</span>
          </p>

          {/* Download CTA */}
          <a
            href="#"
            className="mt-8 inline-flex items-center gap-3 px-6 py-3.5 border border-bronze/40 text-bronze text-sm font-semibold uppercase tracking-widest hover:bg-bronze/10 transition-all duration-300 group">
            
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Full Travel Guide (PDF)
            <svg className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

        {/* Journey Sections */}
        <div className="space-y-16">
          {travelSections.map((section, sectionIdx) =>
          <div
            key={section.sceneNumber}
            className={`reveal-on-scroll reveal-delay-${sectionIdx + 1}`}>
            
              {/* Scene header */}
              <div className="flex items-center gap-6 mb-8">
                <span className="font-playfair font-bold text-5xl md:text-6xl text-pearl/10 leading-none select-none">
                  {section.sceneNumber}
                </span>
                <div>
                  <p className="text-bronze/70 text-[10px] font-mono tracking-widest uppercase mb-1">
                    {section.subtitle}
                  </p>
                  <h3 className="font-playfair text-2xl md:text-3xl font-bold text-pearl tracking-tight">
                    {section.title}
                  </h3>
                </div>
              </div>

              {/* Detail cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {section.details.map((detail, i) =>
              <div
                key={detail.heading}
                className="bg-white/5 border border-white/8 p-6 hover:bg-white/8 transition-colors duration-300 group"
                style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
                
                    <div className="flex items-start gap-3 mb-4">
                      <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0
                        ${section.color === 'sage' ? 'bg-sage' :
                  section.color === 'navy' ? 'bg-navy-light' : 'bg-bronze'}`} />
                  
                      <h4 className="text-pearl font-semibold text-sm leading-tight font-inter">
                        {detail.heading}
                      </h4>
                    </div>
                    <p className="text-pearl/50 text-sm leading-relaxed font-inter group-hover:text-pearl/70 transition-colors">
                      {detail.body}
                    </p>
                  </div>
              )}
              </div>
            </div>
          )}
        </div>

        {/* Coastal image strip */}
        <div className="reveal-on-scroll mt-20 relative overflow-hidden" style={{ borderRadius: '2px' }}>
          <AppImage
            src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80"
            alt="Tuscan road winding through cypress trees and rolling hills"
            width={1400}
            height={400}
            className="w-full object-cover"
            style={{ height: '280px', objectPosition: 'center 60%' }} />
          
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-transparent to-charcoal/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-playfair italic text-pearl/80 text-xl md:text-3xl text-center px-4" style={{ textShadow: '0 2px 20px rgba(44,44,44,0.6)' }}>
              &ldquo;The drive itself is worth the flight.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>);

}