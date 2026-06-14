'use client';

import React from 'react';
import { PAGES } from '@/lib/data';

export default function PageDots({ activePage, onNav }) {
  return (
    <nav className="page-dots" aria-label="Quick page navigation">
      {PAGES.map(p => (
        <button
          key={p}
          className={`page-dot${activePage === p ? ' active' : ''}`}
          onClick={() => onNav(p)}
          aria-label={`Go to ${p}`}
          title={p.charAt(0).toUpperCase() + p.slice(1)}
        ></button>
      ))}
    </nav>
  );
}
