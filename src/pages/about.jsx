import React from 'react';
import Head from 'next/head';
import { useApp } from './_app';
import AboutPage from '@/components/sections/AboutPage';
import { ATTORNEYS } from '@/lib/data';

export default function AboutRoute() {
  const { lang, onNav } = useApp();
  
  return (
    <>
      <Head>
        <title>About Us | Lawgical Group – 20 Years of Legal Excellence</title>
        <meta name="description" content="From a boutique Dubai practice to a trusted adviser for businesses across the UAE and GCC - learn about our journey, values, and expert team." />
      </Head>
      <AboutPage 
        attorneys={ATTORNEYS} 
        onNav={onNav} 
        lang={lang}
      />
    </>
  );
}
