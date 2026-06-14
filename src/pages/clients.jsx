import React from 'react';
import Head from 'next/head';
import { useApp } from './_app';
import ClientsPage from '@/components/sections/ClientsPage';

export default function ClientsRoute() {
  const { lang, onNav } = useApp();
  
  return (
    <>
      <Head>
        <title>Our Clients & Success Stories | Lawgical Group</title>
        <meta name="description" content="Read testimonials and case studies from multinational corporations and local entities who trust Lawgical Group with their strategic legal affairs." />
      </Head>
      <ClientsPage 
        onNav={onNav} 
        lang={lang}
      />
    </>
  );
}
