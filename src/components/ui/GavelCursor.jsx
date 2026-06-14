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

    const onMouseOver = (e) => {
      const target = e.target;
      if (target.closest('[data-cursor-tooltip]')) {
        setHoverState('hovering-attorney');
        setTooltipText(target.closest('[data-cursor-tooltip]').getAttribute('data-cursor-tooltip') || 'View Bio');
      } else if (target.closest('button, .btn, .segmented-chip, .filter-tab, [role="button"]')) {
        setHoverState('hovering-button');
        setTooltipText('');
      } else if (target.closest('a, .nav-link, .mega-menu-link, .page-dot, .social-btn')) {
        setHoverState('hovering-link');
        setTooltipText('');
      } else {
        setHoverState('');
        setTooltipText('');
      }
    };

    document.addEventListener('mouseover', onMouseOver);

    return () => {
      document.removeEventListener('mouseover', onMouseOver);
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
