import type {Plan} from './types';

/** Verbatim from production (myloyalink.com/en#pricing). Do not edit without the team. */
const common = ['Unlimited enrollments via your link or QR', 'Branded card: logo, colors, layout', 'Apple Wallet & Google Wallet ready'];

export const plans: Plan[] = [
  {
    id: 'b5372edf-8b3c-477a-8d5e-fc732364aeda',
    name: 'Startup',
    price: '$29.00',
    popular: false,
    bullets: [...common, '1 user included', '1 loyalty program', '1 GeoPush spot/program', 'Up to 4 announcements/program'],
  },
  {
    id: '5484c0e7-1911-465e-9de0-3bcbef9452f9',
    name: 'Business',
    price: '$49.00',
    popular: true,
    bullets: [...common, 'Up to 3 users', 'Up to 10 loyalty programs', 'Up to 5 GeoPush spots/program', 'Up to 8 announcements/program'],
  },
  {
    id: '779bfa45-6fae-4fc3-a82b-9cbcc12c73cc',
    name: 'Enterprise',
    price: '$99.00',
    popular: false,
    bullets: [...common, 'Up to 10 users', 'Up to 50 loyalty programs', 'Up to 10 GeoPush spots/program', 'Up to 16 announcements/program'],
  },
];
