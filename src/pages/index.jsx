import React from 'react';
import Head from 'next/head';
import { useApp } from './_app';
import HomePage from '@/components/sections/HomePage';
import { PRACTICE_AREAS, INSIGHTS } from '@/lib/data';

export default function IndexRoute() {
  const { lang, onNav, resolvedTagline } = useApp();
  
  return (
    <>
      <Head>
        <title>Lawgical Group | Expert Legal Services – Dubai, UAE</title>
        <meta name="description" content="Lawgical Group provides strategic legal counsel for businesses across the UAE and GCC region. 16 practice areas. Dubai-based. Trusted since 2004." />
      </Head>
      <HomePage 
        practiceAreas={PRACTICE_AREAS} 
        insights={INSIGHTS} 
        onNav={onNav} 
        lang={lang} 
        tagline={resolvedTagline}
      />
    </>
  );
}
