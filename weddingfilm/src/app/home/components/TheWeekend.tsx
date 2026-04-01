'use client';

import React, { useEffect, useRef } from 'react';

const scenes = [
  {
    sceneCode: 'SC. 01',
    day: 'Friday, June 13',
    subtitle: 'EXT. VILLA DI BORGO — LATE AFTERNOON',
    title: 'Arrivals & the First Aperitivo',
    time: '18:00 — 20:00',
    location: 'Villa di Borgo Terrace',
    description: 'The welcome begins informally. Arrive at the villa terrace as the afternoon light turns golden. Aperol spritz, local cheeses, the sound of cicadas in the olive groves. No agenda. Just the beginning of the weekend.',
    dress: 'Smart casual. The terrace has a gentle breeze.',
    accent: 'sage',
    tag: 'Welcome Evening',
  },
  {
    sceneCode: 'SC. 02',
    day: 'Friday, June 13',
    subtitle: 'INT. OSTERIA DEL VINO — NIGHT',
    title: 'The Rehearsal Dinner',
    time: '20:30 — 23:30',
    location: 'Osteria del Vino, Via del Vino',
    description: 'A family-run osteria that has been serving the valley since 1929. Long tables, Chianti, pasta made this morning. This is the dinner where the toasts are honest and the stories get long. Nonna Sofia, who has run the kitchen for 40 years, will cook for us specifically.',
    dress: 'Dinner smart. No black tie required.',
    accent: 'navy',
    tag: 'Rehearsal Dinner',
  },
  {
    sceneCode: 'SC. 03',
    day: 'Saturday, June 14',
    subtitle: 'EXT. VILLA DI BORGO — CYPRESS TERRACE',
    title: 'The Ceremony',
    time: '17:00 — 17:45',
    location: 'Cypress Terrace, Villa di Borgo',
    description: 'The ceremony takes place at the heart of the estate. The Cypress Terrace looks out over 180° of rolling hills. Chairs face west. The sun will be behind the couple. The light will be the colour of golden hour. This is the moment we have been building toward.',
    dress: 'Formal. The terrace is gravel — consider your shoes.',
    accent: 'bronze',
    tag: 'The Ceremony',
    featured: true,
  },
  {
    sceneCode: 'SC. 04',
    day: 'Saturday, June 14',
    subtitle: 'EXT. VILLA GARDENS — DUSK',
    title: 'Cocktail Hour in the Gardens',
    time: '18:00 — 19:30',
    location: 'Villa di Borgo Gardens',
    description: 'The villa\'s gardens are among the most beautiful in Tuscany — planted over centuries, layered with roses, lavender, and stone statuary. Champagne and bruschetta as the light fades. A string quartet plays somewhere in the hedgerows.',
    dress: 'As you are.',
    accent: 'sage',
    tag: 'Cocktail Hour',
  },
  {
    sceneCode: 'SC. 05',
    day: 'Saturday, June 14',
    subtitle: 'INT. VILLA DI BORGO — NIGHT',
    title: 'The Wedding Reception',
    time: '20:00 — 01:00',
    location: 'Villa di Borgo',
    description: 'Dinner under the stars in the villa\'s restored courtyard. Seven courses, paired wines from Tuscany and Umbria. A band that plays until the last person sits down. Dancing on a terrace that has been celebrating since the 16th century.',
    dress: 'Black tie optional. Dress for the best night of the year.',
    accent: 'navy',
    tag: 'Reception',
  },
  {
    sceneCode: 'SC. 06',
    day: 'Sunday, June 15',
    subtitle: 'EXT. VILLA GARDENS — MORNING',
    title: 'The Morning After',
    time: '10:00 — 13:00',
    location: 'Villa di Borgo Gardens',
    description: 'A relaxed farewell breakfast in the villa gardens — the gardens that inspired Renaissance artists. Coffee, pastries, the valley views. No schedule. Stay as long as you like. This is the morning that makes you wish you\'d booked another week.',
    dress: 'Come as you are.',
    accent: 'bronze',
    tag: 'Farewell Breakfast',
  },
];

