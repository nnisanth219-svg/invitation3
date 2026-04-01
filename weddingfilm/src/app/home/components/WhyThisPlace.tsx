'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const sensoryDetails = [
{
  icon: '☀',
  label: 'The Light',
  text: 'June light in Tuscany doesn\'t just illuminate — it paints. It filters through cypress trees and turns the rolling hills into liquid gold, warming ancient stone walls with honeyed radiance.'
},
{
  icon: '�',
  label: 'The Scent',
  text: 'Vineyards stretch across the valley like patchwork quilts. The air carries notes of olive groves, rosemary from the gardens, and the earthy richness of Chianti wine aging in cellars beneath.'
},
{
  icon: '🎵',
  label: 'The Sound',
  text: 'Church bells from Florence\'s Duomo echo across the Arno valley at sunset. Below, the gentle hum of Vespas fills cobblestone streets. The countryside is peaceful in the way only timeless landscapes can be.'
},
{
  icon: '�',
  label: 'The Feel',
  text: 'The Mediterranean breeze is warm through summer evenings, carrying the scent of sun-baked earth. The stone terraces are cool beneath your feet even in the afternoon heat.'
}];


export default function WhyThisPlace() {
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
      { threshold: 0.12 }
    );

    const elements = sectionRef?.current?.querySelectorAll('.reveal-on-scroll');
    elements?.forEach((el) => observer?.observe(el));

    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="why-this-place"
      ref={sectionRef}
      className="relative py-28 md:py-40 overflow-hidden vintage-texture dot-pattern">
      
      {/* Background texture blob */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sage/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-navy/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">

        {/* Section Label */}
        <div className="reveal-on-scroll flex items-center gap-4 mb-12">
          <div className="w-12 h-px bg-sage" />
          <span className="text-sage text-[10px] font-bold tracking-widest-2 uppercase font-inter">
            INT. THE PLACE — TUSCANY, ITALY
          </span>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Left: Essay */}
          <div className="lg:col-span-7">
            <h2 className="reveal-on-scroll font-playfair text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-tight tracking-tight text-charcoal mb-8">
              Why we chose<br />
              <span className="italic text-sage">this place.</span>
            </h2>

            <div className="reveal-on-scroll reveal-delay-1 space-y-6 text-stone text-base md:text-lg leading-relaxed font-inter">
              <p>
                Tuscany unfolds like a Renaissance painting across rolling hills that have inspired artists for centuries. It is not a place that reveals itself quickly. You arrive through winding cypress-lined roads, and then the valley opens — and you understand immediately why Michelangelo found his muse here, why Leonardo studied light here, why generations have called this paradise home.
              </p>
              <p>
                We discovered it on a June evening three years ago. We had planned to stay two nights. We stayed a week. The quality of light here transforms time itself — it stretches afternoons into golden hours that feel eternal, moments that have no obligation to end.
              </p>
              <p>
                There is a villa at the heart of the valley where vineyards meet olive groves, called Villa di Borgo. You stand on the stone terrace and the entire Tuscan landscape spreads before you like a living tapestry. We got engaged there. We are getting married there. We wanted the people we love most to stand in that same golden light.
              </p>
            </div>

            {/* Pull Quote */}
            <div className="reveal-on-scroll reveal-delay-2 mt-10 pull-quote">
              <p className="text-charcoal text-xl md:text-2xl font-playfair italic leading-relaxed">
                &ldquo;The Tuscan hills roll toward a horizon that never ends. On a clear June morning, the earth and sky paint each other in shades of gold.&rdquo;
              </p>
              <p className="mt-3 text-stone-light text-sm font-medium tracking-wide font-inter">— Sophia, on first discovering Tuscany</p>
            </div>
          </div>

          {/* Right: Visual Stack */}
          <div className="lg:col-span-5 space-y-6">
            {/* Main image */}
            <div className="reveal-on-scroll reveal-delay-1 relative overflow-hidden" style={{ borderRadius: '2px' }}>
              <AppImage
                src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Villa di Borgo gardens in Tuscany with stone terrace overlooking rolling hills"
                width={600}
                height={440}
                className="w-full object-cover hover:scale-105 transition-transform duration-700" />
              
              {/* Film caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/80 to-transparent p-4">
                <span className="text-pearl/80 text-xs font-mono tracking-widest uppercase">Villa di Borgo, Tuscany</span>
              </div>
            </div>

            {/* Second image — offset */}
            <div className="reveal-on-scroll reveal-delay-2 relative overflow-hidden ml-8" style={{ borderRadius: '2px' }}>
              <AppImage
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="Tuscan countryside with cypress trees and rolling hills in golden sunlight"
                width={500}
                height={320}
                className="w-full object-cover hover:scale-105 transition-transform duration-700" />
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/80 to-transparent p-4">
                <span className="text-pearl/80 text-xs font-mono tracking-widest uppercase">Valley of the Cypress</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sensory Details Grid */}
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sensoryDetails?.map((detail, i) =>
          <div
            key={detail?.label}
            className={`reveal-on-scroll reveal-delay-${i + 1} journey-card p-6`}>
            
              <div className="text-2xl mb-4">{detail?.icon}</div>
              <h3 className="font-playfair font-semibold text-charcoal text-lg mb-3 tracking-tight">
                {detail?.label}
              </h3>
              <p className="text-stone text-sm leading-relaxed font-inter">
                {detail?.text}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>);

}