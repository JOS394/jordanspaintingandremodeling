export type Locale = 'en' | 'es';

export const locales: readonly Locale[] = ['en', 'es'];

export interface SocialLinks {
  facebook: string;
  instagram: string;
  tiktok: string;
  googleBusiness: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  domain: string;
  defaultLocale: Locale;
  /**
   * Replace 'PENDING_PHONE_NUMBER' with the client's final phone number
   * (e.g. '+1 (479) 555-0199' or '4795550199') to automatically activate
   * all tel:, WhatsApp (wa.me), quote form WhatsApp dispatch, and JSON-LD
   * telephone fields in EN and ES.
   */
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    full: string;
  };
  serviceArea: string[];
  hours: {
    schemaDays: string[];
  };
  maps: {
    directionsUrl: string;
  };
  socials: SocialLinks;
}

export const siteConfig: SiteConfig = {
  name: "Jordan's Painting & Remodeling",
  shortName: "Jordan's Painting",
  domain: 'https://jordanspaintingandremodeling.com',
  defaultLocale: 'en',
  phone: 'PENDING_PHONE_NUMBER',
  address: {
    street: '1310 Young St',
    city: 'Springdale',
    state: 'AR',
    zip: '72764',
    country: 'US',
    full: '1310 Young St, Springdale, AR 72764',
  },
  serviceArea: [
    'Springdale, AR',
    'Fayetteville, AR',
    'Rogers, AR',
    'Bentonville, AR',
    'Northwest Arkansas',
  ],
  hours: {
    schemaDays: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=1310+Young+St,+Springdale,+AR+72764',
  },
  socials: {
    facebook: '#',
    instagram: '#',
    tiktok: '#',
    googleBusiness: '#',
  },
};

export function getLocalePath(locale: Locale): string {
  return locale === 'en' ? '/' : `/${locale}/`;
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'en' ? 'es' : 'en';
}

export function getMapsEmbedUrl(addressFull: string, locale: Locale): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(addressFull)}&z=15&hl=${locale}&output=embed`;
}

export interface ContactLinks {
  isConfigured: boolean;
  display: string;
  telHref: string;
  whatsappHref: string;
  e164: string | null;
  waDigits: string | null;
}

export function getContactLinks(
  phone: string,
  whatsappMessage: string,
  pendingLabel = 'Number coming soon',
  fallbackAnchor = '#contact',
): ContactLinks {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, '');

  if (!trimmed || trimmed === 'PENDING_PHONE_NUMBER' || digits.length < 10) {
    return {
      isConfigured: false,
      display: pendingLabel,
      telHref: fallbackAnchor,
      whatsappHref: fallbackAnchor,
      e164: null,
      waDigits: null,
    };
  }

  const e164Digits = digits.length === 10 ? `1${digits}` : digits;
  const e164 = `+${e164Digits}`;
  const hasFormatting = /[\s()-]/.test(trimmed);
  const localTen =
    e164Digits.length === 11 && e164Digits.startsWith('1')
      ? e164Digits.slice(1)
      : null;
  const display = hasFormatting
    ? trimmed
    : localTen
      ? `(${localTen.slice(0, 3)}) ${localTen.slice(3, 6)}-${localTen.slice(6)}`
      : e164;

  return {
    isConfigured: true,
    display,
    telHref: `tel:${e164}`,
    whatsappHref: `https://wa.me/${e164Digits}?text=${encodeURIComponent(whatsappMessage)}`,
    e164,
    waDigits: e164Digits,
  };
}

export type SocialKey = keyof SocialLinks;

export interface SocialEntry {
  key: SocialKey;
  label: string;
  href: string;
  isConfigured: boolean;
}

const SOCIAL_LABELS: Record<SocialKey, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  googleBusiness: 'Google Business',
};

