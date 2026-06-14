'use client';

import React, { useState, useEffect } from 'react';

export default function StickyCTA({ onNav }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="sticky-cta-mobile">
      <button
        className="sticky-cta-btn"
        onClick={() => onNav('contact')}
        aria-label="Contact us"
        title="Get in touch"
      >
        ✉
      </button>
    </div>
  );
}
