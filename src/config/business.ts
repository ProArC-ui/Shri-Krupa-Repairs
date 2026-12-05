/**
 * Central Business Configuration for Shri Krupa Repairs
 *
 * Edit `business.contact.phone` and `business.contact.whatsapp` here to update
 * all Call Now and WhatsApp links across the website.
 */

export const business = {
  name: 'Shri Krupa Repairs',

  category: 'Agricultural & Industrial Machinery Repair',

  location: {
    village: 'Talebajar',
    taluka: 'Devgad',
    district: 'Sindhudurg',
    state: 'Maharashtra',
    country: 'India',
  },

  serviceArea: 'Across Maharashtra',

  contact: {
    phone: '+917498918388',
    secondaryPhone: '+918263830029',
    whatsapp: '+919421263858',
    secondaryWhatsapp: '+919421189331',
    email: '',
  },

  openingHours: {
    status: 'To be confirmed',
    schedule: [] as Array<{ day: string; time: string }>,
  },

  links: {
    call: 'tel:+917498918388',
    secondaryCall: 'tel:+918263830029',
    whatsapp: 'https://wa.me/919421263858',
    secondaryWhatsapp: 'https://wa.me/919421189331',
  },

  services: [
    'Power Tiller Repair',
    'Weeder Repair',
    'Oil Engine Repair',
    'Special Purpose Machine Repair',
    'Stone Cutting Machine Repair',
    'Machinery Maintenance',
    'On-site Repair',
  ],

  gallery: {
    realPhotosAvailable: false,
    images: [] as string[],
  },

  founders: [
    {
      id: 'vinod-wadaye',
      name: 'Vinod Arvind Wadaye',
      initials: 'VW',
      role: 'Co-Founder & Owner',
      mobile: '+91 9421263858',
      callLink: 'tel:+919421263858',
      photoUrl: '',
    },
    {
      id: 'shrikant-wadaye',
      name: 'Shrikant Arvind Wadaye',
      initials: 'SW',
      role: 'Co-Founder & Owner',
      mobile: '+91 9421189331',
      callLink: 'tel:+919421189331',
      photoUrl: '',
    },
  ],
};

function formatIndianPhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits}`;
  }
  return raw;
}

export const businessConfig = {
  name: business.name,
  category: business.category,
  tagline: 'Reliable Machinery Repairs. Built on Trust.',
  coverage: `${business.serviceArea}, ${business.location.country}`,

  location: {
    area: `${business.location.village}, ${business.location.taluka}`,
    district: business.location.district,
    state: business.location.state,
    country: business.location.country,
    fullLabel: `${business.location.village}, ${business.location.taluka}, ${business.location.district}, ${business.location.state}, ${business.location.country}`,
    isProvisional: true,
    provisionalNote:
      'Provisional workshop location — exact street address will be updated once confirmed.',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Talebajar+Devgad+Sindhudurg+Maharashtra+India',
    mapsEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=73.30%2C16.30%2C73.58%2C16.52&layer=mapnik&marker=16.40%2C73.44',
  },

  contact: {
    phoneNumber: business.contact.phone,
    phoneDisplay: business.contact.phone
      ? formatIndianPhoneDisplay(business.contact.phone)
      : 'To be configured',
    whatsappNumber: business.contact.whatsapp,
    whatsappDisplay: business.contact.whatsapp
      ? formatIndianPhoneDisplay(business.contact.whatsapp)
      : 'To be configured',
    email: business.contact.email,
    hoursStatus: business.openingHours.status,
    hours: business.openingHours.schedule,
  },

  servicesList: [
    'Power Tiller',
    'Weeder',
    'Oil Engine',
    'Special-Purpose Machine',
    'Stone Cutting Machine',
    'General Machinery Maintenance',
    'Other Machinery',
  ],

  maharashtraDistricts: [
    'Sindhudurg',
    'Ratnagiri',
    'Kolhapur',
    'Sangli',
    'Satara',
    'Pune',
    'Raigad',
    'Thane',
    'Nashik',
    'Ahmednagar',
    'Solapur',
    'Chhatrapati Sambhajinagar',
    'Nagpur',
    'Other District in Maharashtra',
  ],
} as const;

export function hasConfiguredPhone(): boolean {
  return business.contact.phone.trim().length > 0;
}

export function hasConfiguredWhatsApp(): boolean {
  return business.contact.whatsapp.trim().length > 0;
}

export function getTelHref(rawPhone: string = business.contact.phone): string | undefined {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return undefined;
  return `tel:+${digits.startsWith('91') ? digits : `91${digits}`}`;
}

export function getPhoneEntries(): Array<{ raw: string; display: string; href: string }> {
  const candidates = [business.contact.phone, business.contact.secondaryPhone];
  return candidates
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((raw) => ({
      raw,
      display: formatIndianPhoneDisplay(raw),
      href: getTelHref(raw)!,
    }));
}

export function getWhatsAppBaseUrl(rawWhatsapp: string = business.contact.whatsapp): string {
  const digits = rawWhatsapp.replace(/\D/g, '');
  if (!digits) return 'https://wa.me/';
  const normalized = digits.startsWith('91') ? digits : `91${digits}`;
  return `https://wa.me/${normalized}`;
}

export function buildWhatsAppUrl(
  message?: string,
  rawWhatsapp: string = business.contact.whatsapp
): string {
  const base = getWhatsAppBaseUrl(rawWhatsapp);
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppEntries(): Array<{
  raw: string;
  display: string;
  baseUrl: string;
  buildUrl: (message?: string) => string;
}> {
  const candidates = [business.contact.whatsapp, business.contact.secondaryWhatsapp];
  return candidates
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((raw) => ({
      raw,
      display: formatIndianPhoneDisplay(raw),
      baseUrl: getWhatsAppBaseUrl(raw),
      buildUrl: (message?: string) => buildWhatsAppUrl(message, raw),
    }));
}
