import React from 'react';
import Head from 'next/head';
import { useApp } from './_app';
import AttorneysPage from '@/components/sections/AttorneysPage';
import { ATTORNEYS, PRACTICE_AREAS } from '@/lib/data';

export default function AttorneysRoute() {
  const { lang, onNav } = useApp();
  
  return (
    <>
      <Head>
        <title>Meet Our Attorneys & Legal Counselors | Lawgical Group</title>
        <meta name="description" content="Get in touch with our team of expert advisors, corporate advocates, and litigation partners licensed to practice in Dubai and the wider UAE." />
      </Head>
      <AttorneysPage 
        attorneys={ATTORNEYS} 
        practiceAreas={PRACTICE_AREAS} 
        onNav={onNav} 
        lang={lang}
      />
    </>
  );
}
