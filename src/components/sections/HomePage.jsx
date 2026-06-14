import { PRACTICE_PREVIEWS } from '@/lib/data';
import React, { useState, useEffect, useRef } from 'react';
// Home page — premium sequential loading screen, shuffle hero, metrics, image reveal cards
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
    'قانون الشركات والتجارة',
    'الدمج والاستحواذ',
    'قانون العمل والتوظيف',
    'التقاضي التجاري',
    'قانون العقارات والملكية',
    'قانون المصارف والتمويل'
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
      years: 'نسبة النجاح',
      cases: 'الدول المشمولة',
      clients: 'العملاء المستفيدون',
      areas: 'المحترفون القانونيون'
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
    "قانون الشركات",
    "الدمج والاستحواذ",
    "التحكيم",
    "التقاضي",
    "الخدمات المصرفية والتمويل",
    "الاستشارات التنظيمية"
  ];

  const list = {
    en: phrases,
    ar: phrasesAr,
    zh: ["公司法", "并购交易", "商事仲裁", "商业诉讼", "银行与金融", "监管合规咨询"]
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
              <span className="text-[8px] opacity-40">✦</span>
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
              <span className="text-[8px] opacity-40">✦</span>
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
      eyebrow: 'LAWGICAL GROUP • DUBAI, UAE',
      cta1: 'Get Expert Advice',
      cta2: 'Explore Practice Areas',
      scroll: 'Scroll',
    },
    ar: {
      eyebrow: 'مجموعة لوجيكال • دبي، الإمارات',
      cta1: 'احجز استشارة',
      cta2: 'استكشف مجالاتنا',
      scroll: 'تمرير',
    },
    zh: {
      eyebrow: 'LAWGICAL GROUP • 阿联酋迪拜',
      cta1: '获取专家建议',
      cta2: '探索专业领域',
      scroll: '滚动',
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
          ref={(el) => { if (el) { el.defaultMuted = true; el.muted = true; } }}
          style={{ zIndex: 0 }}
        >
          <source src="/videos/hero/lawgical-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-video-overlay absolute inset-0" style={{ zIndex: 1 }}></div>
      </div>

      {/* Content Container — h-[calc(100vh-72px)] accounts for .hero's padding-top:72px so the section stays exactly 100vh tall */}
      <div className="container relative z-10 h-[calc(100vh-72px)] flex flex-col justify-between pt-6 pb-20">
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
      eyebrow: 'حول مجموعة لوجيكال',
      title1: 'توجيه مسارك الاستراتيجي.',
      title2: 'تقديم التميز القانوني.',
      sub: 'مجموعة لوجيكال تُرشد الشركات والمستثمرين في الإمارات عبر المعاملات المعقدة والشؤون التنظيمية بخبرة ودقة.'
    },
    zh: {
      eyebrow: '关于 Lawgical Group',
      title1: '引领您的战略航向。',
      title2: '交付卓越法律服务。',
      sub: 'Lawgical Group 凭借专业知识与精准执行，引导阿联酋企业和投资者应对复杂的交易与监管事务。'
    }
  }[lang] || { en: {} };

  return (
    <section className="section bg-[var(--background)] text-[var(--text-primary)] relative overflow-hidden" style={{ paddingBottom: 64 }} aria-labelledby="intro-heading">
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
          {lang === 'ar' ? 'عرض التفاصيل ←' : 'Learn More →'}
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
            en: { eyebrow: 'Our Expertise', title: 'Core Practice Areas', btn: 'All 16 Practice Areas →' },
            ar: { eyebrow: 'مجالات خبرتنا', title: 'مجالات الممارسة الأساسية', btn: 'جميع مجالات الممارسة الـ 16 ←' },
            zh: { eyebrow: '我们的专业领域', title: '核心业务领域', btn: '全部 16 个业务领域 →' }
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
      eyebrow: 'حول مجموعة لوجيكال',
      title: 'شركاء قانونيون موثوقون منذ عام 2004',
      p1: 'مجموعة لوجيكال هي شركة محاماة رائدة للشركات مقرها دبي، تقدم حلولاً قانونية استراتيجية للشركات العاملة في الإمارات ومنطقة الخليج. نحن نجمع بين المحامين ذوي الخبرة والمعرفة المحلية العميقة والكفاءة الدولية.',
      p2: 'نهجنا المتمحور حول العميل يعني أننا نستثمر الوقت في فهم أهداف عملك قبل وضع استراتيجيات قانونية مصممة خصيصًا لتلبية احتياجاتك الخاصة والواقع التجاري.',
      cta1: 'قصتنا',
      cta2: 'فريقنا',
      quote: '"تقديم حلول مصممة تحمي مصالح عملائنا وتمكنهم من النمو في جميع أنحاء المنطقة."',
      board: 'مجلس الإدارة'
    },
    zh: {
      eyebrow: '关于 Lawgical Group',
      title: '自 2004 年起值得信赖的法律伙伴',
      p1: 'Lawgical Group 是总部位于迪拜的一流公司法律事务所，为阿联酋及海合会 (GCC) 地区运营的企业提供战略法律解决方案。我们凝聚了兼具深厚本土认知与国际专业视角的资深律师团队。',
      p2: '我们以客户为中心，在制定切合您具体需求与商业实际的法律策略之前，致力于深入理解您的业务目标。',
      cta1: '我们的故事',
      cta2: '引荐团队',
      quote: '“提供定制化解决方案，保护客户利益并助力其在区域内蓬勃发展。”',
      board: '董事会'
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
      { id: 1, name: 'التكنولوجيا والمشاريع', summary: 'تقديم المشورة للشركات الناشئة سريعة النمو وعمالقة التكنولوجيا بشأن الامتثال ورأس المال الاستثماري والملكية الفكرية.', img: '/images/insights/regulatory.png' },
      { id: 2, name: 'العقارات والضيافة', summary: 'مساعدة قانونية كاملة للاستثمار العقاري والمشاريع المشتركة وتطوير المشاريع الترفيهية.', img: '/images/insights/real_estate.png' },
      { id: 3, name: 'الرعاية الصحية والصيدلة', summary: 'التوجيه في تراخيص الرعاية الصحية والتنظيم والامتثال وإعادة الهيكلة.', img: '/images/insights/employment.png' },
      { id: 4, name: 'الخدمات المالية', summary: 'توفير التوجيه الهيكلي عبر لوائح سلطة دبي للخدمات المالية وسلطة تنظيم الخدمات المالية في أبوظبي والتمويل الإسلامي.', img: '/images/insights/transactions.png' },
      { id: 5, name: 'الطاقة والبنية التحتية', summary: 'استشارات استراتيجية بشأن التراخيص واتفاقيات الامتياز ومشاريع البنية التحتية الكبرى.', img: '/images/insights/arbitration.png' }
    ],
    zh: [
      { id: 1, name: '科技与风投', summary: '就合规、风险投资及知识产权为高成长初创企业与科技巨头提供咨询。', img: '/images/insights/regulatory.png' },
      { id: 2, name: '房地产与酒店业', summary: '为房地产投资、结构化合资及休闲项目开发提供全周期法律协助。', img: '/images/insights/real_estate.png' },
      { id: 3, name: '医疗与制药', summary: '引导应对医疗许可、监管、合规及公司重组。', img: '/images/insights/employment.png' },
      { id: 4, name: '金融服务', summary: '就迪拜金融服务局 (DFSA)、阿布扎比全球市场金融服务监管局 (ADGM FSRA) 监管及伊斯兰金融提供结构化指导。', img: '/images/insights/transactions.png' },
      { id: 5, name: '能源与基础设施', summary: '就许可、特许协议及重大基础设施计划提供战略咨询。', img: '/images/insights/arbitration.png' }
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
              eyebrow: 'القطاعات التي نخدمها',
              title: 'الخبرة القطاعية المتخصصة',
              desc: 'تتطلب القطاعات المعقدة مستشارين قانونيين يفهمون الأعمال بعمق. يمتلك خبراؤنا ممارسة قطاعية متخصصة تضمن الكفاءة والنتائج.'
            },
            zh: {
              eyebrow: '我们服务的行业',
              title: '行业专业知识',
              desc: '复杂的行业需要深入理解运营环境的法律顾问。我们的律师具备特定行业的洞察力，以确保精准执行。'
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
      { quote: "تقدم مجموعة لوجيكال استشارات قانونية بمستوى مؤسسي رفيع. كانت مشورتهم في هيكلة الشركات حاسمة لدخولنا سوق الإمارات.", author: "ماركوس فانس", role: "الرئيس التنفيذي، فانس كابيتال" },
      { quote: "تجربة استشارية نخبوية. قاد فريق الدمج والاستحواذ صفقة معقدة عابرة للحدود بدقة متناهية.", author: "إيلينا روستوفا", role: "المستشار العام، نورد تيك" },
      { quote: "محامون استثنائيون في تسوية النزاعات. مثلونا في تحكيم دولي كبير بتفانٍ وخبرة مطلقة.", author: "طارق المنصوري", role: "العضو المنتدب، غلف تريد" }
    ],
    zh: [
      { quote: "Lawgical Group 提供了机构级的法律顾问服务。他们关于公司架构的咨询意见对我们进入阿联酋市场至关重要。", author: "Marcus Vance", role: "首席执行官, Vance Capital" },
      { quote: "一次精英级别的顾问体验。他们的并购团队以完美的精准度应对了高度复杂的多司法管辖区交易。", author: "Elena Rostova", role: "总法律顾问, NordTech" },
      { quote: "杰出的争议解决倡导者。他们以绝对的敬业精神与专业知识代表我们参与了一项重大的国际仲裁。", author: "Tareq Al-Mansoori", role: "常务董事, Gulf Trade" }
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
        <span className="text-6xl text-brand-gold font-serif opacity-30 select-none block h-8">“</span>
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
          ←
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
          →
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
            ar: { eyebrow: 'آراء عملائنا', title: 'شهادات التقدير والولاء' },
            zh: { eyebrow: '客户反馈', title: '客户证言' }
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

const INSIGHT_IMAGES = {
  'Corporate Law': '/images/insights/corporate_law.png',
  'Transactions': '/images/insights/transactions.png',
  'Employment': '/images/insights/employment.png',
  'Regulatory': '/images/insights/regulatory.png',
  'Arbitration': '/images/insights/arbitration.png',
  'Real Estate': '/images/insights/real_estate.png'
};

function HomeInsights({ insights, onNav, lang }) {
  return (
    <section className="section bg-[var(--surface)] text-[var(--text-primary)]" aria-labelledby="insights-preview-heading">
      <div className="container">
        {(() => {
          const T = {
            en: { eyebrow: 'Latest Insights', title: 'From Our Lawyers', btn: 'All Insights →', read: 'Read Article →' },
            ar: { eyebrow: 'آخر المستجدات', title: 'مقالات وتحليلات قانونية', btn: 'جميع المقالات ←', read: 'اقرأ المزيد ←' },
            zh: { eyebrow: '最新资讯', title: '律师视点', btn: '全部资讯 →', read: '阅读全文 →' }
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
                      <div className="insight-card-img h-44 overflow-hidden relative">
                        <img src={INSIGHT_IMAGES[ins.category] || INSIGHT_IMAGES['Corporate Law']} alt="" className="insight-card-img-bg" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-card)] via-transparent to-transparent opacity-90 z-0"></div>
                        <span className="insight-category bg-brand-gold/15 text-brand-gold text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded absolute bottom-6 left-6 z-10">{cat}</span>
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
      eyebrow: 'ابدأ اليوم',
      title: 'هل أنت جاهز لمناقشة احتياجاتك القانونية؟',
      sub: 'فريقنا مستعد لتقديم الاستشارات القانونية المتخصصة التي تستحقها أعمالك. دعنا نبدأ بمحادثة.',
      btn1: 'احجز استشارة',
      btn2: 'قابل فريقنا'
    },
    zh: {
      eyebrow: '即刻开始',
      title: '准备好讨论您的法律需求了吗？',
      sub: '我们的团队已准备好提供您企业应得的专家级法律服务。让我们从一次对话开始。',
      btn1: '预约咨询',
      btn2: '引荐团队'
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
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); e.target.setAttribute('data-visible', 'true'); }),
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





