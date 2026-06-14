import React from 'react';
import Head from 'next/head';
import { useApp } from './_app';
import InsightsPage from '@/components/sections/InsightsPage';
import { INSIGHTS } from '@/lib/data';

export default function InsightsRoute() {
  const { lang } = useApp();
  
  return (
    <>
      <Head>
        <title>Legal Insights & Corporate Reforms | Lawgical Group</title>
        <meta name="description" content="Stay informed on the latest legal reforms, business regulations, and corporate compliance strategies in Dubai and the GCC." />
      </Head>
      <InsightsPage 
        insights={INSIGHTS} 
        lang={lang}
      />
    </>
  );
}
