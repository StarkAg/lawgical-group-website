import React from 'react';
import Head from 'next/head';
import { useApp } from './_app';
import PracticePage from '@/components/sections/PracticePage';
import { PRACTICE_AREAS } from '@/lib/data';

export default function PracticeRoute() {
  const { lang } = useApp();
  
  return (
    <>
      <Head>
        <title>Legal Expertise & Practice Areas | Lawgical Group</title>
        <meta name="description" content="Explore our 16 specialized practice areas including Corporate Law, M&A, Commercial Litigation, Arbitration, and Real Estate Law." />
      </Head>
      <PracticePage 
        practiceAreas={PRACTICE_AREAS} 
        lang={lang}
      />
    </>
  );
}
