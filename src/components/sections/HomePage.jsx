import { PRACTICE_PREVIEWS } from '@/lib/data';
import React, { useState, useEffect, useRef } from 'react';
// Home page â€” premium sequential loading screen, shuffle hero, metrics, image reveal cards
// Exports: HomePage

const HERO_PRACTICES = {
  en: [
    'Corporate & Commercial Law',
    'Mergers & Acquisitions',
    'Employment & Labour Law',
    'Commercial Litigation',
    'Real Estate & Property Law',
    'Banking & Finance Law'
  ],
  ar: [
    'Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ø´Ø±ÙƒØ§Øª ÙˆØ§Ù„ØªØ¬Ø§Ø±Ø©',
    'Ø§Ù„Ø¯Ù…Ø¬ ÙˆØ§Ù„Ø§Ø³ØªØ­ÙˆØ§Ø°',
    'Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ø¹Ù…Ù„ ÙˆØ§Ù„ØªÙˆØ¸ÙŠÙ',
    'Ø§Ù„ØªÙ‚Ø§Ø¶ÙŠ Ø§Ù„ØªØ¬Ø§Ø±ÙŠ',
    'Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ø¹Ù‚Ø§Ø±Ø§Øª ÙˆØ§Ù„Ù…Ù„ÙƒÙŠØ©',
    'Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ù…ØµØ§Ø±Ù ÙˆØ§Ù„ØªÙ…ÙˆÙŠÙ„'
  ]
};

// LoadingScreen component lifted to law-main.jsx

function ShuffleText({ text, duration = 850, active = true }) {
  const [displayText, setDisplayText] = useState(text);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789%@#$*&+-=_';

  useEffect(() => {
    if (!active) {
      setDisplayText(text);
      return;
    }
    
    let startTimestamp = null;
    const finalLength = text.length;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);

      if (progress < 1) {
        const shuffled = text.split('').map((char, index) => {
          if (char === ' ' || char === '\n') return char;
          const charProgress = index / finalLength;
          if (charProgress < progress) {
            return char; 
          }
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('');
        setDisplayText(shuffled);
        requestAnimationFrame(step);
      } else {
        setDisplayText(text);
      }
    };
    requestAnimationFrame(step);
  }, [text, duration, active]);

  return <span>{displayText}</span>;
}

function RotatingPracticeArea({ activeIndex, list }) {
  return (
    <span className="text-brand-gold">
      <ShuffleText text={list[activeIndex]} />
    </span>
  );
}

function ScalesCanvas() {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const animRef = useRef(null);
  
  const swayAmp = useRef(1);
  const hoverGlow = useRef(0);
  const shimmerActive = useRef(false);
  const shimmerProgress = useRef(0);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = 400;
    let height = canvas.height = 400;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - width / 2;
      const y = e.clientY - rect.top - height / 2;
      const targetX = (x / (width / 2)) * 0.04;
      const targetY = (y / (height / 2)) * 0.04;
      mouseRef.current.targetX = Math.max(-0.04, Math.min(0.04, targetX));
      mouseRef.current.targetY = Math.max(-0.04, Math.min(0.04, targetY));
    };

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      shimmerActive.current = true;
      shimmerProgress.current = 0;
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
    };

    const container = canvas.parentElement;
    if (container) {
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
      container.addEventListener('mousemove', handleMouseMove);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const time = performance.now();
      
      if (isHoveredRef.current) {
        swayAmp.current += (0 - swayAmp.current) * 0.08;
        hoverGlow.current += (1 - hoverGlow.current) * 0.08;
      } else {
        swayAmp.current += (1 - swayAmp.current) * 0.08;
        hoverGlow.current += (0 - hoverGlow.current) * 0.08;
      }

      const sway = Math.sin((time * 2 * Math.PI) / 2500) * 0.04 * swayAmp.current;
      const tiltRad = sway;

      if (glowRef.current) {
        const opacity = 0.05 + hoverGlow.current * 0.15 + (shimmerActive.current ? Math.sin(shimmerProgress.current * Math.PI) * 0.1 : 0);
        const scale = 1.0 + hoverGlow.current * 0.2;
        glowRef.current.style.opacity = opacity;
        glowRef.current.style.transform = `scale(${scale})`;
      }

      const cx = width / 2;
      const cy = height / 2 + 15;
      const zoom = 1.15;

      const rx = 0.15 + Math.sin(time * 0.0015) * 0.03 + mouseRef.current.y;
      const ry = Math.sin(time * 0.002) * 0.08 + mouseRef.current.x;

      const project = (x, y, z) => {
        let x1 = x * Math.cos(ry) - z * Math.sin(ry);
        let z1 = x * Math.sin(ry) + z * Math.cos(ry);
        let y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
        let z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
        
        const fov = 400;
        const scale = fov / (fov + z2);
        return {
          x: cx + x1 * scale * zoom,
          y: cy + y2 * scale * zoom,
          z: z2
        };
      };

      const drawLine = (p1, p2, color, w) => {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = w;
        ctx.stroke();
      };

      const drawNode = (p, r, color) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();
      };

      const isLightMode = document.documentElement.classList.contains('light-mode');
      const r_val = isLightMode ? 145 : 200;
      const g_val = isLightMode ? 111 : 169;
      const b_val = isLightMode ? 46 : 107;
      const goldColor = `rgba(${r_val}, ${g_val}, ${b_val}, ${0.45 + hoverGlow.current * 0.35})`;
      const brightGoldColor = isLightMode ? `rgba(115, 83, 26, ${0.8 + hoverGlow.current * 0.2})` : `rgba(230, 205, 150, ${0.8 + hoverGlow.current * 0.2})`;
      const lineWeight = 1.0 + hoverGlow.current * 0.8;

      const topPillar = project(0, -90, 0);
      const bottomPillar = project(0, 95, 0);
      drawLine(topPillar, bottomPillar, goldColor, lineWeight * 1.5);

      const midSphere1 = project(0, -90, 0);
      drawNode(midSphere1, 5.5 + hoverGlow.current * 2, brightGoldColor);
      const midSphere2 = project(0, 0, 0);
      drawNode(midSphere2, 4.5, goldColor);

      const basePointsTop = [];
      const basePointsBottom = [];
      const baseSides = 8;
      for (let i = 0; i < baseSides; i++) {
        const angle = (i * 2 * Math.PI) / baseSides;
        basePointsTop.push(project(24 * Math.cos(angle), 95, 24 * Math.sin(angle)));
        basePointsBottom.push(project(32 * Math.cos(angle), 115, 32 * Math.sin(angle)));
      }
      
      for (let i = 0; i < baseSides; i++) {
        const next = (i + 1) % baseSides;
        drawLine(basePointsTop[i], basePointsTop[next], goldColor, lineWeight);
        drawLine(basePointsBottom[i], basePointsBottom[next], goldColor, lineWeight);
        drawLine(basePointsTop[i], basePointsBottom[i], goldColor, lineWeight * 0.8);
      }

      const beamHalfLength = 100;
      const leftTipX = -beamHalfLength * Math.cos(tiltRad);
      const leftTipY = -90 + beamHalfLength * Math.sin(tiltRad);
      const rightTipX = beamHalfLength * Math.cos(tiltRad);
      const rightTipY = -90 - beamHalfLength * Math.sin(tiltRad);

      const leftPivot = project(leftTipX, leftTipY, 0);
      const rightPivot = project(rightTipX, rightTipY, 0);
      drawLine(leftPivot, rightPivot, goldColor, lineWeight * 2);
      
      const pointerTip = project(0, -115 - sway * 0.2, 0);
      drawLine(topPillar, pointerTip, brightGoldColor, lineWeight);

      const leftPanCy = leftTipY + 75;
      const leftPanCenter = project(leftTipX, leftPanCy, 0);
      drawLine(leftPivot, leftPanCenter, isLightMode ? `rgba(145, 111, 46, 0.15)` : `rgba(200, 169, 107, 0.15)`, 0.5);

      const panRadius = 24;
      const panPointsLeft = [];
      const numPanSides = 8;
      for (let i = 0; i < numPanSides; i++) {
        const angle = (i * 2 * Math.PI) / numPanSides;
        panPointsLeft.push(project(leftTipX + panRadius * Math.cos(angle), leftPanCy, panRadius * Math.sin(angle)));
      }

      drawLine(leftPivot, panPointsLeft[0], goldColor, lineWeight * 0.6);
      drawLine(leftPivot, panPointsLeft[3], goldColor, lineWeight * 0.6);
      drawLine(leftPivot, panPointsLeft[5], goldColor, lineWeight * 0.6);

      for (let i = 0; i < numPanSides; i++) {
        const next = (i + 1) % numPanSides;
        drawLine(panPointsLeft[i], panPointsLeft[next], goldColor, lineWeight);
      }
      
      const rightPanCy = rightTipY + 75;
      const rightPanCenter = project(rightTipX, rightPanCy, 0);
      drawLine(rightPivot, rightPanCenter, isLightMode ? `rgba(145, 111, 46, 0.15)` : `rgba(200, 169, 107, 0.15)`, 0.5);

      const panPointsRight = [];
      for (let i = 0; i < numPanSides; i++) {
        const angle = (i * 2 * Math.PI) / numPanSides;
        panPointsRight.push(project(rightTipX + panRadius * Math.cos(angle), rightPanCy, panRadius * Math.sin(angle)));
      }

      drawLine(rightPivot, panPointsRight[0], goldColor, lineWeight * 0.6);
      drawLine(rightPivot, panPointsRight[3], goldColor, lineWeight * 0.6);
      drawLine(rightPivot, panPointsRight[5], goldColor, lineWeight * 0.6);

      for (let i = 0; i < numPanSides; i++) {
        const next = (i + 1) % numPanSides;
        drawLine(panPointsRight[i], panPointsRight[next], goldColor, lineWeight);
      }

      if (shimmerActive.current) {
        shimmerProgress.current += 0.03;
        if (shimmerProgress.current > 1) {
          shimmerProgress.current = 1;
          shimmerActive.current = false;
        }

        const shimmerX = leftTipX + (rightTipX - leftTipX) * shimmerProgress.current;
        const shimmerY = leftTipY + (rightTipY - leftTipY) * shimmerProgress.current;
        const shimmerPt = project(shimmerX, shimmerY, 0);

        ctx.beginPath();
        const shimmerGrad = ctx.createRadialGradient(shimmerPt.x, shimmerPt.y, 0, shimmerPt.x, shimmerPt.y, 20);
        shimmerGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        shimmerGrad.addColorStop(0.3, isLightMode ? 'rgba(145, 111, 46, 0.6)' : 'rgba(230, 205, 150, 0.6)');
        shimmerGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = shimmerGrad;
        ctx.arc(shimmerPt.x, shimmerPt.y, 20, 0, 2 * Math.PI);
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (container) {
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
        container.removeEventListener('mousemove', handleMouseMove);
      }
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div className="scales-canvas-container relative w-full h-full flex items-center justify-center cursor-pointer">
      <canvas ref={canvasRef} className="z-10" />
      <div ref={glowRef} className="absolute w-64 h-64 rounded-full blur-3xl pointer-events-none z-0" style={{ background: 'var(--color-accent)', opacity: 0.05, transition: 'transform 0.4s ease, opacity 0.4s ease' }}></div>
    </div>
  );
}

