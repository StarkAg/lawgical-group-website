'use client';

import React, { useState, useEffect } from 'react';

export default function GavelCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hoverState, setHoverState] = useState(''); 
  const [tooltipText, setTooltipText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const touch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    setIsTouchDevice(touch);
    if (touch) return;

    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };
    
    const onMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeaveWindow);
    document.documentElement.classList.add('custom-cursor-active');

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [isVisible]);

  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseEnterLink = () => setHoverState('hovering-link');
    const handleMouseEnterButton = () => setHoverState('hovering-button');
    
    const handleMouseEnterAttorney = (e) => {
      setHoverState('hovering-attorney');
      setTooltipText(e.currentTarget.getAttribute('data-cursor-tooltip') || 'View Bio');
    };

    const handleMouseLeave = () => {
      setHoverState('');
      setTooltipText('');
    };

    const updateListeners = () => {
      const links = document.querySelectorAll('a, .nav-link, .mega-menu-link, .page-dot, .social-btn');
      const buttons = document.querySelectorAll('button, .btn, .segmented-chip, .filter-tab');
      const attorneys = document.querySelectorAll('[data-cursor-tooltip]');

      links.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnterLink);
        el.addEventListener('mouseleave', handleMouseLeave);
      });

      buttons.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnterButton);
        el.addEventListener('mouseleave', handleMouseLeave);
      });

      attorneys.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnterAttorney);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    updateListeners();
    const observer = new MutationObserver(updateListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      const links = document.querySelectorAll('a, .nav-link, .mega-menu-link, .page-dot, .social-btn');
      const buttons = document.querySelectorAll('button, .btn, .segmented-chip, .filter-tab');
      const attorneys = document.querySelectorAll('[data-cursor-tooltip]');

      links.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnterLink);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });

      buttons.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnterButton);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });

      attorneys.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnterAttorney);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [isTouchDevice]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div 
      className={`gavel-cursor ${hoverState}`}
      style={{
        left: position.x,
        top: position.y
      }}
    >
      <div className="gavel-cursor-inner">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="12" y="5" width="4" height="8" transform="rotate(-45 14 9)" strokeWidth="1.5" fill="var(--color-bg-card)" />
          <path d="M9 13L2.5 19.5" strokeWidth="2" />
          <path d="M17 19.5h4.5M18.5 21.5h1.5" strokeWidth="1" />
        </svg>
      </div>
      {tooltipText && (
        <div className="gavel-cursor-tooltip">{tooltipText}</div>
      )}
    </div>
  );
}