export function getSocialEntries(socials: SocialLinks): SocialEntry[] {
  return (Object.keys(SOCIAL_LABELS) as SocialKey[]).map((key) => {
    const raw = (socials[key] ?? '').trim();
    const isConfigured = /^https?:\/\//i.test(raw);
    return {
      key,
      label: SOCIAL_LABELS[key],
      href: isConfigured ? raw : '#',
      isConfigured,
    };
  });
}

export type ServiceId = 'pintura' | 'stucco' | 'remodelacion';
export type GalleryProjectId = 'interior' | 'facade';
export type BenefitIcon =
  | 'shield'
  | 'award'
  | 'handshake'
  | 'ruler'
  | 'clipboard'
  | 'chat';

export interface SiteCopy {
  lang: Locale;
  ogLocale: string;
  ogAlternateLocale: string;
  skipToContent: string;
  sections: {
    hero: string;
    services: string;
    gallery: string;
    benefits: string;
    process: string;
    testimonials: string;
    contact: string;
  };
  languageSwitcher: {
    ariaLabel: string;
    switchLabel: string;
    switchAriaLabel: string;
  };
  seo: {
    title: string;
    description: string;
    ogImageAlt: string;
  };
  brand: {
    slogan: string;
    footerSummary: string;
  };
  nav: {
    ariaLabel: string;
    mobileToggleOpen: string;
    mobileToggleClose: string;
    links: readonly { label: string; href: string }[];
    ctaLabel: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    callCta: string;
    whatsappCta: string;
    imageAlt: string;
    trustItems: readonly string[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cardCta: string;
    items: readonly {
      id: ServiceId;
      tag: string;
      title: string;
      description: string;
      imageAlt: string;
    }[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    afterLabel: string;
    sliderHint: string;
    sliderAriaPrefix: string;
    projects: readonly {
      id: GalleryProjectId;
      title: string;
      location: string;
      summary: string;
      beforeAlt: string;
      afterAlt: string;
    }[];
  };
  benefits: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: readonly {
      icon: BenefitIcon;
      title: string;
      description: string;
    }[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: readonly {
      number: string;
      title: string;
      description: string;
    }[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ratingAriaLabel: string;
    items: readonly {
      quote: string;
      author: string;
      location: string;
      service: string;
    }[];
  };
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    callCta: string;
    whatsappCta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    serviceOptions: readonly string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successTitleConfigured: string;
    successBodyConfigured: string;
    successTitlePending: string;
    successBodyPending: string;
    copyButtonLabel: string;
    copiedLabel: string;
    openWhatsappLabel: string;
    addressLabel: string;
    directionsCta: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    pendingPhoneLabel: string;
    pendingPhoneNotice: string;
    whatsappMessage: string;
    callCta: string;
    whatsappCta: string;
    serviceAreaLabel: string;
    mapTitle: string;
  };
  footer: {
    quickLinksTitle: string;
    contactTitle: string;
    socialsTitle: string;
    socialSoonSuffix: string;
    rightsReserved: string;
  };
  floatingCta: {
    callLabel: string;
    whatsappLabel: string;
    ariaLabel: string;
  };
}

export const content: Record<Locale, SiteCopy> = {
  en: {
    lang: 'en',
    ogLocale: 'en_US',
    ogAlternateLocale: 'es_US',
    skipToContent: 'Skip to main content',
    sections: {
      hero: 'home',
      services: 'services',
      gallery: 'projects',
      benefits: 'benefits',
      process: 'process',
      testimonials: 'reviews',
      contact: 'contact',
    },
    languageSwitcher: {
      ariaLabel: 'Select language',
      switchLabel: 'Ver en Español',
      switchAriaLabel: 'Switch page to Spanish',
    },
    seo: {
      title:
        "Jordan's Painting & Remodeling | Painting & Remodeling in Springdale, AR",
      description:
        'Professional residential and commercial painting, commercial stucco and facades, and custom remodeling in Springdale, Arkansas and Northwest Arkansas. Request your free estimate today.',
      ogImageAlt:
        "Jordan's Painting & Remodeling — Painting and remodeling in Springdale, AR",
    },
    brand: {
      slogan: 'Clean Painting Finishes, Custom-Built Remodeling',
      footerSummary:
        'Local contractors in Springdale and Northwest Arkansas specializing in residential & commercial painting, stucco, and custom remodeling with clean, long-lasting finishes.',
    },
    nav: {
      ariaLabel: 'Main navigation',
      mobileToggleOpen: 'Open navigation menu',
      mobileToggleClose: 'Close navigation menu',
      links: [
        { label: 'Home', href: '#home' },
        { label: 'Services', href: '#services' },
        { label: 'Projects', href: '#projects' },
        { label: 'Why Us', href: '#benefits' },
        { label: 'Contact', href: '#contact' },
      ],
      ctaLabel: 'Free Estimate',
    },
    hero: {
      badge: 'Springdale & Northwest Arkansas',
      title: 'Clean Painting & Remodeling in Springdale, AR',
      subtitle:
        'We transform homes and businesses across Northwest Arkansas with thorough surface prep, skilled craftsmanship, and transparent per-square-foot pricing.',
      callCta: 'Call Now',
      whatsappCta: 'Message on WhatsApp',
      imageAlt:
        'Freshly painted residential living space with clean wall finishes, crisp white trim, and natural hardwood flooring',
      trustItems: [
        'Free Estimates',
        'Residential & Commercial',
        'Monday – Saturday',
      ],
    },
    services: {
      eyebrow: 'Our Services',
      title: 'Painting, stucco, and remodeling built to last',
      subtitle:
        'Serving residential and commercial projects across Springdale and Northwest Arkansas with spotless prep, reliable scheduling, and durable materials.',
      cardCta: 'Request an estimate',
      items: [
        {
          id: 'pintura',
          tag: 'Interior & Exterior',
          title: 'Residential & Commercial Painting',
          description:
            'Crisp interior and exterior finishes backed by thorough surface preparation, careful site protection, and durable coatings.',
          imageAlt:
            'Professional interior painting project with freshly painted walls, crisp white trim, and clean painting tools on a protective drop cloth',
        },
        {
          id: 'stucco',
          tag: 'Commercial Facades',
          title: 'Stucco & Commercial Facades',
          description:
            'Application, repair, and resurfacing of exterior stucco for storefronts, offices, and commercial buildings built for Arkansas weather.',
          imageAlt:
            'Newly finished commercial building facade featuring warm textured exterior stucco and clean architectural edges under a clear sky',
        },
        {
          id: 'remodelacion',
          tag: 'Custom Projects',
          title: 'Commercial & Residential Remodeling',
          description:
            'Interior and exterior renovations tailored to your space, goals, and budget with attentive craftsmanship from start to finish.',
          imageAlt:
            'Remodeled open-concept kitchen and living area with custom cabinets, quartz island, recessed lighting, and freshly painted walls',
        },
      ],
    },
    gallery: {
      eyebrow: 'Before & After',
      title: 'See the difference clean prep and finish make',
      subtitle:
        'Drag the slider on each project to compare dated, worn surfaces with the finished transformation.',
      beforeLabel: 'Before',
      afterLabel: 'After',
      sliderHint: 'Drag to compare',
      sliderAriaPrefix: 'Compare before and after for',
      projects: [
        {
          id: 'interior',
          title: 'Interior Painting & Crisp Trim Refresh',
          location: 'Springdale, AR · Residential',
          summary:
            'Wall patching, full priming, deep slate accent finish, and satin-white crown molding and baseboards.',
          beforeAlt:
            'Living room walls before painting showing scuffed dull beige paint and patch marks',
          afterAlt:
            'Same living room after painting with crisp slate-navy accent wall, bright white trim, and clean finish',
        },
        {
          id: 'facade',
          title: 'Commercial Stucco & Facade Restoration',
          location: 'Northwest Arkansas · Commercial',
          summary:
            'Crack repair, exterior stucco resurfacing, weatherproof coating, and crisp dark slate trim accents.',
          beforeAlt:
            'Commercial building facade before stucco restoration showing weathered stains and cracked paint',
          afterAlt:
            'Restored commercial building facade with fresh uniform sand-beige textured stucco and crisp dark trim',
        },
      ],
    },
    benefits: {
      eyebrow: 'Why Choose Us',
      title: 'Quality on every wall, clarity at every step',
      subtitle:
        'Local Northwest Arkansas contractors focused on transparent pricing, clean work, and guaranteed results.',
      items: [
        {
          icon: 'shield',
          title: 'Guaranteed Work',
          description:
            'Solid surface prep and durable finishes backed by our workmanship guarantee.',
        },
        {
          icon: 'award',
          title: 'Skilled Craftsmanship',
          description:
            'Experienced crew trained in detailed painting, stucco, and custom remodeling.',
        },
        {
          icon: 'handshake',
          title: 'Personalized Service',
          description:
            'Direct guidance on colors, materials, and scheduling tailored to your space.',
        },
        {
          icon: 'ruler',
          title: 'Fair Per-Sq-Ft Pricing',
          description:
            'Clear, affordable pricing by square foot with zero hidden fees.',
        },
        {
          icon: 'clipboard',
          title: 'Free Estimates',
          description:
            'Fast on-site walkthroughs and transparent written quotes at no cost.',
        },
        {
          icon: 'chat',
          title: 'Constant Communication',
          description:
            'Clear updates on schedule and progress from day one to final walkthrough.',
        },
      ],
    },
    process: {
      eyebrow: 'How We Work',
      title: 'A simple 3-step process from quote to spotless finish',
      subtitle:
        'No guesswork or surprises—just clear steps so you always know what comes next.',
      steps: [
        {
          number: '01',
          title: 'On-Site Visit',
          description:
            'We walk your home or commercial property, review surfaces, and listen to your goals.',
        },
        {
          number: '02',
          title: 'Free Estimate',
          description:
            'You receive a clear, fair per-square-foot quote and timeline with zero obligation.',
        },
        {
          number: '03',
          title: 'Clean Execution',
          description:
            'We protect your space, deliver crisp finishes on schedule, and leave everything spotless.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Client Reviews',
      title: 'Trusted by homeowners and businesses across NWA',
      subtitle:
        'Consistent prep work, clean lines, and dependable communication on every project.',
      ratingAriaLabel: '5 out of 5 stars',
      // Replace sample reviews below with verified Google Business reviews when live
      items: [
        {
          quote:
            'Super clean cut lines around our ceilings and baseboards. They protected all our floors, finished right on time, and left the house spotless.',
          author: 'Carlos M.',
          location: 'Springdale, AR',
          service: 'Interior Painting',
        },
        {
          quote:
            'They repaired and resurfaced the stucco front on our commercial building. The facade looks brand new and pricing per square foot was very fair.',
          author: 'David R.',
          location: 'Rogers, AR',
          service: 'Commercial Stucco',
        },
        {
          quote:
            'Clear communication from the free estimate to the final walk-through. Our remodeled living area and kitchen look sharp and well built.',
          author: 'Sarah T.',
          location: 'Fayetteville, AR',
          service: 'Residential Remodeling',
        },
      ],
    },
    cta: {
      eyebrow: 'Springdale & Surrounding Areas (Northwest Arkansas)',
      title: 'Ready to refresh your home or business? Get your free estimate today',
      description:
        'Tell us about your painting, stucco, or remodeling project. Serving Springdale, Fayetteville, Rogers, Bentonville, and nearby communities Monday through Saturday.',
      callCta: 'Call Now',
      whatsappCta: 'Quote on WhatsApp',
    },
    contact: {
      eyebrow: 'Contact & Location',
      title: 'Request your free estimate in Springdale, AR',
      subtitle:
        'Send your project details below or reach out directly by phone or WhatsApp.',
      formTitle: 'Quick Estimate Request',
      formSubtitle: 'Tell us what you need and we will follow up promptly.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Michael Johnson',
      phoneInputLabel: 'Phone Number',
      phonePlaceholder: 'e.g. (479) 555-0199',
      serviceLabel: 'Service Needed',
      serviceOptions: [
        'Residential & Commercial Painting',
        'Stucco & Commercial Facades',
        'Commercial & Residential Remodeling',
        'Other / Multiple Services',
      ],
      messageLabel: 'Project Details',
      messagePlaceholder:
        'Approximate area, interior/exterior, or timeline...',
      submitLabel: 'Request Free Estimate',
      successTitleConfigured: 'Your quote message is ready!',
      successBodyConfigured:
        'WhatsApp opened with your project details. You can also copy or reopen it below.',
      successTitlePending: 'Quote summary ready',
      successBodyPending:
        'Direct WhatsApp dispatch activates as soon as the final phone number is confirmed. Copy your message below to save or send it.',
      copyButtonLabel: 'Copy message',
      copiedLabel: 'Copied!',
      openWhatsappLabel: 'Open in WhatsApp',
      addressLabel: 'Address',
      directionsCta: 'Open in Google Maps',
      hoursLabel: 'Business Hours',
      hoursValue: 'Monday – Saturday',
      phoneLabel: 'Phone / WhatsApp',
      pendingPhoneLabel: 'Number coming soon',
      pendingPhoneNotice:
        'Phone number pending final confirmation. Direct calling and WhatsApp will be live shortly.',
      whatsappMessage:
        "Hi, I would like to request a free estimate from Jordan's Painting & Remodeling.",
      callCta: 'Call Now',
      whatsappCta: 'Message on WhatsApp',
      serviceAreaLabel: 'Service Area',
      mapTitle:
        "Location of Jordan's Painting & Remodeling at 1310 Young St, Springdale, AR 72764",
    },
    footer: {
      quickLinksTitle: 'Quick Links',
      contactTitle: 'Contact',
      socialsTitle: 'Social Media',
      socialSoonSuffix: '(coming soon)',
      rightsReserved: 'All rights reserved.',
    },
    floatingCta: {
      callLabel: 'Call',
      whatsappLabel: 'WhatsApp',
      ariaLabel: 'Quick contact',
    },
  },
  es: {
    lang: 'es',
    ogLocale: 'es_US',
    ogAlternateLocale: 'en_US',
    skipToContent: 'Saltar al contenido principal',
    sections: {
      hero: 'inicio',
      services: 'servicios',
      gallery: 'proyectos',
      benefits: 'beneficios',
      process: 'proceso',
      testimonials: 'testimonios',
      contact: 'contacto',
    },
    languageSwitcher: {
      ariaLabel: 'Seleccionar idioma',
      switchLabel: 'View in English',
      switchAriaLabel: 'Cambiar página a inglés',
    },
    seo: {
      title:
        "Jordan's Painting & Remodeling | Pintura y Remodelación en Springdale, AR",
      description:
        'Servicios profesionales de pintura residencial y comercial, aplicación y reparación de stucco, y remodelación a medida en Springdale, Arkansas y Northwest Arkansas. Solicita tu presupuesto gratis hoy.',
      ogImageAlt:
        "Jordan's Painting & Remodeling — Pintura y remodelación en Springdale, AR",
    },
    brand: {
      slogan: 'Acabados Limpios en Pintura, Remodelaciones Construidas a Medida',
      footerSummary:
        'Contratistas locales en Springdale y Northwest Arkansas especializados en pintura residencial y comercial, stucco y remodelaciones con acabados limpios y duraderos.',
    },
    nav: {
      ariaLabel: 'Navegación principal',
      mobileToggleOpen: 'Abrir menú de navegación',
      mobileToggleClose: 'Cerrar menú de navegación',
      links: [
        { label: 'Inicio', href: '#inicio' },
        { label: 'Servicios', href: '#servicios' },
        { label: 'Proyectos', href: '#proyectos' },
        { label: 'Beneficios', href: '#beneficios' },
        { label: 'Contacto', href: '#contacto' },
      ],
      ctaLabel: 'Presupuesto Gratis',
    },
    hero: {
      badge: 'Springdale y Northwest Arkansas',
      title: 'Pintura y Remodelación en Springdale, AR',
      subtitle:
        'Renovamos hogares y negocios en Northwest Arkansas con acabados limpios, preparación profesional, mano de obra calificada y precios claros por pie cuadrado.',
      callCta: 'Llamar Ahora',
      whatsappCta: 'Enviar Mensaje / WhatsApp',
      imageAlt:
        'Interior residencial recién pintado con acabados limpios en muros, molduras blancas y pisos de madera natural',
      trustItems: [
        'Presupuesto Gratis',
        'Residencial y Comercial',
        'Lunes a Sábado',
      ],
    },
    services: {
      eyebrow: 'Nuestros Servicios',
      title: 'Soluciones de pintura, stucco y remodelación hechas para durar',
      subtitle:
        'Atendemos proyectos residenciales y comerciales en Springdale y todo Northwest Arkansas con limpieza, puntualidad y materiales de alto rendimiento.',
      cardCta: 'Solicitar presupuesto',
      items: [
        {
          id: 'pintura',
          tag: 'Interiores y Exteriores',
          title: 'Pintura Residencial y Comercial',
          description:
            'Interiores y exteriores con acabados limpios, preparación profesional de superficies y materiales duraderos.',
          imageAlt:
            'Trabajo profesional de pintura interior con muros recién pintados, molduras blancas impecables y rodillo limpio sobre lona protectora',
        },
        {
          id: 'stucco',
          tag: 'Fachadas y Revestimientos',
          title: 'Stucco y Fachadas Comerciales',
          description:
            'Aplicación, reparación y revestimiento de stucco para exteriores y fachadas de locales o edificios comerciales.',
          imageAlt:
            'Fachada comercial recién terminada con revestimiento de stucco texturizado en tono arena y terminaciones limpias bajo cielo despejado',
        },
        {
          id: 'remodelacion',
          tag: 'Proyectos a Medida',
          title: 'Remodelación Comercial y Residencial',
          description:
            'Renovación de espacios interiores y exteriores adaptados a las necesidades, estilo y presupuesto de cada cliente.',
          imageAlt:
            'Cocina y sala remodeladas con gabinetes a medida, isla moderna, iluminación empotrada y pintura interior impecable',
        },
      ],
    },
    gallery: {
      eyebrow: 'Antes y Después',
      title: 'Mira la diferencia de una preparación y acabado limpios',
      subtitle:
        'Desliza la barra en cada proyecto para comparar las superficies desgastadas con el resultado final.',
      beforeLabel: 'Antes',
      afterLabel: 'Después',
      sliderHint: 'Desliza para comparar',
      sliderAriaPrefix: 'Comparar antes y después de',
      projects: [
        {
          id: 'interior',
          title: 'Pintura Interior y Renovación de Molduras',
          location: 'Springdale, AR · Residencial',
          summary:
            'Resane de muros, sellado completo, muro de acento azul pizarra y molduras blancas en acabado limpio.',
          beforeAlt:
            'Sala antes de pintar mostrando paredes beige desgastadas, marcas y zonas resanadas',
          afterAlt:
            'Misma sala después de pintar con muro azul pizarra, molduras blancas impecables y acabado parejo',
        },
        {
          id: 'facade',
          title: 'Restauración de Stucco y Fachada Comercial',
          location: 'Northwest Arkansas · Comercial',
          summary:
            'Reparación de grietas, nuevo revestimiento de stucco exterior y pintura de remates resistentes al clima.',
          beforeAlt:
            'Fachada comercial antes de restaurar mostrando manchas de humedad y stucco agrietado',
          afterAlt:
            'Fachada comercial restaurada con stucco texturizado tono arena uniforme y remates oscuros limpios',
        },
      ],
    },
    benefits: {
      eyebrow: 'Por Qué Elegirnos',
      title: 'Calidad en cada pared y claridad en cada etapa',
      subtitle:
        'Contratistas locales en Northwest Arkansas enfocados en presupuestos claros, limpieza y resultados garantizados.',
      items: [
        {
          icon: 'shield',
          title: 'Trabajos Garantizados',
          description:
            'Preparación sólida y acabados duraderos respaldados por nuestra garantía.',
        },
        {
          icon: 'award',
          title: 'Mano de Obra Calificada',
          description:
            'Equipo con experiencia en pintura fina, stucco y remodelación a medida.',
        },
        {
          icon: 'handshake',
          title: 'Trato Personalizado',
          description:
            'Asesoría directa en colores, materiales y horarios según tu espacio.',
        },
        {
          icon: 'ruler',
          title: 'Precio Accesible por Pie²',
          description:
            'Tarifas competitivas y transparentes por pie cuadrado, sin sorpresas.',
        },
        {
          icon: 'clipboard',
          title: 'Presupuesto Gratis',
          description:
            'Visita y cotización clara por escrito sin costo ni compromiso.',
        },
        {
          icon: 'chat',
          title: 'Comunicación Constante',
          description:
            'Avances claros y contacto directo desde el primer día hasta la entrega.',
        },
      ],
    },
    process: {
      eyebrow: 'Cómo Trabajamos',
      title: 'Un proceso claro en 3 pasos de la visita a la entrega',
      subtitle:
        'Sin complicaciones ni sorpresas: sabes exactamente qué sigue en cada etapa.',
      steps: [
        {
          number: '01',
          title: 'Visita',
          description:
            'Evaluamos tu hogar o negocio, revisamos las superficies y escuchamos tus objetivos.',
        },
        {
          number: '02',
          title: 'Presupuesto',
          description:
            'Recibes una cotización gratis y transparente por pie cuadrado junto con el tiempo estimado.',
        },
        {
          number: '03',
          title: 'Ejecución',
          description:
            'Protegemos tus espacios, entregamos acabados limpios a tiempo y dejamos todo impecable.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Testimonios',
      title: 'La confianza de hogares y negocios en Northwest Arkansas',
      subtitle:
        'Preparación cuidadosa, líneas limpias y cumplimiento en cada proyecto.',
      ratingAriaLabel: '5 de 5 estrellas',
      items: [
        {
          quote:
            'Cortes súper limpios en techos y zoclos. Protegieron todos los pisos, terminaron a tiempo y dejaron la casa impecable.',
          author: 'Carlos M.',
          location: 'Springdale, AR',
          service: 'Pintura Interior',
        },
        {
          quote:
            'Repararon y renovaron el stucco de la fachada de nuestro local. Quedó como nuevo y el precio por pie cuadrado fue muy justo.',
          author: 'David R.',
          location: 'Rogers, AR',
          service: 'Stucco Comercial',
        },
        {
          quote:
            'Excelente comunicación desde el presupuesto gratis hasta la entrega final. Nuestra sala y cocina remodeladas quedaron increíbles.',
          author: 'Sarah T.',
          location: 'Fayetteville, AR',
          service: 'Remodelación Residencial',
        },
      ],
    },
    cta: {
      eyebrow: 'Springdale y Alrededores (Northwest Arkansas)',
      title:
        '¿Listo para renovar tu hogar o negocio? Pide tu presupuesto gratis hoy',
      description:
        'Cuéntanos sobre tu proyecto de pintura, stucco o remodelación. Atendemos Springdale, Fayetteville, Rogers, Bentonville y zonas cercanas de lunes a sábado.',
      callCta: 'Llamar Ahora',
      whatsappCta: 'Cotizar por WhatsApp',
    },
    contact: {
      eyebrow: 'Contacto y Ubicación',
      title: 'Solicita tu presupuesto gratis en Springdale, AR',
      subtitle:
        'Envíanos los detalles de tu proyecto o contáctanos directamente por llamada o WhatsApp.',
      formTitle: 'Cotización Rápida',
      formSubtitle: 'Cuéntanos qué necesitas y te responderemos muy pronto.',
      nameLabel: 'Nombre completo',
      namePlaceholder: 'Ej. Juan Pérez',
      phoneInputLabel: 'Teléfono',
      phonePlaceholder: 'Ej. (479) 555-0199',
      serviceLabel: 'Servicio',
      serviceOptions: [
        'Pintura Residencial y Comercial',
        'Stucco y Fachadas Comerciales',
        'Remodelación Comercial y Residencial',
        'Otro / Varios servicios',
      ],
      messageLabel: 'Mensaje',
      messagePlaceholder:
        'Cuéntanos el espacio aproximado, interior/exterior o fecha ideal...',
      submitLabel: 'Solicitar Presupuesto Gratis',
      successTitleConfigured: '¡Tu solicitud está lista!',
      successBodyConfigured:
        'Se abrió WhatsApp con los detalles de tu proyecto. También puedes copiar o volver a abrir el mensaje abajo.',
      successTitlePending: 'Resumen de cotización listo',
      successBodyPending:
        'El envío directo por WhatsApp se activará al confirmar el número final. Puedes copiar tu mensaje abajo para guardarlo o enviarlo.',
      copyButtonLabel: 'Copiar mensaje',
      copiedLabel: '¡Copiado!',
      openWhatsappLabel: 'Abrir en WhatsApp',
      addressLabel: 'Dirección',
      directionsCta: 'Abrir en Google Maps',
      hoursLabel: 'Horario de atención',
      hoursValue: 'Lunes a Sábado',
      phoneLabel: 'Teléfono / WhatsApp',
      pendingPhoneLabel: 'Número por confirmar',
      pendingPhoneNotice:
        'Número telefónico pendiente de confirmación final. Pronto disponible para llamada directa y WhatsApp.',
      whatsappMessage:
        "Hola, me gustaría solicitar un presupuesto gratis con Jordan's Painting & Remodeling.",
      callCta: 'Llamar Ahora',
      whatsappCta: 'Enviar WhatsApp',
      serviceAreaLabel: 'Área de servicio',
      mapTitle:
        "Ubicación de Jordan's Painting & Remodeling en 1310 Young St, Springdale, AR 72764",
    },
    footer: {
      quickLinksTitle: 'Enlaces rápidos',
      contactTitle: 'Contacto',
      socialsTitle: 'Redes sociales',
      socialSoonSuffix: '(próximamente)',
      rightsReserved: 'Todos los derechos reservados.',
    },
    floatingCta: {
      callLabel: 'Llamar',
      whatsappLabel: 'WhatsApp',
      ariaLabel: 'Contacto rápido',
    },
  },
};

export function getLocalizedContact(config: SiteConfig, copy: SiteCopy) {
  return getContactLinks(
    config.phone,
    copy.contact.whatsappMessage,
    copy.contact.pendingPhoneLabel,
    `#${copy.sections.contact}`,
  );
}

export function buildJsonLd(
  config: SiteConfig,
  copy: SiteCopy,
  locale: Locale = config.defaultLocale,
) {
  const contact = getLocalizedContact(config, copy);
  const sameAs = getSocialEntries(config.socials)
    .filter((item) => item.isConfigured)
    .map((item) => item.href);

  return {
    '@context': 'https://schema.org',
    '@type': 'HousePainter',
    name: config.name,
    description: copy.seo.description,
    inLanguage: copy.lang,
    url: new URL(getLocalePath(locale), config.domain).toString(),
    logo: `${config.domain}/logos/logo-full.svg`,
    image: `${config.domain}/og-image.jpg`,
    priceRange: '$$',
    ...(contact.e164 ? { telephone: contact.e164 } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.address.street,
      addressLocality: config.address.city,
      addressRegion: config.address.state,
      postalCode: config.address.zip,
      addressCountry: config.address.country,
    },
    areaServed: config.serviceArea.map((name) => ({
      '@type': 'Place',
      name,
    })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: config.hours.schemaDays,
      },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}
