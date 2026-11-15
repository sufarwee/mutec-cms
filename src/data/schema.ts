// JSON-LD (schema.org) กลาง — ช่วยทั้ง Google และ AI (ChatGPT, Gemini, Perplexity) เข้าใจว่าวิทยาลัยคือใคร อยู่ที่ไหน สอนอะไร
import { site, programs, leaders, admission } from './site';

export const orgId = `${site.url}/#organization`;

export const orgSchema = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'School'],
  '@id': orgId,
  name: site.nameTh,
  alternateName: [site.short, site.nameEn, 'มูเทค', site.formerName, 'Muhammadi Commercial School'],
  url: site.url,
  logo: `${site.url}/logo.webp`,
  email: site.email,
  telephone: '+66951853176',
  foundingDate: '2016',
  slogan: site.motto.join(' '),
  description: `${site.nameTh} (${site.short}) สถานศึกษาอาชีวศึกษาเอกชนในอำเภอสะบ้าย้อย จังหวัดสงขลา เปิดสอน${admission.level} สาขาเทคโนโลยีธุรกิจดิจิทัล และสาขาภาษาต่างประเทศธุรกิจบริการ เรียนฟรีไม่เก็บค่าเทอม`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '27/6 หมู่ 5 ตำบลจะแหน',
    addressLocality: 'อำเภอสะบ้าย้อย',
    addressRegion: 'สงขลา',
    postalCode: '90210',
    addressCountry: 'TH',
  },
  isAccessibleForFree: true,
  hasMap: site.map,
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  location: { '@type': 'Place', name: site.nameTh, address: site.address, geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng } },
  areaServed: site.areaServed.map((a) => ({ '@type': a.startsWith('จังหวัด') ? 'State' : 'City', name: a })),
  knowsLanguage: ['th', 'ms', 'en', 'ar', 'zh'],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:30', closes: '15:30' }],
  sameAs: [site.facebook],
  parentOrganization: { '@type': 'Organization', name: site.foundation },
  employee: leaders.map((l) => ({ '@type': 'Person', name: l.name, jobTitle: l.role })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'หลักสูตรที่เปิดสอน',
    itemListElement: programs.map((p) => ({ '@type': 'Course', name: `${admission.level} สาขา${p.nameTh}`, url: `${site.url}/programs/${p.slug}` })),
  },
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.nameTh,
  url: site.url,
  inLanguage: 'th-TH',
  publisher: { '@id': orgId },
  about: { '@id': orgId },
  keywords: 'ปวช. สงขลา, เรียนฟรี ปวช., วิทยาลัยสะบ้าย้อย, อาชีวศึกษาเอกชน ภาคใต้, เทคโนโลยีธุรกิจดิจิทัล, ภาษามลายู, ปอเนาะอาชีวะ',
};
