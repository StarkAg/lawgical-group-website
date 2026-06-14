import React from 'react';
import Head from 'next/head';
import { useApp } from './_app';
import LLAPage from '@/components/sections/LLAPage';

export default function LLARoute() {
  const { lang } = useApp();
  
  return (
    <>
      <Head>
        <title>Lawgical Lawyers Alliance (LLA) | Global Networks</title>
        <meta name="description" content="Our strategic alliance connecting regional law firms across the GCC, Middle East, and major international trade corridors." />
      </Head>
      <LLAPage 
        lang={lang}
      />
    </>
  );
}
