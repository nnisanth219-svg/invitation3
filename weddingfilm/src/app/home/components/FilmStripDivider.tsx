import React from 'react';

interface FilmStripDividerProps {
  label?: string;
  dark?: boolean;
}

export default function FilmStripDivider({ label, dark = false }: FilmStripDividerProps) {
  const items = [
    'FLORENCE', '✦', 'TUSCANY', '✦', 'ITALIA', '✦', 'MMXXVI', '✦',
    'FLORENCE', '✦', 'TUSCANY', '✦', 'ITALIA', '✦', 'MMXXVI', '✦',
  ];

  return (
    <div className={`relative overflow-hidden ${dark ? 'bg-charcoal' : 'bg-charcoal/5'}`}>
      {/* Film reel perforations */}
      <div className={`h-4 ${dark ? 'film-reel-edge opacity-40' : 'film-reel-edge opacity-20'}`} />

      {/* Scrolling text strip */}
      <div className="py-3 overflow-hidden">
        <div className="film-strip-scroll flex whitespace-nowrap gap-0">
          {[...items, ...items].map((item, i) => (
            <span
              key={i}
              className={`inline-block px-6 text-xs font-bold tracking-widest uppercase font-inter
                ${item === '✦' ?'text-bronze' : dark ?'text-pearl/40' : 'text-charcoal/30'
                }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Film reel perforations */}
      <div className={`h-4 ${dark ? 'film-reel-edge opacity-40' : 'film-reel-edge opacity-20'}`} />

      {label && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className={`text-[10px] font-bold tracking-widest-2 uppercase font-sans px-4 py-1 ${dark ? 'bg-espresso text-gold' : 'bg-limestone text-warmgray'}`}>
            {label}
          </span>
        </div>
      )}
    </div>
  );
}