const accentColors: Record<string, { border: string; badge: string; dot: string; text: string }> = {
  sage: {
    border: 'border-sage/30',
    badge: 'bg-sage/10 text-sage border-sage/30',
    dot: 'bg-sage',
    text: 'text-sage',
  },
  navy: {
    border: 'border-navy/30',
    badge: 'bg-navy/10 text-navy border-navy/30',
    dot: 'bg-navy',
    text: 'text-navy',
  },
  bronze: {
    border: 'border-bronze/40',
    badge: 'bg-bronze/10 text-bronze border-bronze/30',
    dot: 'bg-bronze',
    text: 'text-bronze',
  },
};

export default function TheWeekend() {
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
      id="the-weekend"
      ref={sectionRef}
      className="relative py-28 md:py-40 bg-limestone vintage-texture overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-terracotta/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-screen-xl mx-auto px-6 md:px-12">

        {/* Section label */}
        <div className="reveal-on-scroll flex items-center gap-4 mb-12">
          <div className="w-12 h-px bg-terracotta" />
          <span className="text-terracotta text-[10px] font-bold tracking-widest-2 uppercase font-sans">
            THE WEEKEND — SCENE BY SCENE
          </span>
        </div>

        {/* Headline */}
        <div className="reveal-on-scroll mb-16">
          <h2 className="font-fraunces text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-tight tracking-tight text-espresso mb-6">
            The weekend,<br />
            <span className="italic text-terracotta">scene by scene.</span>
          </h2>
          <p className="text-warmgray text-base md:text-lg max-w-2xl leading-relaxed font-sans">
            Two days. Six scenes. A coast that has been staging events like this for a thousand years.
          </p>
        </div>

        {/* Scenes */}
        <div className="space-y-6">
          {scenes.map((scene, i) => {
            const colors = accentColors[scene.accent];
            return (
              <div
                key={scene.sceneCode}
                className={`reveal-on-scroll reveal-delay-${(i % 4) + 1} scene-card p-6 md:p-8
                  ${scene.featured ? 'border-2 border-bronze/40' : 'border border-white/5'}
                  ${scene.featured ? 'bg-charcoal-mid' : ''}`}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-10">

                  {/* Scene number + code */}
                  <div className="flex-shrink-0 flex md:flex-col items-center md:items-start gap-4 md:gap-2 md:w-24">
                    <span className="font-playfair font-bold text-4xl md:text-5xl text-pearl/10 leading-none select-none">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-pearl/30 text-[9px] font-mono tracking-widest uppercase hidden md:block">
                      {scene.sceneCode}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className={`px-2.5 py-1 border text-[10px] font-bold uppercase tracking-widest font-mono ${colors.badge}`}>
                        {scene.tag}
                      </span>
                      {scene.featured && (
                        <span className="px-2.5 py-1 bg-bronze text-pearl text-[10px] font-bold uppercase tracking-widest font-mono">
                          ★ The Ceremony
                        </span>
                      )}
                    </div>

                    <p className="text-pearl/40 text-[10px] font-mono tracking-widest uppercase mb-2">
                      {scene.subtitle}
                    </p>

                    <h3 className="font-playfair text-xl md:text-2xl font-bold text-pearl tracking-tight mb-1">
                      {scene.title}
                    </h3>

                    <p className="text-pearl/50 text-sm font-medium tracking-wide mb-4 font-inter">
                      {scene.day} · {scene.time}
                    </p>

                    <div className="flex items-start gap-2 mb-4">
                      <svg className="w-3.5 h-3.5 text-bronze mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-bronze text-xs font-semibold tracking-wide font-inter">{scene.location}</span>
                    </div>

                    <p className="text-pearl/70 text-sm md:text-base leading-relaxed font-inter mb-4">
                      {scene.description}
                    </p>

                    <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                      <span className="text-pearl/30 text-[10px] font-bold uppercase tracking-widest font-inter">Dress:</span>
                      <span className="text-pearl/50 text-[11px] font-inter italic">{scene.dress}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}