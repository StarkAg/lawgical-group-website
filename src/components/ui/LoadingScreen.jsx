'use client';

import React, { useState, useEffect } from 'react';

export default function LoadingScreen({ lang, onComplete }) {
  const [step, setStep] = useState(0); // 0: Logo, 1: Progress, 2: Taglines, 3: Fading
  const [progress, setProgress] = useState(0);
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  
  const taglines = {
    en: ["Trusted Counsel", "Legal Excellence", "Business Confidence"],
    ar: ["استشارات موثوقة", "التميز القانوني", "ثقة الأعمال"],
    zh: ["值得信赖的顾问", "卓越法律服务", "商界信心保障"]
  }[lang] || ["Trusted Counsel", "Legal Excellence", "Business Confidence"];

  useEffect(() => {
    // Phase 1: Logo Reveal (0 - 600ms)
    const t1 = setTimeout(() => {
      setStep(1);
    }, 600);

    // Phase 2: Gold Progress Line (600ms - 1600ms)
    const t2 = setTimeout(() => {
      let p = 0;
      const interval = setInterval(() => {
        p += 10;
        if (p >= 100) {
          p = 100;
          clearInterval(interval);
        }
        setProgress(p);
      }, 70);
    }, 600);

    // Phase 3: Taglines (1200ms - 2200ms)
    const t3 = setTimeout(() => {
      setStep(2);
      setTaglineIndex(1);
    }, 1200);

    const t4 = setTimeout(() => {
      setTaglineIndex(2);
    }, 1800);

    // Phase 4: Fade out and complete loading
    const t5 = setTimeout(() => {
      setFadeOut(true);
    }, 2200);

    const t6 = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, [onComplete]);

  return (
    <div className={`loading-screen-overlay ${fadeOut ? 'fade-out' : ''}`}>
      {/* 1. Logo Reveal (pulsing) */}
      <div 
        className="flex flex-col items-center transition-all duration-700" 
        style={{ 
          opacity: step >= 0 ? 1 : 0, 
          transform: step >= 0 ? 'scale(1)' : 'scale(0.95)' 
        }}
      >
        <img src="/images/logos/logo.png" alt="Lawgical Group" className="h-16 w-auto mb-4" />
        <h2 className="text-xl font-heading text-brand-ivory font-bold tracking-wider">
          {lang === 'ar' ? 'مجموعة لوجيكال' : (lang === 'zh' ? 'Lawgical Group 罗杰顾问' : 'Lawgical Group')}
        </h2>
      </div>

      {/* 2. Gold Progress Line */}
      <div 
        className="loader-progress-container transition-opacity duration-500" 
        style={{ opacity: step >= 1 ? 1 : 0 }}
      >
        <div className="loader-progress-bar" style={{ width: `${progress}%` }}></div>
      </div>

      {/* 3. Rotating Legal Tagline */}
      <div 
        className="h-8 overflow-hidden mt-4 text-center transition-opacity duration-500"
        style={{ opacity: step >= 1 ? 1 : 0 }}
      >
        <div 
          className="text-xs font-body text-brand-gold tracking-widest uppercase animate-pulse"
          style={{ transition: 'opacity 0.2s ease', animationDuration: '1.5s' }}
        >
          {taglines[taglineIndex]}
        </div>
      </div>
    </div>
  );
}
