'use client';

import React, { useEffect, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-end overflow-hidden film-grain"
      aria-label="The Opening Scene">
      
      {/* Ken Burns Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Animated live background layer */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=60')] bg-cover bg-center opacity-25 animate-pulse" />
          <div className="absolute inset-0 bg-gradient-to-br from-sage/20 via-transparent to-bronze/20 animate-pulse" style={{ animationDuration: '8s', animationDelay: '2s' }} />
        </div>
        
        <div className="ken-burns w-full h-full relative z-10">
          <AppImage
            src="https://images.unsplash.com/photo-1552832230-c0197dd211b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Tuscan countryside rolling hills with cypress trees and golden sunlight"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw" />
          
        </div>
      </div>

      {/* Multi-layer atmospheric overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-charcoal/60 via-charcoal/20 to-charcoal/75" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-charcoal/30 via-transparent to-charcoal/20" />

      {/* Film Reel Edge — Top */}
      <div className="absolute top-0 left-0 right-0 z-20 h-5 film-reel-edge-light opacity-60" />

      {/* Animated SVG Grid Lines — Subtle */}
      <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none opacity-10" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(212,165,116,0)" />
            <stop offset="50%" stopColor="rgba(212,165,116,0.8)" />
            <stop offset="100%" stopColor="rgba(212,165,116,0)" />
          </linearGradient>
        </defs>
        <line x1="-200" y1="33%" x2="0" y2="33%" stroke="url(#lineGrad)" strokeWidth="1">
          <animate attributeName="x1" values="-200;110%" dur="14s" repeatCount="indefinite" />
          <animate attributeName="x2" values="0;120%" dur="14s" repeatCount="indefinite" />
        </line>
        <line x1="110%" y1="66%" x2="120%" y2="66%" stroke="url(#lineGrad)" strokeWidth="1">
          <animate attributeName="x1" values="110%;-200" dur="18s" repeatCount="indefinite" />
          <animate attributeName="x2" values="120%;0" dur="18s" repeatCount="indefinite" />
        </line>
      </svg>

      {/* Location Stamp — floating top right */}
      <div
        className={`absolute top-28 right-8 md:right-16 z-30 float-slow transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        
        <div className="location-stamp w-24 h-24 md:w-28 md:h-28 flex-col text-center" style={{ border: '1.5px solid rgba(212,165,116,0.7)' }}>
          <div className="flex flex-col items-center justify-center w-full h-full px-3">
            <span className="text-bronze text-[9px] font-semibold tracking-widest uppercase font-playfair block">Tuscany</span>
            <div className="w-8 h-px bg-bronze/50 my-1" />
            <span className="text-pearl/90 text-[8px] font-medium tracking-widest uppercase block">Italy</span>
            <span className="text-bronze/80 text-[8px] font-medium tracking-widest uppercase block mt-0.5">2026</span>
          </div>
        </div>
      </div>

      {/* Main Hero Content — Film Title Card Style */}
      <div className="relative z-30 w-full max-w-screen-xl mx-auto px-6 md:px-12 pb-20 md:pb-28">

        {/* Establishing Shot Label */}
        <div
          className={`subtitle-card mb-6 inline-flex items-center gap-3 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ animationDelay: '0.3s' }}>
          
          <div className="w-8 h-px bg-bronze" />
          <span className="text-bronze text-[10px] font-bold tracking-widest-2 uppercase font-inter">
            EXT. TUSCAN HILLS — GOLDEN HOUR
          </span>
          <div className="w-8 h-px bg-bronze" />
        </div>

        {/* Destination Title — Film Title Card */}
        <h1
          className={`font-playfair font-bold tracking-tight leading-none mb-4 text-pearl subtitle-card
            text-[clamp(3.5rem,10vw,7.5rem)]
            transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ animationDelay: '0.5s', textShadow: '0 4px 40px rgba(44,44,44,0.4)' }}>
          
          The Tuscan Countryside
        </h1>

        {/* Divider ornament */}
        <div className={`flex items-center gap-4 mb-6 subtitle-card transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.7s' }}>
          <div className="w-16 h-px bg-bronze/60" />
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 0L8.4 5.6H14L9.8 8.4L11.2 14L7 11.2L2.8 14L4.2 8.4L0 5.6H5.6L7 0Z" fill="#8B6914" opacity="0.8" />
          </svg>
          <div className="w-16 h-px bg-bronze/60" />
        </div>

        {/* Couple Names */}
        <div
          className={`subtitle-card transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ animationDelay: '0.9s' }}>
          
          <p className="font-playfair italic text-pearl/80 text-lg md:text-2xl font-light mb-1 tracking-wide">
            Sophia Romano &amp; Lucas Conti
          </p>
          <p className="text-pearl/60 text-sm font-medium tracking-widest uppercase font-inter">
            June 14 &amp; 15, 2026 · Florence, Italy
          </p>
        </div>

        {/* Tagline */}
        <p
          className={`mt-8 text-pearl/70 text-sm md:text-base font-medium italic font-playfair max-w-md subtitle-card transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ animationDelay: '1.1s' }}>
          
          &ldquo;In the heart of Italy, where love grows eternal.&rdquo;
        </p>

        {/* CTAs */}
        <div
          className={`mt-10 flex flex-col sm:flex-row gap-4 subtitle-card transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ animationDelay: '1.3s' }}>
          
          <a
            href="#rsvp"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-sage text-white text-sm font-bold uppercase tracking-widest hover:bg-sage-dark transition-all duration-300 hover:scale-105 group">
            
            Reserve Your Place
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#the-journey"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-pearl/40 text-pearl text-sm font-semibold uppercase tracking-widest hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
            
            Explore Our Story
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 opacity-60">
        <span className="text-pearl text-[9px] tracking-widest uppercase font-inter">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-pearl/60 to-transparent" />
      </div>

      {/* Film Reel Edge — Bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20 h-5 film-reel-edge-light opacity-60" />
    </section>);

}