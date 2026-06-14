import React, { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import '@/styles/globals.css';

import Nav from '@/components/sections/Nav';
import Footer from '@/components/sections/Footer';
import PageDots from '@/components/ui/PageDots';
import StickyCTA from '@/components/ui/StickyCTA';
import GavelCursor from '@/components/ui/GavelCursor';
import LoadingScreen from '@/components/ui/LoadingScreen';
import { TweaksPanel, TweakSection, TweakRadio, TweakToggle } from '@/components/ui/TweaksPanel';
import { TAGLINES } from '@/lib/data';

const AppContext = createContext();

export function useApp() {
  return useContext(AppContext);
}

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState('editorial');
  const [tagline, setTagline] = useState('A');
  const [lightMode, setLightMode] = useState(false);
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [siteLoading, setSiteLoading] = useState(true);
  
  const [transitionProgress, setTransitionProgress] = useState(0);
  const [transitionState, setTransitionState] = useState('idle'); // 'idle', 'exiting', 'entering'

  // Dynamic route translation to key
  const routeToKey = {
    '/': 'home',
    '/about': 'about',
    '/practice': 'practice',
    '/clients': 'clients',
    '/csr': 'csr',
    '/lla': 'lla',
    '/insights': 'insights',
    '/attorneys': 'attorneys',
    '/careers': 'careers',
    '/contact': 'contact'
  };
  
  const activePage = routeToKey[router.pathname] || 'home';

  const onNav = useCallback((page) => {
    const routeMap = {
      home: '/',
      about: '/about',
      practice: '/practice',
      clients: '/clients',
      csr: '/csr',
      lla: '/lla',
      insights: '/insights',
      attorneys: '/attorneys',
      careers: '/careers',
      contact: '/contact'
    };
    const path = routeMap[page] || '/';
    if (router.pathname !== path) {
      router.push(path);
    }
  }, [router]);

  // Handle route transitions
  useEffect(() => {
    let progressInterval;
    
    const handleStart = () => {
      setTransitionState('exiting');
      setTransitionProgress(30);
      let prog = 30;
      progressInterval = setInterval(() => {
        prog = Math.min(prog + 15, 90);
        setTransitionProgress(prog);
      }, 50);
    };

    const handleComplete = () => {
      clearInterval(progressInterval);
      setTransitionProgress(100);
      setTransitionState('entering');
      
      const timer = setTimeout(() => {
        setTransitionState('idle');
        setTransitionProgress(0);
      }, 350);
      return () => clearTimeout(timer);
    };

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleComplete);

    return () => {
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('routeChangeError', handleComplete);
      clearInterval(progressInterval);
    };
  }, [router]);

  // Apply theme settings to document element
  useEffect(() => {
    const themeMap = { editorial: '', geometric: 'theme-geometric' };
    const classes = [themeMap[theme] || '', lightMode ? 'light-mode' : ''].filter(Boolean).join(' ');
    document.documentElement.className = classes;
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang === 'ar' ? 'ar' : (lang === 'zh' ? 'zh' : 'en'));
  }, [theme, lang, lightMode]);

  const resolvedTagline = (TAGLINES[lang] || TAGLINES.en)[tagline] || TAGLINES.en.A;

  return (
    <AppContext.Provider value={{
      lang,
      setLang,
      theme,
      setTheme,
      tagline,
      setTagline,
      lightMode,
      setLightMode,
      cursorEnabled,
      setCursorEnabled,
      onNav,
      resolvedTagline
    }}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#163650" />
        <title>Lawgical Group | Expert Legal Services – Dubai, UAE</title>
      </Head>

      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {siteLoading && (
          <LoadingScreen
            lang={lang}
            onComplete={() => setSiteLoading(false)}
          />
        )}

        {transitionProgress > 0 && (
          <div 
            className="route-progress-line" 
            style={{ width: `${transitionProgress}%`, opacity: transitionProgress === 100 ? 0 : 1 }}
          />
        )}
        
        <Nav
          activePage={activePage}
          onNav={onNav}
          lang={lang}
          onLangToggle={() => setLang(l => l === 'en' ? 'ar' : 'en')}
          onLangChange={(l) => setLang(l)}
          lightMode={lightMode}
          onLightToggle={() => setLightMode(m => !m)}
        />

        <div className={`page-transition-container ${transitionState}`} style={{ flex: 1 }}>
          <Component {...pageProps} />
        </div>

        <Footer 
          onNav={onNav} 
          lang={lang} 
          cursorEnabled={cursorEnabled} 
          onCursorToggle={() => setCursorEnabled(c => !c)} 
        />
        <PageDots activePage={activePage} onNav={onNav} />
        <StickyCTA onNav={onNav} />
        {cursorEnabled && <GavelCursor />}

        <TweaksPanel>
          <TweakSection label="Template Variation" />
          <TweakRadio
            label="Style"
            value={theme}
            options={['editorial', 'geometric']}
            onChange={v => setTheme(v)}
          />
          <TweakSection label="Hero Tagline" />
          <TweakRadio
            label="Tagline"
            value={tagline}
            options={['A', 'B', 'C']}
            onChange={v => setTagline(v)}
          />
          <TweakSection label="Accessibility" />
          <TweakToggle
            label="Gavel Cursor"
            value={cursorEnabled}
            onChange={setCursorEnabled}
          />
        </TweaksPanel>
      </div>
    </AppContext.Provider>
  );
}
