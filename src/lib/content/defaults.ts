import type { SiteSettings } from './types';

/**
 * Defaults used until the admin saves site settings. Every value here is
 * editable in the CMS (Settings → Publication).
 */
export const defaultSettings: SiteSettings = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'Washington Today',
  nameAr: 'واشنطن توداي',
  tagline: 'Technology, business and innovation, reported from Doha for the world.',
  taglineAr: 'التكنولوجيا والأعمال والابتكار، من الدوحة إلى العالم.',
  description:
    'Washington Today is an independent-minded technology and business publication covering artificial intelligence, healthcare technology, digital transformation and entrepreneurship across Qatar, the GCC and international markets.',
  descriptionAr:
    'واشنطن توداي منصة إعلامية متخصصة في التكنولوجيا والأعمال تغطي الذكاء الاصطناعي وتقنيات الرعاية الصحية والتحول الرقمي وريادة الأعمال في قطر ودول الخليج والأسواق العالمية.',
  edition: 'Doha edition',
  ownerName: 'PETIC Holding',
  ownerNameAr: 'بيتيك القابضة',
  contactEmail: 'hello@washingtontoday.net',
  editorialEmail: 'editor@washingtontoday.net',
  partnershipsEmail: 'partnerships@washingtontoday.net',
  address: 'Doha, Qatar',
  ownedDisclosure:
    'This article concerns a company or product owned by the publisher of Washington Today. It was reported and edited under our editorial standards, and the connection is disclosed in line with our ownership policy.',
  ownedDisclosureAr:
    'يتناول هذا المقال شركة أو منتجاً مملوكاً لناشر واشنطن توداي. وقد أُعدّ وحُرّر وفق معاييرنا التحريرية، ويُفصح عن هذه العلاقة التزاماً بسياسة الملكية لدينا.',
  newsletterName: 'The Briefing',
  newsletterNameAr: 'الموجز',
  newsletterCadence: 'Every Tuesday and Thursday',
  foundedYear: 2026,
};
