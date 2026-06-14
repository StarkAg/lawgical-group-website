import React from 'react';
import Head from 'next/head';
import { useApp } from './_app';
import CSRPage from '@/components/sections/CSRPage';

export default function CSRRoute() {
  const { lang } = useApp();
  
  return (
    <>
      <Head>
        <title>Corporate Social Responsibility | Lawgical Group</title>
        <meta name="description" content="Our commitment to community, sustainability, and educational initiatives across Dubai and the UAE." />
      </Head>
      <CSRPage 
        lang={lang}
      />
    </>
  );
}
