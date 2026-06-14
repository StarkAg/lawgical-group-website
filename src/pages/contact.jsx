import React from 'react';
import Head from 'next/head';
import { useApp } from './_app';
import ContactPage from '@/components/sections/ContactPage';

export default function ContactRoute() {
  const { lang } = useApp();
  
  return (
    <>
      <Head>
        <title>Contact Our Office | Lawgical Group Dubai</title>
        <meta name="description" content="Reach out to Lawgical Group Dubai. Schedule a legal consultation, find our office location map, and request business support services." />
      </Head>
      <ContactPage 
        lang={lang}
      />
    </>
  );
}
