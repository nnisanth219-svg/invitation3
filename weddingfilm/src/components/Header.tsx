'use client';

import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Our Story',   href: '#why-this-place' },
    { label: 'The Path',    href: '#the-journey'    },
    { label: 'Celebration', href: '#the-weekend'    },
    { label: 'Join Us',     href: '#rsvp'           },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 md:px-12 py-6
        ${scrolled ? 'nav-scrolled' : 'bg-transparent'}`}
      style={{
        backgroundImage: scrolled ? 'none' : 'linear-gradient(rgba(44, 62, 80, 0.3), rgba(44, 62, 80, 0.3)), url(https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-screen-xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <AppLogo
            size={40}
            text="Eterna"
            className={`transition-colors duration-300 ${scrolled ? 'text-charcoal' : 'text-pearl'}`}
          />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks?.map((link) => (
            <a
              key={link?.href}
              href={link?.href}
              className={`text-sm font-medium tracking-wide transition-colors duration-300
                ${scrolled
                  ? 'text-stone hover:text-sage' :'text-pearl/90 hover:text-white'}`}
            >
              {link?.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#rsvp"
          className={`hidden md:inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 rounded-full
            ${scrolled
              ? 'bg-sage text-white hover:bg-sage-dark shadow-lg' :'bg-white/20 backdrop-blur-md text-white border border-white/40 hover:bg-white/30'}`}
        >
          Reserve Your Place
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden p-2 transition-colors ${scrolled ? 'text-charcoal' : 'text-white'}`}
          aria-label="Toggle menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-pearl border-t border-sandstone py-6 px-6">
          {navLinks?.map((link) => (
            <a
              key={link?.href}
              href={link?.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm font-medium tracking-wide text-stone hover:text-sage transition-colors border-b border-sandstone/30 last:border-0"
            >
              {link?.label}
            </a>
          ))}
          <a
            href="#rsvp"
            onClick={() => setMenuOpen(false)}
            className="mt-4 block w-full text-center py-3 bg-sage text-white text-sm font-semibold tracking-wide hover:bg-sage-dark transition-colors rounded-full"
          >
            Reserve Your Place
          </a>
        </div>
      )}
    </header>
  );
}