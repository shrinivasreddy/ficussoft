import type { Metadata } from 'next';
import PremiumExperience from './PremiumExperience';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const siteUrl = new URL(process.env.FICUS_SITE_ORIGIN || 'https://www.ficussoft.com');
const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': new URL('/#organization', siteUrl).href,
  name: 'FicusSoft',
  alternateName: 'Ficussoft',
  url: siteUrl.origin,
  description: 'Silicon Valley B2B product engineering, applied AI/ML, and embedded systems.',
  email: 'swaroop@ficussoft.com',
  telephone: '+1-510-579-1838',
  address: { '@type': 'PostalAddress', addressRegion: 'California', addressCountry: 'US' },
  knowsAbout: ['Product engineering', 'Applied AI and machine learning', 'Embedded systems'],
};

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
    <PremiumExperience />
  </>;
}