function useCountUp(end, duration = 1500, startTrigger = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startTrigger) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeProgress = progress * (2 - progress); // quadratic ease out
      setCount(Math.floor(easeProgress * end));
      
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [end, duration, startTrigger]);

  return count;
}

function TrustMetricsBar({ lang }) {
  const [triggered, setTriggered] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTriggered(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const success = useCountUp(99, 1500, triggered);
  const countries = useCountUp(130, 1600, triggered);
  const clientsServed = useCountUp(500, 1800, triggered);
  const professionals = useCountUp(15, 1200, triggered);

  const labels = {
    en: {
      years: 'Success Rate',
      cases: 'Countries Covered',
      clients: 'Clients Served',
      areas: 'Professionals'
    },
    ar: {
      years: 'Ù†Ø³Ø¨Ø© Ø§Ù„Ù†Ø¬Ø§Ø­',
      cases: 'Ø§Ù„Ø¯ÙˆÙ„ Ø§Ù„Ù…Ø´Ù…ÙˆÙ„Ø©',
      clients: 'Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡ Ø§Ù„Ù…Ø³ØªÙÙŠØ¯ÙˆÙ†',
      areas: 'Ø§Ù„Ù…Ø­ØªØ±ÙÙˆÙ† Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠÙˆÙ†'
    }
  };

  const L = labels[lang] || labels.en;

  return (
    <div ref={containerRef} className="trust-metrics-bar w-full py-8 text-[var(--text-primary)] relative z-10 border-y border-[var(--color-border)]">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl md:text-5xl font-heading font-bold text-brand-gold">{success}%</div>
            <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mt-2">{L.years}</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-heading font-bold text-brand-gold">{countries}+</div>
            <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mt-2">{L.cases}</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-heading font-bold text-brand-gold">{clientsServed}+</div>
            <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mt-2">{L.clients}</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-heading font-bold text-brand-gold">{professionals}+</div>
            <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mt-2">{L.areas}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScrollVelocityTicker({ lang }) {
  const containerRef = useRef(null);
  const scrollPosRef = useRef(0);
  useEffect(() => { scrollPosRef.current = window.scrollY; }, []);
  const velocityRef = useRef(0);
  const positionRef = useRef(0);
  const animRef = useRef(null);

  const phrases = [
    "Corporate Law",
    "M&A",
    "Arbitration",
    "Litigation",
    "Banking & Finance",
    "Regulatory Advisory"
  ];
  
  const phrasesAr = [
    "Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ø´Ø±ÙƒØ§Øª",
    "Ø§Ù„Ø¯Ù…Ø¬ ÙˆØ§Ù„Ø§Ø³ØªØ­ÙˆØ§Ø°",
    "Ø§Ù„ØªØ­ÙƒÙŠÙ…",
    "Ø§Ù„ØªÙ‚Ø§Ø¶ÙŠ",
    "Ø§Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ù…ØµØ±ÙÙŠØ© ÙˆØ§Ù„ØªÙ…ÙˆÙŠÙ„",
    "Ø§Ù„Ø§Ø³ØªØ´Ø§Ø±Ø§Øª Ø§Ù„ØªÙ†Ø¸ÙŠÙ…ÙŠØ©"
  ];

  const list = {
    en: phrases,
    ar: phrasesAr,
    zh: ["å…¬å¸æ³•", "å¹¶è´­äº¤æ˜“", "å•†äº‹ä»²è£", "å•†ä¸šè¯‰è®¼", "é“¶è¡Œä¸Žé‡‘èž", "ç›‘ç®¡åˆè§„å’¨è¯¢"]
  }[lang] || phrases;

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const diff = currentScroll - scrollPosRef.current;
      scrollPosRef.current = currentScroll;
      // Convert scroll difference to velocity with damping effect
      velocityRef.current += diff * 0.05;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    let lastTime = performance.now();
    const render = (time) => {
      const delta = time - lastTime;
      lastTime = time;

      velocityRef.current *= 0.95;

      // Restrained drift speed (slower for premium feel)
      const baseSpeed = lang === 'ar' ? 0.018 : -0.018; 
      const speed = baseSpeed + velocityRef.current * 0.003;
      
      positionRef.current += speed * delta;

      if (containerRef.current) {
        const trackWidth = containerRef.current.scrollWidth / 2;
        if (trackWidth > 0) {
          if (lang === 'ar') {
            // In Arabic RTL, shift is positive, wraps at 0 back to -trackWidth
            if (positionRef.current === 0) {
              positionRef.current = -trackWidth;
            }
            if (positionRef.current >= 0) {
              positionRef.current -= trackWidth;
            }
          } else {
            // In English LTR, shift is negative, wraps at -trackWidth back to 0
            if (positionRef.current <= -trackWidth) {
              positionRef.current += trackWidth;
            }
          }
        }
        containerRef.current.style.transform = `translate3d(${positionRef.current}px, 0, 0)`;
      }

      animRef.current = requestAnimationFrame(render);
    };

    animRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animRef.current);
    };
  }, [lang]);

  // Duplicate items 4 times to fill track width completely
  const repeatedList = [...list, ...list, ...list, ...list];

  return (
    <div className="scroll-velocity-wrapper overflow-hidden w-full py-3 border-y border-[var(--color-border)] bg-[var(--surface)]/20 backdrop-blur-sm relative my-8">
      <div 
        ref={containerRef} 
        className="scroll-velocity-track flex items-center whitespace-nowrap will-change-transform"
        style={{ width: 'max-content' }}
      >
        {/* Block 1 */}
        <div className="flex items-center gap-12 pr-12">
          {repeatedList.map((phrase, idx) => (
            <span 
              key={`b1-${idx}`} 
              className="text-xs font-body font-bold text-brand-gold/60 uppercase tracking-widest flex items-center gap-3"
            >
              <span>{phrase}</span>
              <span className="text-[8px] opacity-40">âœ¦</span>
            </span>
          ))}
        </div>
        {/* Block 2 (identical copy) */}
        <div className="flex items-center gap-12 pr-12" aria-hidden="true">
          {repeatedList.map((phrase, idx) => (
            <span 
              key={`b2-${idx}`} 
              className="text-xs font-body font-bold text-brand-gold/60 uppercase tracking-widest flex items-center gap-3"
            >
              <span>{phrase}</span>
              <span className="text-[8px] opacity-40">âœ¦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroSection({ onNav, lang }) {
  const C = {
    en: {
      eyebrow: 'LAWGICAL GROUP â€¢ DUBAI, UAE',
      cta1: 'Get Expert Advice',
      cta2: 'Explore Practice Areas',
      scroll: 'Scroll',
    },
    ar: {
      eyebrow: 'Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ â€¢ Ø¯Ø¨ÙŠØŒ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª',
      cta1: 'Ø§Ø­Ø¬Ø² Ø§Ø³ØªØ´Ø§Ø±Ø©',
      cta2: 'Ø§Ø³ØªÙƒØ´Ù Ù…Ø¬Ø§Ù„Ø§ØªÙ†Ø§',
      scroll: 'ØªÙ…Ø±ÙŠØ±',
    },
    zh: {
      eyebrow: 'LAWGICAL GROUP â€¢ é˜¿è”é…‹è¿ªæ‹œ',
      cta1: 'èŽ·å–ä¸“å®¶å»ºè®®',
      cta2: 'æŽ¢ç´¢ä¸“ä¸šé¢†åŸŸ',
      scroll: 'æ»šåŠ¨',
    }
  }[lang] || { en: {} };

  return (
    <section className="hero bg-[var(--background)] min-h-screen relative overflow-hidden" aria-label="Hero">
      {/* Background Video */}
      <div className="hero-bg absolute inset-0 pointer-events-none" aria-hidden="true">
        <video
          className="hero-video-bg absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{ zIndex: 0 }}
        >
          <source src="/videos/hero/lawgical-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-video-overlay absolute inset-0" style={{ zIndex: 1 }}></div>
      </div>

      {/* Content Container (Structured vertical height layout) */}
      <div className="container relative z-10 h-screen flex flex-col justify-between pt-6 pb-20">
        {/* Top-left: Eyebrow + Divider Unit */}
        <div className="hero-brand-group flex flex-col items-start text-left" style={{ position: 'relative', zIndex: 10 }}>
          <span className="eyebrow text-brand-gold text-[10px] md:text-xs uppercase tracking-[0.25em] font-body font-semibold block mb-3">
            {C.eyebrow}
          </span>
          <div className="divider bg-brand-gold/30 w-12 h-[1px]"></div>
        </div>
        
        {/* Bottom-left: Glass CTAs positioned 15-20% above bottom edge */}
        <div className="hero-ctas flex flex-wrap gap-4 w-full text-left" style={{ position: 'relative', zIndex: 10 }}>
          <button 
            className="hero-glass-btn px-8 py-3 font-semibold uppercase text-xs tracking-wider cursor-pointer" 
            onClick={() => onNav('contact')}
          >
            {C.cta1}
          </button>
          <button 
            className="hero-glass-btn px-8 py-3 font-semibold uppercase text-xs tracking-wider cursor-pointer" 
            onClick={() => onNav('practice')}
          >
            {C.cta2}
          </button>
        </div>
      </div>

      {/* Scroll Hint */}
      <div className="hero-scroll-hint absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] tracking-widest uppercase text-[var(--text-secondary)] opacity-60 pointer-events-none" style={{ zIndex: 10 }} aria-hidden="true">
        <div className="hero-scroll-line w-[1px] h-10 bg-gradient-to-b from-brand-gold to-transparent animate-bounce"></div>
        <span>{C.scroll}</span>
      </div>
    </section>
  );
}

function HeroIntroductionSection({ onNav, lang }) {
  const C = {
    en: {
      eyebrow: 'About Lawgical Group',
      title1: 'Navigating Complexity.',
      title2: 'Delivering Excellence.',
      sub: 'Lawgical Group guides UAE businesses and investors through complex transactions and regulatory matters with expertise and precision.'
    },
    ar: {
      eyebrow: 'Ø­ÙˆÙ„ Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„',
      title1: 'ØªÙˆØ¬ÙŠÙ‡ Ù…Ø³Ø§Ø±Ùƒ Ø§Ù„Ø§Ø³ØªØ±Ø§ØªÙŠØ¬ÙŠ.',
      title2: 'ØªÙ‚Ø¯ÙŠÙ… Ø§Ù„ØªÙ…ÙŠØ² Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ.',
      sub: 'Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ ØªÙØ±Ø´Ø¯ Ø§Ù„Ø´Ø±ÙƒØ§Øª ÙˆØ§Ù„Ù…Ø³ØªØ«Ù…Ø±ÙŠÙ† ÙÙŠ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª Ø¹Ø¨Ø± Ø§Ù„Ù…Ø¹Ø§Ù…Ù„Ø§Øª Ø§Ù„Ù…Ø¹Ù‚Ø¯Ø© ÙˆØ§Ù„Ø´Ø¤ÙˆÙ† Ø§Ù„ØªÙ†Ø¸ÙŠÙ…ÙŠØ© Ø¨Ø®Ø¨Ø±Ø© ÙˆØ¯Ù‚Ø©.'
    },
    zh: {
      eyebrow: 'å…³äºŽ Lawgical Group',
      title1: 'å¼•é¢†æ‚¨çš„æˆ˜ç•¥èˆªå‘ã€‚',
      title2: 'äº¤ä»˜å“è¶Šæ³•å¾‹æœåŠ¡ã€‚',
      sub: 'Lawgical Group å‡­å€Ÿä¸“ä¸šçŸ¥è¯†ä¸Žç²¾å‡†æ‰§è¡Œï¼Œå¼•å¯¼é˜¿è”é…‹ä¼ä¸šå’ŒæŠ•èµ„è€…åº”å¯¹å¤æ‚çš„äº¤æ˜“ä¸Žç›‘ç®¡äº‹åŠ¡ã€‚'
    }
  }[lang] || { en: {} };

  return (
    <section className="section bg-[var(--background)] text-[var(--text-primary)] pt-24 pb-16 relative overflow-hidden" aria-labelledby="intro-heading">
      <div className="container relative z-10 w-full">
        <div style={{ maxWidth: 800 }} className="mx-auto text-center">
          <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-4">{C.eyebrow}</span>
          <div className="divider bg-brand-gold w-16 h-[2px] mb-8 mx-auto"></div>
          <h2 className="text-3xl md:text-5xl font-heading text-[var(--text-primary)] font-bold leading-tight mb-6" id="intro-heading">
            <span className="block mb-2">{C.title1}</span>
            <span className="block mb-2 text-brand-gold">{C.title2}</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">{C.sub}</p>
        </div>
      </div>
      <ScrollVelocityTicker lang={lang} />
    </section>
  );
}

function ImageRevealCard({ id, name, summary, imgUrl, onClick, lang }) {
  const number = id < 10 ? `0${id}` : id;
  return (
    <div 
      onClick={onClick}
      className="image-reveal-card h-72 p-8 flex flex-col justify-end group cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={name}
      onKeyDown={e => e.key === 'Enter' && onClick()}
    >
      <img src={imgUrl} alt={name} className="image-reveal-bg" />
      <div className="card-content">
        <span className="text-brand-gold font-heading text-4xl font-extrabold opacity-40 block mb-2">{number}</span>
        <h3 className="text-xl font-heading font-bold text-[var(--text-primary)] mb-2 group-hover:text-brand-gold transition-colors">{name}</h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 line-clamp-2">{summary}</p>
        <span className="inline-block text-xs font-body font-bold text-brand-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
          {lang === 'ar' ? 'Ø¹Ø±Ø¶ Ø§Ù„ØªÙØ§ØµÙŠÙ„ â†' : 'Learn More â†’'}
        </span>
      </div>
    </div>
  );
}

function HomePracticePreview({ practiceAreas, onNav, lang }) {
  const featured = practiceAreas.slice(0, 4);
  const images = [
    '/images/insights/corporate_law.png',
    '/images/insights/transactions.png',
    '/images/insights/employment.png',
    '/images/insights/real_estate.png'
  ];

  return (
    <section className="section bg-[var(--surface)] text-[var(--text-primary)]" aria-labelledby="practice-preview-heading">
      <div className="container">
        {(() => {
          const T = {
            en: { eyebrow: 'Our Expertise', title: 'Core Practice Areas', btn: 'All 16 Practice Areas â†’' },
            ar: { eyebrow: 'Ù…Ø¬Ø§Ù„Ø§Øª Ø®Ø¨Ø±ØªÙ†Ø§', title: 'Ù…Ø¬Ø§Ù„Ø§Øª Ø§Ù„Ù…Ù…Ø§Ø±Ø³Ø© Ø§Ù„Ø£Ø³Ø§Ø³ÙŠØ©', btn: 'Ø¬Ù…ÙŠØ¹ Ù…Ø¬Ø§Ù„Ø§Øª Ø§Ù„Ù…Ù…Ø§Ø±Ø³Ø© Ø§Ù„Ù€ 16 â†' },
            zh: { eyebrow: 'æˆ‘ä»¬çš„ä¸“ä¸šé¢†åŸŸ', title: 'æ ¸å¿ƒä¸šåŠ¡é¢†åŸŸ', btn: 'å…¨éƒ¨ 16 ä¸ªä¸šåŠ¡é¢†åŸŸ â†’' }
          }[lang] || { en: {} };
          return (
            <>
              <div className="flex flex-wrap justify-between items-end mb-12 gap-6">
                <div>
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)]" id="practice-preview-heading">{T.title}</h2>
                </div>
                <button className="btn btn-outline-dark border border-[var(--color-border)] hover:bg-[var(--color-accent-muted)] hover:text-brand-gold text-[var(--text-primary)] px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('practice')}>
                  {T.btn}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {featured.map((p, idx) => {
                  const preview = (PRACTICE_PREVIEWS && PRACTICE_PREVIEWS[p.abbr]) || {};
                  const activeLang = lang === 'zh' ? 'zh' : (lang === 'ar' ? 'ar' : 'en');
                  const nameVal = (preview.name && preview.name[activeLang]) || p.name;
                  const sumVal = (preview.desc && preview.desc[activeLang]) || p.summary;
                  return (
                    <ImageRevealCard 
                      key={p.id} 
                      id={p.id} 
                      name={nameVal} 
                      summary={sumVal} 
                      imgUrl={images[idx]} 
                      onClick={() => onNav('practice')}
                      lang={lang}
                    />
                  );
                })}
              </div>
            </>
          );
        })()}
      </div>
    </section>
  );
}

function HomeAbout({ onNav, lang }) {
  const C = {
    en: {
      eyebrow: 'About Lawgical Group',
      title: 'Trusted Legal Partners Since 2004',
      p1: 'Lawgical Group is a premier corporate law firm based in Dubai, providing strategic legal solutions to businesses operating across the UAE and GCC region. We bring together experienced lawyers with deep local knowledge and international expertise.',
      p2: 'Our client-centric approach means we invest time understanding your business objectives before crafting legal strategies tailored to your specific needs and commercial realities.',
      cta1: 'Our Story',
      cta2: 'Meet the Team',
      quote: '"Providing tailored solutions that protect our clients\' interests and enable their growth across the region."',
      board: 'Board of Directors'
    },
    ar: {
      eyebrow: 'Ø­ÙˆÙ„ Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„',
      title: 'Ø´Ø±ÙƒØ§Ø¡ Ù‚Ø§Ù†ÙˆÙ†ÙŠÙˆÙ† Ù…ÙˆØ«ÙˆÙ‚ÙˆÙ† Ù…Ù†Ø° Ø¹Ø§Ù… 2004',
      p1: 'Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ Ù‡ÙŠ Ø´Ø±ÙƒØ© Ù…Ø­Ø§Ù…Ø§Ø© Ø±Ø§Ø¦Ø¯Ø© Ù„Ù„Ø´Ø±ÙƒØ§Øª Ù…Ù‚Ø±Ù‡Ø§ Ø¯Ø¨ÙŠØŒ ØªÙ‚Ø¯Ù… Ø­Ù„ÙˆÙ„Ø§Ù‹ Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø§Ø³ØªØ±Ø§ØªÙŠØ¬ÙŠØ© Ù„Ù„Ø´Ø±ÙƒØ§Øª Ø§Ù„Ø¹Ø§Ù…Ù„Ø© ÙÙŠ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª ÙˆÙ…Ù†Ø·Ù‚Ø© Ø§Ù„Ø®Ù„ÙŠØ¬. Ù†Ø­Ù† Ù†Ø¬Ù…Ø¹ Ø¨ÙŠÙ† Ø§Ù„Ù…Ø­Ø§Ù…ÙŠÙ† Ø°ÙˆÙŠ Ø§Ù„Ø®Ø¨Ø±Ø© ÙˆØ§Ù„Ù…Ø¹Ø±ÙØ© Ø§Ù„Ù…Ø­Ù„ÙŠØ© Ø§Ù„Ø¹Ù…ÙŠÙ‚Ø© ÙˆØ§Ù„ÙƒÙØ§Ø¡Ø© Ø§Ù„Ø¯ÙˆÙ„ÙŠØ©.',
      p2: 'Ù†Ù‡Ø¬Ù†Ø§ Ø§Ù„Ù…ØªÙ…Ø­ÙˆØ± Ø­ÙˆÙ„ Ø§Ù„Ø¹Ù…ÙŠÙ„ ÙŠØ¹Ù†ÙŠ Ø£Ù†Ù†Ø§ Ù†Ø³ØªØ«Ù…Ø± Ø§Ù„ÙˆÙ‚Øª ÙÙŠ ÙÙ‡Ù… Ø£Ù‡Ø¯Ø§Ù Ø¹Ù…Ù„Ùƒ Ù‚Ø¨Ù„ ÙˆØ¶Ø¹ Ø§Ø³ØªØ±Ø§ØªÙŠØ¬ÙŠØ§Øª Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ù…ØµÙ…Ù…Ø© Ø®ØµÙŠØµÙ‹Ø§ Ù„ØªÙ„Ø¨ÙŠØ© Ø§Ø­ØªÙŠØ§Ø¬Ø§ØªÙƒ Ø§Ù„Ø®Ø§ØµØ© ÙˆØ§Ù„ÙˆØ§Ù‚Ø¹ Ø§Ù„ØªØ¬Ø§Ø±ÙŠ.',
      cta1: 'Ù‚ØµØªÙ†Ø§',
      cta2: 'ÙØ±ÙŠÙ‚Ù†Ø§',
      quote: '"ØªÙ‚Ø¯ÙŠÙ… Ø­Ù„ÙˆÙ„ Ù…ØµÙ…Ù…Ø© ØªØ­Ù…ÙŠ Ù…ØµØ§Ù„Ø­ Ø¹Ù…Ù„Ø§Ø¦Ù†Ø§ ÙˆØªÙ…ÙƒÙ†Ù‡Ù… Ù…Ù† Ø§Ù„Ù†Ù…Ùˆ ÙÙŠ Ø¬Ù…ÙŠØ¹ Ø£Ù†Ø­Ø§Ø¡ Ø§Ù„Ù…Ù†Ø·Ù‚Ø©."',
      board: 'Ù…Ø¬Ù„Ø³ Ø§Ù„Ø¥Ø¯Ø§Ø±Ø©'
    },
    zh: {
      eyebrow: 'å…³äºŽ Lawgical Group',
      title: 'è‡ª 2004 å¹´èµ·å€¼å¾—ä¿¡èµ–çš„æ³•å¾‹ä¼™ä¼´',
      p1: 'Lawgical Group æ˜¯æ€»éƒ¨ä½äºŽè¿ªæ‹œçš„ä¸€æµå…¬å¸æ³•å¾‹äº‹åŠ¡æ‰€ï¼Œä¸ºé˜¿è”é…‹åŠæµ·åˆä¼š (GCC) åœ°åŒºè¿è¥çš„ä¼ä¸šæä¾›æˆ˜ç•¥æ³•å¾‹è§£å†³æ–¹æ¡ˆã€‚æˆ‘ä»¬å‡èšäº†å…¼å…·æ·±åŽšæœ¬åœŸè®¤çŸ¥ä¸Žå›½é™…ä¸“ä¸šè§†è§’çš„èµ„æ·±å¾‹å¸ˆå›¢é˜Ÿã€‚',
      p2: 'æˆ‘ä»¬ä»¥å®¢æˆ·ä¸ºä¸­å¿ƒï¼Œåœ¨åˆ¶å®šåˆ‡åˆæ‚¨å…·ä½“éœ€æ±‚ä¸Žå•†ä¸šå®žé™…çš„æ³•å¾‹ç­–ç•¥ä¹‹å‰ï¼Œè‡´åŠ›äºŽæ·±å…¥ç†è§£æ‚¨çš„ä¸šåŠ¡ç›®æ ‡ã€‚',
      cta1: 'æˆ‘ä»¬çš„æ•…äº‹',
      cta2: 'å¼•èå›¢é˜Ÿ',
      quote: 'â€œæä¾›å®šåˆ¶åŒ–è§£å†³æ–¹æ¡ˆï¼Œä¿æŠ¤å®¢æˆ·åˆ©ç›Šå¹¶åŠ©åŠ›å…¶åœ¨åŒºåŸŸå†…è“¬å‹ƒå‘å±•ã€‚â€',
      board: 'è‘£äº‹ä¼š'
    }
  }[lang] || { en: {} };

  return (
    <section className="section bg-[var(--background)] text-[var(--text-primary)]" aria-labelledby="about-preview-heading">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{C.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)] mb-6" id="about-preview-heading">{C.title}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-6">{C.p1}</p>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-8">{C.p2}</p>
            <div className="flex gap-4">
              <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('about')}>{C.cta1}</button>
              <button className="btn btn-outline-white border border-[var(--color-border)] hover:bg-[var(--color-accent-muted)] text-[var(--text-primary)] px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('attorneys')}>{C.cta2}</button>
            </div>
          </div>
          <div className="relative">
            {/* Spotlight overlay effect for visual luxury */}
            <div className="border border-brand-gold/20 bg-gradient-to-br from-brand-charcoal to-brand-navy p-10 rounded-lg relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>
              <blockquote className="font-heading italic text-xl md:text-2xl text-[var(--text-primary)] leading-relaxed mb-8">
                {C.quote}
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center font-bold text-brand-gold">L</div>
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">Lawgical Group</div>
                  <div className="text-xs text-[var(--text-secondary)]">{C.board}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeIndustryExpertise({ lang, onNav }) {
  const industries = {
    en: [
      { id: 1, name: 'Technology & Venture', summary: 'Advising high-growth startups and tech giants on compliance, venture capital, and IP.', img: '/images/insights/regulatory.png' },
      { id: 2, name: 'Real Estate & Hospitality', summary: 'Full-cycle legal assistance for property investment, structural joint ventures, and leisure development.', img: '/images/insights/real_estate.png' },
      { id: 3, name: 'Healthcare & Pharma', summary: 'Navigating healthcare licensing, regulation, compliance, and corporate restructuring.', img: '/images/insights/employment.png' },
      { id: 4, name: 'Financial Services', summary: 'Providing structural guidance across DFSA, ADGM FSRA regulations and Islamic finance.', img: '/images/insights/transactions.png' },
      { id: 5, name: 'Energy & Infrastructure', summary: 'Strategic advice on licensing, concession agreements, and major infrastructure initiatives.', img: '/images/insights/arbitration.png' }
    ],
    ar: [
      { id: 1, name: 'Ø§Ù„ØªÙƒÙ†ÙˆÙ„ÙˆØ¬ÙŠØ§ ÙˆØ§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹', summary: 'ØªÙ‚Ø¯ÙŠÙ… Ø§Ù„Ù…Ø´ÙˆØ±Ø© Ù„Ù„Ø´Ø±ÙƒØ§Øª Ø§Ù„Ù†Ø§Ø´Ø¦Ø© Ø³Ø±ÙŠØ¹Ø© Ø§Ù„Ù†Ù…Ùˆ ÙˆØ¹Ù…Ø§Ù„Ù‚Ø© Ø§Ù„ØªÙƒÙ†ÙˆÙ„ÙˆØ¬ÙŠØ§ Ø¨Ø´Ø£Ù† Ø§Ù„Ø§Ù…ØªØ«Ø§Ù„ ÙˆØ±Ø£Ø³ Ø§Ù„Ù…Ø§Ù„ Ø§Ù„Ø§Ø³ØªØ«Ù…Ø§Ø±ÙŠ ÙˆØ§Ù„Ù…Ù„ÙƒÙŠØ© Ø§Ù„ÙÙƒØ±ÙŠØ©.', img: '/images/insights/regulatory.png' },
      { id: 2, name: 'Ø§Ù„Ø¹Ù‚Ø§Ø±Ø§Øª ÙˆØ§Ù„Ø¶ÙŠØ§ÙØ©', summary: 'Ù…Ø³Ø§Ø¹Ø¯Ø© Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© ÙƒØ§Ù…Ù„Ø© Ù„Ù„Ø§Ø³ØªØ«Ù…Ø§Ø± Ø§Ù„Ø¹Ù‚Ø§Ø±ÙŠ ÙˆØ§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹ Ø§Ù„Ù…Ø´ØªØ±ÙƒØ© ÙˆØªØ·ÙˆÙŠØ± Ø§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹ Ø§Ù„ØªØ±ÙÙŠÙ‡ÙŠØ©.', img: '/images/insights/real_estate.png' },
      { id: 3, name: 'Ø§Ù„Ø±Ø¹Ø§ÙŠØ© Ø§Ù„ØµØ­ÙŠØ© ÙˆØ§Ù„ØµÙŠØ¯Ù„Ø©', summary: 'Ø§Ù„ØªÙˆØ¬ÙŠÙ‡ ÙÙŠ ØªØ±Ø§Ø®ÙŠØµ Ø§Ù„Ø±Ø¹Ø§ÙŠØ© Ø§Ù„ØµØ­ÙŠØ© ÙˆØ§Ù„ØªÙ†Ø¸ÙŠÙ… ÙˆØ§Ù„Ø§Ù…ØªØ«Ø§Ù„ ÙˆØ¥Ø¹Ø§Ø¯Ø© Ø§Ù„Ù‡ÙŠÙƒÙ„Ø©.', img: '/images/insights/employment.png' },
      { id: 4, name: 'Ø§Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ù…Ø§Ù„ÙŠØ©', summary: 'ØªÙˆÙÙŠØ± Ø§Ù„ØªÙˆØ¬ÙŠÙ‡ Ø§Ù„Ù‡ÙŠÙƒÙ„ÙŠ Ø¹Ø¨Ø± Ù„ÙˆØ§Ø¦Ø­ Ø³Ù„Ø·Ø© Ø¯Ø¨ÙŠ Ù„Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ù…Ø§Ù„ÙŠØ© ÙˆØ³Ù„Ø·Ø© ØªÙ†Ø¸ÙŠÙ… Ø§Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ù…Ø§Ù„ÙŠØ© ÙÙŠ Ø£Ø¨ÙˆØ¸Ø¨ÙŠ ÙˆØ§Ù„ØªÙ…ÙˆÙŠÙ„ Ø§Ù„Ø¥Ø³Ù„Ø§Ù…ÙŠ.', img: '/images/insights/transactions.png' },
      { id: 5, name: 'Ø§Ù„Ø·Ø§Ù‚Ø© ÙˆØ§Ù„Ø¨Ù†ÙŠØ© Ø§Ù„ØªØ­ØªÙŠØ©', summary: 'Ø§Ø³ØªØ´Ø§Ø±Ø§Øª Ø§Ø³ØªØ±Ø§ØªÙŠØ¬ÙŠØ© Ø¨Ø´Ø£Ù† Ø§Ù„ØªØ±Ø§Ø®ÙŠØµ ÙˆØ§ØªÙØ§Ù‚ÙŠØ§Øª Ø§Ù„Ø§Ù…ØªÙŠØ§Ø² ÙˆÙ…Ø´Ø§Ø±ÙŠØ¹ Ø§Ù„Ø¨Ù†ÙŠØ© Ø§Ù„ØªØ­ØªÙŠØ© Ø§Ù„ÙƒØ¨Ø±Ù‰.', img: '/images/insights/arbitration.png' }
    ],
    zh: [
      { id: 1, name: 'ç§‘æŠ€ä¸Žé£ŽæŠ•', summary: 'å°±åˆè§„ã€é£Žé™©æŠ•èµ„åŠçŸ¥è¯†äº§æƒä¸ºé«˜æˆé•¿åˆåˆ›ä¼ä¸šä¸Žç§‘æŠ€å·¨å¤´æä¾›å’¨è¯¢ã€‚', img: '/images/insights/regulatory.png' },
      { id: 2, name: 'æˆ¿åœ°äº§ä¸Žé…’åº—ä¸š', summary: 'ä¸ºæˆ¿åœ°äº§æŠ•èµ„ã€ç»“æž„åŒ–åˆèµ„åŠä¼‘é—²é¡¹ç›®å¼€å‘æä¾›å…¨å‘¨æœŸæ³•å¾‹ååŠ©ã€‚', img: '/images/insights/real_estate.png' },
      { id: 3, name: 'åŒ»ç–—ä¸Žåˆ¶è¯', summary: 'å¼•å¯¼åº”å¯¹åŒ»ç–—è®¸å¯ã€ç›‘ç®¡ã€åˆè§„åŠå…¬å¸é‡ç»„ã€‚', img: '/images/insights/employment.png' },
      { id: 4, name: 'é‡‘èžæœåŠ¡', summary: 'å°±è¿ªæ‹œé‡‘èžæœåŠ¡å±€ (DFSA)ã€é˜¿å¸ƒæ‰Žæ¯”å…¨çƒå¸‚åœºé‡‘èžæœåŠ¡ç›‘ç®¡å±€ (ADGM FSRA) ç›‘ç®¡åŠä¼Šæ–¯å…°é‡‘èžæä¾›ç»“æž„åŒ–æŒ‡å¯¼ã€‚', img: '/images/insights/transactions.png' },
      { id: 5, name: 'èƒ½æºä¸ŽåŸºç¡€è®¾æ–½', summary: 'å°±è®¸å¯ã€ç‰¹è®¸åè®®åŠé‡å¤§åŸºç¡€è®¾æ–½è®¡åˆ’æä¾›æˆ˜ç•¥å’¨è¯¢ã€‚', img: '/images/insights/arbitration.png' }
    ]
  }[lang] || { en: [] };

  return (
    <section className="section bg-[var(--surface)] text-[var(--text-primary)]" aria-labelledby="industry-heading">
      <div className="container">
        {(() => {
          const T = {
            en: {
              eyebrow: 'Sectors We Serve',
              title: 'Industry Expertise',
              desc: 'Complex sectors demand legal advisors who understand the operational landscape. Our lawyers possess sector-specific insight to ensure execution.'
            },
            ar: {
              eyebrow: 'Ø§Ù„Ù‚Ø·Ø§Ø¹Ø§Øª Ø§Ù„ØªÙŠ Ù†Ø®Ø¯Ù…Ù‡Ø§',
              title: 'Ø§Ù„Ø®Ø¨Ø±Ø© Ø§Ù„Ù‚Ø·Ø§Ø¹ÙŠØ© Ø§Ù„Ù…ØªØ®ØµØµØ©',
              desc: 'ØªØªØ·Ù„Ø¨ Ø§Ù„Ù‚Ø·Ø§Ø¹Ø§Øª Ø§Ù„Ù…Ø¹Ù‚Ø¯Ø© Ù…Ø³ØªØ´Ø§Ø±ÙŠÙ† Ù‚Ø§Ù†ÙˆÙ†ÙŠÙŠÙ† ÙŠÙÙ‡Ù…ÙˆÙ† Ø§Ù„Ø£Ø¹Ù…Ø§Ù„ Ø¨Ø¹Ù…Ù‚. ÙŠÙ…ØªÙ„Ùƒ Ø®Ø¨Ø±Ø§Ø¤Ù†Ø§ Ù…Ù…Ø§Ø±Ø³Ø© Ù‚Ø·Ø§Ø¹ÙŠØ© Ù…ØªØ®ØµØµØ© ØªØ¶Ù…Ù† Ø§Ù„ÙƒÙØ§Ø¡Ø© ÙˆØ§Ù„Ù†ØªØ§Ø¦Ø¬.'
            },
            zh: {
              eyebrow: 'æˆ‘ä»¬æœåŠ¡çš„è¡Œä¸š',
              title: 'è¡Œä¸šä¸“ä¸šçŸ¥è¯†',
              desc: 'å¤æ‚çš„è¡Œä¸šéœ€è¦æ·±å…¥ç†è§£è¿è¥çŽ¯å¢ƒçš„æ³•å¾‹é¡¾é—®ã€‚æˆ‘ä»¬çš„å¾‹å¸ˆå…·å¤‡ç‰¹å®šè¡Œä¸šçš„æ´žå¯ŸåŠ›ï¼Œä»¥ç¡®ä¿ç²¾å‡†æ‰§è¡Œã€‚'
            }
          }[lang] || { en: {} };
          return (
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)]" id="industry-heading">{T.title}</h2>
              <div className="divider bg-brand-gold w-12 h-[2px] mx-auto my-6"></div>
              <p className="text-[var(--text-secondary)] text-sm md:text-base leading-relaxed">{T.desc}</p>
            </div>
          );
        })()}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {industries.map((ind) => (
            <ImageRevealCard 
              key={ind.id}
              id={ind.id}
              name={ind.name}
              summary={ind.summary}
              imgUrl={ind.img}
              onClick={() => onNav('practice')}
              lang={lang}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PremiumTestimonialCarousel({ lang }) {
  const testimonials = {
    en: [
      { quote: "Lawgical Group provides institutional-grade legal counsel. Their corporate structuring advice was pivotal for our UAE market entry.", author: "Marcus Vance", role: "CEO, Vance Capital" },
      { quote: "An elite advisory experience. Their M&A team navigated a highly complex multi-jurisdictional transaction with flawless precision.", author: "Elena Rostova", role: "General Counsel, NordTech" },
      { quote: "Exceptional dispute resolution advocates. They represented us in a major international arbitration with absolute dedication and expertise.", author: "Tareq Al-Mansoori", role: "Managing Director, Gulf Trade" }
    ],
    ar: [
      { quote: "ØªÙ‚Ø¯Ù… Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ Ø§Ø³ØªØ´Ø§Ø±Ø§Øª Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø¨Ù…Ø³ØªÙˆÙ‰ Ù…Ø¤Ø³Ø³ÙŠ Ø±ÙÙŠØ¹. ÙƒØ§Ù†Øª Ù…Ø´ÙˆØ±ØªÙ‡Ù… ÙÙŠ Ù‡ÙŠÙƒÙ„Ø© Ø§Ù„Ø´Ø±ÙƒØ§Øª Ø­Ø§Ø³Ù…Ø© Ù„Ø¯Ø®ÙˆÙ„Ù†Ø§ Ø³ÙˆÙ‚ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª.", author: "Ù…Ø§Ø±ÙƒÙˆØ³ ÙØ§Ù†Ø³", role: "Ø§Ù„Ø±Ø¦ÙŠØ³ Ø§Ù„ØªÙ†ÙÙŠØ°ÙŠØŒ ÙØ§Ù†Ø³ ÙƒØ§Ø¨ÙŠØªØ§Ù„" },
      { quote: "ØªØ¬Ø±Ø¨Ø© Ø§Ø³ØªØ´Ø§Ø±ÙŠØ© Ù†Ø®Ø¨ÙˆÙŠØ©. Ù‚Ø§Ø¯ ÙØ±ÙŠÙ‚ Ø§Ù„Ø¯Ù…Ø¬ ÙˆØ§Ù„Ø§Ø³ØªØ­ÙˆØ§Ø° ØµÙÙ‚Ø© Ù…Ø¹Ù‚Ø¯Ø© Ø¹Ø§Ø¨Ø±Ø© Ù„Ù„Ø­Ø¯ÙˆØ¯ Ø¨Ø¯Ù‚Ø© Ù…ØªÙ†Ø§Ù‡ÙŠØ©.", author: "Ø¥ÙŠÙ„ÙŠÙ†Ø§ Ø±ÙˆØ³ØªÙˆÙØ§", role: "Ø§Ù„Ù…Ø³ØªØ´Ø§Ø± Ø§Ù„Ø¹Ø§Ù…ØŒ Ù†ÙˆØ±Ø¯ ØªÙŠÙƒ" },
      { quote: "Ù…Ø­Ø§Ù…ÙˆÙ† Ø§Ø³ØªØ«Ù†Ø§Ø¦ÙŠÙˆÙ† ÙÙŠ ØªØ³ÙˆÙŠØ© Ø§Ù„Ù†Ø²Ø§Ø¹Ø§Øª. Ù…Ø«Ù„ÙˆÙ†Ø§ ÙÙŠ ØªØ­ÙƒÙŠÙ… Ø¯ÙˆÙ„ÙŠ ÙƒØ¨ÙŠØ± Ø¨ØªÙØ§Ù†Ù ÙˆØ®Ø¨Ø±Ø© Ù…Ø·Ù„Ù‚Ø©.", author: "Ø·Ø§Ø±Ù‚ Ø§Ù„Ù…Ù†ØµÙˆØ±ÙŠ", role: "Ø§Ù„Ø¹Ø¶Ùˆ Ø§Ù„Ù…Ù†ØªØ¯Ø¨ØŒ ØºÙ„Ù ØªØ±ÙŠØ¯" }
    ],
    zh: [
      { quote: "Lawgical Group æä¾›äº†æœºæž„çº§çš„æ³•å¾‹é¡¾é—®æœåŠ¡ã€‚ä»–ä»¬å…³äºŽå…¬å¸æž¶æž„çš„å’¨è¯¢æ„è§å¯¹æˆ‘ä»¬è¿›å…¥é˜¿è”é…‹å¸‚åœºè‡³å…³é‡è¦ã€‚", author: "Marcus Vance", role: "é¦–å¸­æ‰§è¡Œå®˜, Vance Capital" },
      { quote: "ä¸€æ¬¡ç²¾è‹±çº§åˆ«çš„é¡¾é—®ä½“éªŒã€‚ä»–ä»¬çš„å¹¶è´­å›¢é˜Ÿä»¥å®Œç¾Žçš„ç²¾å‡†åº¦åº”å¯¹äº†é«˜åº¦å¤æ‚çš„å¤šå¸æ³•ç®¡è¾–åŒºäº¤æ˜“ã€‚", author: "Elena Rostova", role: "æ€»æ³•å¾‹é¡¾é—®, NordTech" },
      { quote: "æ°å‡ºçš„äº‰è®®è§£å†³å€¡å¯¼è€…ã€‚ä»–ä»¬ä»¥ç»å¯¹çš„æ•¬ä¸šç²¾ç¥žä¸Žä¸“ä¸šçŸ¥è¯†ä»£è¡¨æˆ‘ä»¬å‚ä¸Žäº†ä¸€é¡¹é‡å¤§çš„å›½é™…ä»²è£ã€‚", author: "Tareq Al-Mansoori", role: "å¸¸åŠ¡è‘£äº‹, Gulf Trade" }
    ]
  };

  const list = testimonials[lang] || testimonials.en;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [touchStart, setTouchStart] = useState(null);

  useEffect(() => {
    if (hovered) return;
    const timer = setInterval(() => {
      setIndex(i => (i + 1) % list.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [hovered, list]);

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!touchStart) return;
    const current = e.touches[0].clientX;
    const diff = touchStart - current;
    if (diff > 50) {
      setIndex(i => (i + 1) % list.length);
      setTouchStart(null);
    } else if (diff < -50) {
      setIndex(i => (i - 1 + list.length) % list.length);
      setTouchStart(null);
    }
  };

  return (
    <div 
      className="relative max-w-3xl mx-auto py-12 px-6 border border-[var(--color-border)] bg-[var(--background)]/60 backdrop-blur-md rounded-lg shadow-xl"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      <div className="text-center">
        <span className="text-6xl text-brand-gold font-serif opacity-30 select-none block h-8">â€œ</span>
        <blockquote className="text-lg md:text-xl font-heading text-[var(--text-primary)] italic leading-relaxed px-4 md:px-12 transition-all duration-300" style={{ minHeight: '100px' }}>
          {list[index].quote}
        </blockquote>
        <div className="mt-6">
          <div className="font-body text-brand-gold font-bold text-sm uppercase tracking-wider">{list[index].author}</div>
          <div className="font-body text-[var(--text-secondary)] text-xs mt-1">{list[index].role}</div>
        </div>
      </div>

      <div className="flex justify-center gap-4 mt-8">
        <button 
          onClick={() => setIndex(i => (i - 1 + list.length) % list.length)}
          className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:border-brand-gold text-[var(--text-secondary)] hover:text-brand-gold transition-colors"
          aria-label="Previous testimonial"
        >
          â†
        </button>
        <div className="flex items-center gap-2">
          {list.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? 'w-4 bg-brand-gold' : 'bg-white/20'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button 
          onClick={() => setIndex(i => (i + 1) % list.length)}
          className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:border-brand-gold text-[var(--text-secondary)] hover:text-brand-gold transition-colors"
          aria-label="Next testimonial"
        >
          â†’
        </button>
      </div>
    </div>
  );
}

function HomeTestimonials({ lang }) {
  return (
    <section className="section bg-[var(--background)] text-[var(--text-primary)]" aria-labelledby="testimonials-heading">
      <div className="container">
        {(() => {
          const T = {
            en: { eyebrow: 'Client Feedback', title: 'Client Testimonials' },
            ar: { eyebrow: 'Ø¢Ø±Ø§Ø¡ Ø¹Ù…Ù„Ø§Ø¦Ù†Ø§', title: 'Ø´Ù‡Ø§Ø¯Ø§Øª Ø§Ù„ØªÙ‚Ø¯ÙŠØ± ÙˆØ§Ù„ÙˆÙ„Ø§Ø¡' },
            zh: { eyebrow: 'å®¢æˆ·åé¦ˆ', title: 'å®¢æˆ·è¯è¨€' }
          }[lang] || { en: {} };
          return (
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)]" id="testimonials-heading">{T.title}</h2>
              <div className="divider bg-brand-gold w-12 h-[2px] mx-auto my-6"></div>
            </div>
          );
        })()}
        <PremiumTestimonialCarousel lang={lang} />
      </div>
    </section>
  );
}

function HomeInsights({ insights, onNav, lang }) {
  return (
    <section className="section bg-[var(--surface)] text-[var(--text-primary)]" aria-labelledby="insights-preview-heading">
      <div className="container">
        {(() => {
          const T = {
            en: { eyebrow: 'Latest Insights', title: 'From Our Lawyers', btn: 'All Insights â†’', read: 'Read Article â†’' },
            ar: { eyebrow: 'Ø¢Ø®Ø± Ø§Ù„Ù…Ø³ØªØ¬Ø¯Ø§Øª', title: 'Ù…Ù‚Ø§Ù„Ø§Øª ÙˆØªØ­Ù„ÙŠÙ„Ø§Øª Ù‚Ø§Ù†ÙˆÙ†ÙŠØ©', btn: 'Ø¬Ù…ÙŠØ¹ Ø§Ù„Ù…Ù‚Ø§Ù„Ø§Øª â†', read: 'Ø§Ù‚Ø±Ø£ Ø§Ù„Ù…Ø²ÙŠØ¯ â†' },
            zh: { eyebrow: 'æœ€æ–°èµ„è®¯', title: 'å¾‹å¸ˆè§†ç‚¹', btn: 'å…¨éƒ¨èµ„è®¯ â†’', read: 'é˜…è¯»å…¨æ–‡ â†’' }
          }[lang] || { en: {} };
          return (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
                <div>
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)]" id="insights-preview-heading" style={{ marginBottom: 0 }}>{T.title}</h2>
                </div>
                <button className="btn btn-outline-white border border-[var(--color-border)] hover:bg-[var(--color-accent-muted)] text-[var(--text-primary)] px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('insights')}>
                  {T.btn}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {insights.slice(0, 3).map(ins => {
                  const cat = lang === 'zh' ? (ins.categoryZh || ins.category) : ins.category;
                  const title = lang === 'zh' ? (ins.titleZh || ins.title) : ins.title;
                  const snippet = lang === 'zh' ? (ins.snippetZh || ins.snippet) : ins.snippet;
                  const date = lang === 'zh' ? (ins.dateZh || ins.date) : ins.date;
                  return (
                    <div key={ins.id} className="insight-card bg-[var(--background)]/60 hover:border-brand-gold border border-[var(--color-border)] rounded-lg overflow-hidden group transition-all duration-300">
                      <div className="insight-card-img h-44 bg-gradient-to-br from-brand-navy to-brand-charcoal flex items-end p-6 relative">
                        <span className="insight-category bg-brand-gold/15 text-brand-gold text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded relative z-10">{cat}</span>
                      </div>
                      <div className="insight-card-body p-6">
                        <h3 className="insight-title text-lg font-heading font-bold text-[var(--text-primary)] mb-2 group-hover:text-brand-gold transition-colors">{title}</h3>
                        <p className="insight-snippet text-[var(--text-secondary)] text-sm leading-relaxed mb-6 line-clamp-3">{snippet}</p>
                        <div className="insight-meta flex items-center justify-between text-xs text-[var(--text-secondary)]">
                          <span>{date}</span>
                          <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>{T.read}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          );
        })()}
      </div>
    </section>
  );
}

function HomeCTA({ onNav, lang }) {
  const C = {
    en: {
      eyebrow: 'Get Started',
      title: 'Ready to Discuss Your Legal Needs?',
      sub: 'Our team is ready to provide the expert legal counsel your business deserves. Let\'s start with a conversation.',
      btn1: 'Book a Consultation',
      btn2: 'Meet Our Team'
    },
    ar: {
      eyebrow: 'Ø§Ø¨Ø¯Ø£ Ø§Ù„ÙŠÙˆÙ…',
      title: 'Ù‡Ù„ Ø£Ù†Øª Ø¬Ø§Ù‡Ø² Ù„Ù…Ù†Ø§Ù‚Ø´Ø© Ø§Ø­ØªÙŠØ§Ø¬Ø§ØªÙƒ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ©ØŸ',
      sub: 'ÙØ±ÙŠÙ‚Ù†Ø§ Ù…Ø³ØªØ¹Ø¯ Ù„ØªÙ‚Ø¯ÙŠÙ… Ø§Ù„Ø§Ø³ØªØ´Ø§Ø±Ø§Øª Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø§Ù„Ù…ØªØ®ØµØµØ© Ø§Ù„ØªÙŠ ØªØ³ØªØ­Ù‚Ù‡Ø§ Ø£Ø¹Ù…Ø§Ù„Ùƒ. Ø¯Ø¹Ù†Ø§ Ù†Ø¨Ø¯Ø£ Ø¨Ù…Ø­Ø§Ø¯Ø«Ø©.',
      btn1: 'Ø§Ø­Ø¬Ø² Ø§Ø³ØªØ´Ø§Ø±Ø©',
      btn2: 'Ù‚Ø§Ø¨Ù„ ÙØ±ÙŠÙ‚Ù†Ø§'
    },
    zh: {
      eyebrow: 'å³åˆ»å¼€å§‹',
      title: 'å‡†å¤‡å¥½è®¨è®ºæ‚¨çš„æ³•å¾‹éœ€æ±‚äº†å—ï¼Ÿ',
      sub: 'æˆ‘ä»¬çš„å›¢é˜Ÿå·²å‡†å¤‡å¥½æä¾›æ‚¨ä¼ä¸šåº”å¾—çš„ä¸“å®¶çº§æ³•å¾‹æœåŠ¡ã€‚è®©æˆ‘ä»¬ä»Žä¸€æ¬¡å¯¹è¯å¼€å§‹ã€‚',
      btn1: 'é¢„çº¦å’¨è¯¢',
      btn2: 'å¼•èå›¢é˜Ÿ'
    }
  }[lang] || { en: {} };

  return (
    <section className="section bg-[var(--background)] text-[var(--text-primary)] relative overflow-hidden" aria-labelledby="cta-heading">
      <div className="hero-bg-grid absolute inset-0 opacity-20 pointer-events-none"></div>
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: CTA text & buttons */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{C.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)] mb-4" id="cta-heading">{C.title}</h2>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">{C.sub}</p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-8 py-3 font-semibold uppercase text-xs tracking-wider" onClick={() => onNav('contact')}>{C.btn1}</button>
              <button className="btn btn-outline-white border border-[var(--color-border)] hover:bg-[var(--color-accent-muted)] text-[var(--text-primary)] px-8 py-3 font-semibold uppercase text-xs tracking-wider" onClick={() => onNav('attorneys')}>{C.btn2}</button>
            </div>
          </div>
          {/* Right Column: Interactive Scales of Justice */}
          <div className="lg:col-span-5 hidden lg:flex justify-center items-center relative h-[380px]">
            <ScalesCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage({ practiceAreas, insights, onNav, lang }) {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <HeroSection onNav={onNav} lang={lang} />
      <HeroIntroductionSection onNav={onNav} lang={lang} />
      <TrustMetricsBar lang={lang} />
      <HomePracticePreview practiceAreas={practiceAreas} onNav={onNav} lang={lang} />
      <HomeAbout onNav={onNav} lang={lang} />
      <HomeIndustryExpertise lang={lang} onNav={onNav} />
      <HomeTestimonials lang={lang} />
      <HomeInsights insights={insights} onNav={onNav} lang={lang} />
      <HomeCTA onNav={onNav} lang={lang} />
    </main>
  );
}





