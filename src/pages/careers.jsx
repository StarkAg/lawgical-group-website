import React from 'react';
import Head from 'next/head';
import { useApp } from './_app';
import CareersPage from '@/components/sections/CareersPage';

export default function CareersRoute() {
  const { lang, onNav } = useApp();
  
  return (
    <>
      <Head>
        <title>Careers & Opportunities | Lawgical Group</title>
        <meta name="description" content="Join our team of dedicated legal advocates, consultants, and legal specialists in Dubai. Explore career openings and legal internship programs." />
      </Head>
      <CareersPage 
        onNav={onNav} 
        lang={lang}
      />
    </>
  );
}
