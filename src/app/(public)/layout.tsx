import React from 'react';
import type { Metadata } from 'next';
import { ScrollProgressRail } from '@/components/public/scroll-progress-rail';
import { COMPANY_INFO, SITE_URL } from '@/config/site';

// Home page canonical. Every other public page overrides it.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// Business details in schema.org format, read by search engines.
const BUSINESS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: 'Nitish Solar',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/images/hero.png`,
  telephone: COMPANY_INFO.phone.replace(/\s/g, ''),
  email: COMPANY_INFO.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: COMPANY_INFO.city,
    addressRegion: COMPANY_INFO.region,
    postalCode: COMPANY_INFO.postalCode,
    addressCountry: 'IN',
  },
  areaServed: { '@type': 'City', name: COMPANY_INFO.city },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: COMPANY_INFO.openingHours.days,
    opens: COMPANY_INFO.openingHours.opens,
    closes: COMPANY_INFO.openingHours.closes,
  },
  sameAs: COMPANY_INFO.socialProfiles,
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_JSON_LD) }}
      />
      {children}
      <ScrollProgressRail />
    </>
  );
}
