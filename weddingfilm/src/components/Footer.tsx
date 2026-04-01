import React from 'react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-sandstone/30 bg-pearl">
      <div className="max-w-screen-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-sm font-medium text-stone">
          © 2026 Sophia &amp; Lucas · Tuscany, Italy
        </p>

        <div className="flex items-center gap-8">
          <a
            href="#"
            aria-label="Instagram"
            className="text-stone hover:text-sage transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
          </a>
          <a href="#" className="text-sm font-medium text-stone hover:text-sage transition-colors">Privacy</a>
          <a href="#" className="text-sm font-medium text-stone hover:text-sage transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}