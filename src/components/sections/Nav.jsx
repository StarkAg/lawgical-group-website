'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { 
  PRACTICE_AREAS, 
  ATTORNEYS, 
  INSIGHTS, 
  NAV_LABELS, 
  NAV_LINK_DEFS, 
  MEGA_PRACTICES, 
  PRACTICE_PREVIEWS 
} from '@/lib/data';

function IconSearch() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function IconSun() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function IconMoon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

function MegaMenu({ isOpen, onClose, onNav, lang }) {
  const [hoveredAbbr, setHoveredAbbr] = useState('CC');

  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  const activeLang = lang === 'zh' ? 'zh' : (lang === 'ar' ? 'ar' : 'en');
  const preview = PRACTICE_PREVIEWS[hoveredAbbr] || PRACTICE_PREVIEWS.CC;

  return (
    <>
      {isOpen && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 898 }}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <div
        className={`mega-menu ${isOpen ? 'open' : ''} border-b border-brand-gold/15 bg-[var(--background)]/95 backdrop-blur-md`}
        role="dialog"
        aria-label="Practice Areas menu"
        aria-hidden={!isOpen}
        style={{ top: '60px' }} // Positioned below the shrinking nav
      >
        <div className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left featured column (Bilingual dynamic preview) */}
            <div className="lg:col-span-4 border-r border-[var(--color-border)] pr-8 hidden lg:flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-widest block mb-4">
                  {lang === 'ar' ? 'تفاصيل مجال الممارسة' : 'Practice Specialty Details'}
                </span>
                <div>
                  <h4 className="text-lg font-heading font-bold text-[var(--text-primary)] mb-2">{preview.name[activeLang]}</h4>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4">{preview.desc[activeLang]}</p>
                  
                  <div className="mb-4">
                    <span className="text-[9px] font-bold text-brand-gold uppercase tracking-widest block mb-2">
                      {lang === 'ar' ? 'مجالات التركيز الرئيسية:' : 'Key Focus Areas:'}
                    </span>
                    <ul className="list-disc pl-4 text-xs text-[var(--text-secondary)] space-y-1">
                      {preview.services[activeLang].map(s => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Lead Attorney Profile Snippet */}
              <div className="border border-[var(--color-border)] bg-[var(--surface)]/80 p-3 rounded flex items-center gap-3">
                <img 
                  src={preview.image} 
                  alt={preview.attorney[activeLang]} 
                  className="w-10 h-10 rounded-full object-cover border border-brand-gold/30"
                />
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)]">{preview.attorney[activeLang]}</div>
                  <div className="text-[10px] text-brand-gold">{preview.role[activeLang]}</div>
                  <div className="text-[9px] text-[var(--text-secondary)] mt-0.5">
                    {lang === 'ar' ? 'المستشار الرائد للقطاع' : 'Sector Lead Counsel'}
                  </div>
                </div>
              </div>
            </div>

            {/* Right link grid */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-widest block mb-4">
                  {lang === 'ar' ? 'مجالات الخبرة القانونية' : 'Our Practice Areas'}
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                  {MEGA_PRACTICES.map(p => (
                    <div
                      key={p.name}
                      className="flex items-center gap-3 py-2 px-3 hover:bg-[var(--color-accent-muted)] rounded border-l-2 border-transparent hover:border-brand-gold cursor-pointer transition-all duration-200"
                      onClick={() => { onNav('practice'); onClose(); }}
                      onMouseEnter={() => setHoveredAbbr(p.abbr)}
                      role="button"
                      tabIndex={isOpen ? 0 : -1}
                    >
                      <span className="text-[10px] font-body font-bold text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded w-8 text-center">{p.abbr}</span>
                      <span className="text-xs font-body text-[var(--text-secondary)] hover:text-[var(--text-primary)]">{PRACTICE_PREVIEWS[p.abbr]?.name[activeLang] || p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-4 border-t border-[var(--color-border)] flex justify-between items-center flex-wrap gap-4 text-xs">
            <span className="text-[var(--text-secondary)]">
              {lang === 'ar'
                ? '16 مجالاً قانونياً متخصصاً في الإمارات ومنطقة الخليج'
                : '16 specialised practice areas — UAE & GCC'}
            </span>
            <button
              className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-6 py-2 text-xs font-semibold uppercase tracking-wider"
              onClick={() => { onNav('practice'); onClose(); }}
              tabIndex={isOpen ? 0 : -1}
            >
              {lang === 'ar' ? 'جميع المجالات ←' : 'View All Areas →'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Nav({ activePage, onNav, lang, onLangToggle, onLangChange, lightMode, onLightToggle }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const T = NAV_LABELS[lang] || NAV_LABELS.en;

  const matchedPractices = searchQuery.trim() ? PRACTICE_AREAS.filter(p => {
    const preview = PRACTICE_PREVIEWS[p.abbr] || {};
    const nameEn = (preview.name?.en || p.name || '').toLowerCase();
    const nameAr = (preview.name?.ar || '').toLowerCase();
    const nameZh = (preview.name?.zh || '').toLowerCase();
    const q = searchQuery.toLowerCase();
    return nameEn.includes(q) || nameAr.includes(q) || nameZh.includes(q) || p.abbr.toLowerCase().includes(q);
  }) : [];

  const matchedAttorneys = searchQuery.trim() ? ATTORNEYS.filter(a => {
    const nameEn = (a.name || '').toLowerCase();
    const nameZh = (a.nameZh || '').toLowerCase();
    const practiceEn = (a.practice || '').toLowerCase();
    const practiceZh = (a.practiceZh || '').toLowerCase();
    const q = searchQuery.toLowerCase();
    return nameEn.includes(q) || nameZh.includes(q) || practiceEn.includes(q) || practiceZh.includes(q);
  }) : [];

  const matchedInsights = searchQuery.trim() ? INSIGHTS.filter(ins => {
    const titleEn = (ins.title || '').toLowerCase();
    const titleZh = (ins.titleZh || '').toLowerCase();
    const snippetEn = (ins.snippet || '').toLowerCase();
    const snippetZh = (ins.snippetZh || '').toLowerCase();
    const q = searchQuery.toLowerCase();
    return titleEn.includes(q) || titleZh.includes(q) || snippetEn.includes(q) || snippetZh.includes(q);
  }) : [];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function goTo(key) {
    onNav(key);
    setMobileOpen(false);
    setMegaOpen(false);
  }

  function handleLinkClick(link) {
    if (link.hasMega) {
      setMegaOpen(o => !o);
    } else {
      goTo(link.key);
    }
  }

  return (
    <>
      <nav
        className={`nav fixed top-0 left-0 right-0 z-[900] transition-all duration-300 ${scrolled ? 'scrolled bg-[var(--background)]/95 shadow-lg border-b border-brand-gold/15' : 'bg-[var(--background)]/85'}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div 
          className="nav-inner flex items-center justify-between px-6 max-w-7xl mx-auto gap-4"
          style={{ height: scrolled ? '60px' : '72px', transition: 'height 0.3s ease-in-out' }}
        >
          {/* Logo */}
          <div
            className="nav-logo-wrap flex items-center gap-3 cursor-pointer"
            onClick={() => goTo('home')}
            role="button"
            aria-label="Lawgical Group — Home"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && goTo('home')}
          >
            <img src="/images/logos/logo.png" alt="Lawgical Group Logo" className="h-10 w-auto" />
            <div className="nav-logo-text text-[var(--text-primary)] font-heading font-bold text-lg hidden sm:block">Lawgical Group</div>
          </div>

          {/* Desktop links */}
          <ul className="nav-links flex items-center gap-1 list-none m-0 p-0" role="list">
            {NAV_LINK_DEFS.map(l => (
              <li key={l.key}>
                <span
                  className={`nav-link text-xs font-semibold uppercase tracking-wider px-3 py-2 rounded hover:bg-[var(--color-accent-muted)] cursor-pointer text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors ${((activePage === l.key || (l.hasMega && megaOpen)) ? 'active text-brand-gold' : '')}`}
                  onClick={() => handleLinkClick(l)}
                  role="button"
                  tabIndex={0}
                  aria-haspopup={l.hasMega ? 'dialog' : undefined}
                  aria-expanded={l.hasMega ? megaOpen : undefined}
                  onKeyDown={e => e.key === 'Enter' && handleLinkClick(l)}
                >
                  {T[l.labelKey]}
                  {l.hasMega && (
                    <span className="ml-1 text-[8px] opacity-60" aria-hidden="true">▾</span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          {/* Right-side actions */}
          <div className="nav-right flex items-center gap-2">
            <button 
              className="nav-icon-btn text-[var(--text-secondary)] hover:text-brand-gold p-2 hover:bg-[var(--color-accent-muted)] rounded transition-colors" 
              onClick={() => setSearchOpen(true)}
              aria-label="Search" 
              title="Search"
            >
              <IconSearch />
            </button>
            <button
              className="nav-icon-btn text-[var(--text-secondary)] hover:text-brand-gold p-2 hover:bg-[var(--color-accent-muted)] rounded transition-colors"
              onClick={onLightToggle}
              aria-label={lightMode ? 'Switch to dark mode' : 'Switch to light mode'}
              title={lightMode ? 'Dark mode' : 'Light mode'}
            >
              {lightMode ? <IconMoon /> : <IconSun />}
            </button>
            <div className="flex items-center gap-1.5 text-[11px] font-bold border border-[var(--color-border)] px-2.5 py-1 rounded">
              <span className={`cursor-pointer transition-colors ${lang === 'en' ? 'text-brand-gold' : 'text-[var(--text-secondary)] hover:text-brand-gold'}`} onClick={() => onLangChange('en')}>EN</span>
              <span className="text-[var(--color-border)] opacity-30">|</span>
              <span className={`cursor-pointer transition-colors ${lang === 'ar' ? 'text-brand-gold' : 'text-[var(--text-secondary)] hover:text-brand-gold'}`} onClick={() => onLangChange('ar')}>AR</span>
              <span className="text-[var(--color-border)] opacity-30">|</span>
              <span className={`cursor-pointer transition-colors ${lang === 'zh' ? 'text-brand-gold' : 'text-[var(--text-secondary)] hover:text-brand-gold'}`} onClick={() => onLangChange('zh')}>中文</span>
            </div>
            <button
              className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-5 py-2 font-semibold text-xs rounded uppercase tracking-wider hidden md:block"
              onClick={() => goTo('contact')}
            >{T.book}</button>
            <button
              className={`nav-hamburger p-2 bg-transparent border-0 cursor-pointer flex md:hidden flex-col gap-1.5 ${mobileOpen ? 'open' : ''}`}
              onClick={() => setMobileOpen(o => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <span className="w-6 h-[1.5px] bg-brand-ivory block transition-all"></span>
              <span className="w-6 h-[1.5px] bg-brand-ivory block transition-all"></span>
              <span className="w-6 h-[1.5px] bg-brand-ivory block transition-all"></span>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`nav-mobile-menu bg-[var(--background)]/95 border-b border-[var(--color-border)] overflow-hidden transition-all max-h-0 ${mobileOpen ? 'max-h-[500px] border-b border-brand-gold/15' : ''}`} aria-hidden={!mobileOpen}>
          {NAV_LINK_DEFS.map(l => (
            <span
              key={l.key}
              className="nav-mobile-link block py-4 px-6 text-[var(--text-secondary)] hover:text-brand-gold hover:bg-[var(--color-accent-muted)] cursor-pointer text-sm font-semibold uppercase tracking-wider transition-colors border-b border-[var(--color-border)]"
              onClick={() => goTo(l.key)}
              role="button"
              tabIndex={mobileOpen ? 0 : -1}
            >{T[l.labelKey]}</span>
          ))}
          <div className="py-4 px-6 flex gap-4 items-center flex-wrap">
            <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-6 py-2.5 font-semibold text-xs uppercase tracking-wider rounded" onClick={() => goTo('contact')}>{T.book}</button>
            <div className="flex items-center gap-2 text-xs font-bold border border-[var(--color-border)] px-3 py-1.5 rounded text-[var(--text-secondary)]">
              <span className={`cursor-pointer ${lang === 'en' ? 'text-brand-gold' : ''}`} onClick={() => onLangChange('en')}>EN</span>
              <span className="opacity-30">|</span>
              <span className={`cursor-pointer ${lang === 'ar' ? 'text-brand-gold' : ''}`} onClick={() => onLangChange('ar')}>AR</span>
              <span className="opacity-30">|</span>
              <span className={`cursor-pointer ${lang === 'zh' ? 'text-brand-gold' : ''}`} onClick={() => onLangChange('zh')}>中文</span>
            </div>
          </div>
        </div>
      </nav>

      <MegaMenu
        isOpen={megaOpen}
        onClose={() => setMegaOpen(false)}
        onNav={goTo}
        lang={lang}
      />

      {/* Search Overlay */}
      {searchOpen && (
        <div className="search-overlay fixed inset-0 bg-[var(--color-bg)]/95 backdrop-blur-md z-[1100] flex flex-col items-center justify-start pt-24 px-6 animate-fade-in" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          {/* Close button */}
          <button 
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[var(--text-secondary)] hover:bg-brand-gold hover:text-brand-navy transition-colors text-xl font-bold cursor-pointer"
            onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
            aria-label={T.searchClose}
          >
            ✕
          </button>
          
          <div className="w-full max-w-2xl flex flex-col gap-6">
            <h2 className="text-brand-gold text-xs uppercase tracking-widest block text-center">
              {lang === 'ar' ? 'البحث الذكي' : (lang === 'zh' ? '智能搜索' : 'SMART SEARCH')}
            </h2>
            <div className="relative w-full border-b-2 border-brand-gold/60 focus-within:border-brand-gold transition-colors py-2 flex items-center">
              <span className="text-brand-gold/60 mr-3 text-xl"><IconSearch /></span>
              <input
                type="text"
                autoFocus
                className="w-full bg-transparent text-xl font-heading text-brand-ivory outline-none placeholder-brand-slate/40 border-0 focus:ring-0 focus:border-0"
                placeholder={T.searchPlaceholder}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            
            {searchQuery.trim().length > 0 && (
              <div className="search-results-container flex flex-col gap-6 overflow-y-auto max-h-[60vh] mt-4 pr-2 select-text text-left">
                {/* Practice Area Results */}
                {matchedPractices.length > 0 && (
                  <div>
                    <h3 className="text-[10px] uppercase tracking-wider text-brand-gold font-bold mb-2 border-b border-[var(--color-border)] pb-1">
                      {T.searchPractices}
                    </h3>
                    <div className="flex flex-col gap-2">
                      {matchedPractices.map(p => {
                        const preview = PRACTICE_PREVIEWS[p.abbr] || {};
                        const activeLang = lang === 'zh' ? 'zh' : (lang === 'ar' ? 'ar' : 'en');
                        const displayName = preview.name?.[activeLang] || p.name;
                        return (
                          <div
                            key={p.id}
                            className="p-3 bg-[var(--color-bg-card)]/40 hover:bg-[var(--color-accent-muted)] border border-[var(--color-border)] hover:border-brand-gold/45 rounded transition-all cursor-pointer flex justify-between items-center"
                            onClick={() => {
                              goTo('practice');
                              setSearchOpen(false);
                              setSearchQuery('');
                            }}
                          >
                            <span className="text-xs text-[var(--text-primary)] font-semibold">{displayName}</span>
                            <span className="text-[9px] uppercase tracking-wider text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded">{p.abbr}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                
                {/* Attorney Results */}
                {matchedAttorneys.length > 0 && (
                  <div>
                    <h3 className="text-[10px] uppercase tracking-wider text-brand-gold font-bold mb-2 border-b border-[var(--color-border)] pb-1">
                      {T.searchAttorneys}
                    </h3>
                    <div className="flex flex-col gap-2">
                      {matchedAttorneys.map(a => {
                        const activeLang = lang === 'zh' ? 'zh' : (lang === 'ar' ? 'ar' : 'en');
                        const displayName = activeLang === 'zh' ? (a.nameZh || a.name) : a.name;
                        const displayPrac = activeLang === 'zh' ? (a.practiceZh || a.practice) : a.practice;
                        return (
                          <div
                            key={a.id}
                            className="p-3 bg-[var(--color-bg-card)]/40 hover:bg-[var(--color-accent-muted)] border border-[var(--color-border)] hover:border-brand-gold/45 rounded transition-all cursor-pointer flex items-center gap-3"
                            onClick={() => {
                              goTo('attorneys');
                              setSearchOpen(false);
                              setSearchQuery('');
                            }}
                          >
                            {a.image ? (
                              <img src={a.image} alt={displayName} className="w-8 h-8 rounded-full object-cover border border-brand-gold/20" />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center font-bold text-brand-gold text-xs">{a.initials}</div>
                            )}
                            <div>
                              <div className="text-xs text-[var(--text-primary)] font-semibold">{displayName}</div>
                              <div className="text-[10px] text-brand-gold">{displayPrac}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                
                {/* Insight Results */}
                {matchedInsights.length > 0 && (
                  <div>
                    <h3 className="text-[10px] uppercase tracking-wider text-brand-gold font-bold mb-2 border-b border-[var(--color-border)] pb-1">
                      {T.searchInsights}
                    </h3>
                    <div className="flex flex-col gap-2">
                      {matchedInsights.map(ins => {
                        const activeLang = lang === 'zh' ? 'zh' : (lang === 'ar' ? 'ar' : 'en');
                        const displayTitle = activeLang === 'zh' ? (ins.titleZh || ins.title) : (lang === 'ar' ? (ins.titleAr || ins.title) : ins.title);
                        const displayCat = activeLang === 'zh' ? (ins.categoryZh || ins.category) : (lang === 'ar' ? (ins.categoryAr || ins.category) : ins.category);
                        return (
                          <div
                            key={ins.id}
                            className="p-3 bg-[var(--color-bg-card)]/40 hover:bg-[var(--color-accent-muted)] border border-[var(--color-border)] hover:border-brand-gold/45 rounded transition-all cursor-pointer"
                            onClick={() => {
                              goTo('insights');
                              setSearchOpen(false);
                              setSearchQuery('');
                            }}
                          >
                            <span className="text-[9px] uppercase tracking-wider text-brand-gold/80 block mb-1">{displayCat}</span>
                            <span className="text-xs text-[var(--text-primary)] font-semibold block leading-tight">{displayTitle}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                
                {matchedPractices.length === 0 && matchedAttorneys.length === 0 && matchedInsights.length === 0 && (
                  <div className="text-center py-12 text-sm text-[var(--text-secondary)]">
                    {T.searchNoResults} <strong className="text-brand-gold">"{searchQuery}"</strong>
                  </div>
                )}
              </div>
            )}
            
            {/* Quick Suggestions / Help */}
            {searchQuery.trim().length === 0 && (
              <div className="flex flex-col gap-3 mt-4 text-center">
                <span className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  {lang === 'ar' ? 'اقتراحات البحث:' : (lang === 'zh' ? '热门搜索词:' : 'SUGGESTED SEARCHES')}
                </span>
                <div className="flex flex-wrap justify-center gap-2">
                  {['M&A', 'Corporate', 'Litigation', 'Real Estate', 'Arbitration', 'Essa Al Nuaimi', 'Kishore Mulani'].map(tag => (
                    <button
                      key={tag}
                      type="button"
                      className="px-3 py-1 bg-white/5 hover:bg-brand-gold/15 hover:text-brand-gold border border-[var(--color-border)] text-xs rounded-full transition-all text-[var(--text-secondary)] cursor-pointer"
                      onClick={() => setSearchQuery(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
