/**
 * Central Institute Configuration for S.S.L Coaching
 * ---------------------------------------------------------------------------
 * IMPORTANT: All details marked with `isProvisional: true` or inside
 * `provisionalNotice` are treated as provisional until confirmed by the owner.
 *
 * Future Admin Panel Support:
 * This single source of truth is designed to be swapped seamlessly with a
 * REST / GraphQL / Firebase / Supabase CMS endpoint in Phase 2.
 */

export const instituteConfig = {
  isProvisionalDemo: true,
  provisionalBadgeText: 'Provisional Demo — Details Pending Owner Confirmation',

  identity: {
    name: 'S.S.L Coaching',
    shortName: 'S.S.L',
    tagline: 'Shaping Strong Foundations & Board Excellence in Khagaul',
    establishedLabel: 'Khagaul, Patna • Provisional Profile',
    director: {
      name: 'Pankaj Mehta',
      role: 'Founder & Director',
      qualificationPlaceholder: 'Qualification & Experience — Pending Owner Confirmation',
      message:
        'At S.S.L Coaching, our mission is to give every student in Khagaul and Patna clear conceptual foundations, disciplined practice, and personal mentorship so they excel in school boards and competitive exams with confidence.',
      isProvisional: true,
    },
  },

  contact: {
    primaryPhone: '+91 8540996206',
    primaryPhoneRaw: '918540996206',
    telHref: 'tel:+918540996206',
    emailPlaceholder: 'admissions@sslcoaching.example (Pending Owner Confirmation)',
    officeHoursPlaceholder: 'Mon – Sat: 7:00 AM – 7:00 PM (Provisional Timings)',
    address: {
      line1: 'Near Kunal Medical, J.N.L. Road',
      line2: 'Moti Chowk, Khagaul',
      city: 'Patna',
      state: 'Bihar',
      full: 'Near Kunal Medical, J.N.L. Road, Moti Chowk, Khagaul, Patna, Bihar',
      isProvisional: true,
    },
  },

  whatsapp: {
    enabled: true,
    // Set to true once the owner confirms this number is active on WhatsApp
    isVerified: false,
    number: '918540996206',
    displayNumber: '+91 8540996206',
    defaultMessage:
      'Hello S.S.L Coaching, I would like to enquire about admissions and batch timings.',
    unverifiedLabel: 'WhatsApp (Provisional)',
    verifiedLabel: 'Chat on WhatsApp',
  },

  social: {
    instagram: {
      handle: '@student_online_classes',
      url: 'https://www.instagram.com/student_online_classes/',
      isProvisional: true,
    },
  },

  maps: {
    query: 'Near Kunal Medical, J.N.L. Road, Moti Chowk, Khagaul, Patna, Bihar',
    embedUrl:
      'https://maps.google.com/maps?q=Moti%20Chowk%2C%20Khagaul%2C%20Patna%2C%20Bihar&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Near+Kunal+Medical+J.N.L.+Road+Moti+Chowk+Khagaul+Patna+Bihar',
  },

  seo: {
    title: 'S.S.L Coaching | Best Coaching Institute in Khagaul, Patna, Bihar',
    description:
      'S.S.L Coaching, led by Director Pankaj Mehta at Moti Chowk, Khagaul, Patna. Concept-driven classes, regular tests, and personal mentorship for school & board students.',
    keywords:
      'S.S.L Coaching, SSL Coaching Khagaul, coaching in Khagaul Patna, tuition Moti Chowk Khagaul, Pankaj Mehta coaching, best coaching JNL Road Khagaul',
    locality: 'Khagaul, Patna, Bihar',
  },

  // Configurable highlights shown in the Hero card (no fabricated numbers)
  highlights: [
    {
      label: 'Location',
      value: 'Moti Chowk, Khagaul',
      sublabel: 'Near Kunal Medical, J.N.L. Road',
    },
    {
      label: 'Focus',
      value: 'Concept + Board Prep',
      sublabel: 'Provisional Batch Structure',
    },
    {
      label: 'Mentorship',
      value: 'Small-Batch Attention',
      sublabel: 'Regular Tests & Doubt Clearing',
    },
    {
      label: 'Batch Capacity',
      value: 'Pending Confirmation',
      sublabel: 'Owner to verify seat count',
    },
  ],
};
