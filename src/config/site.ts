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
   * all tel:, WhatsApp (wa.me), and JSON-LD telephone fields in EN and ES.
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
    benefits: string;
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
      benefits: 'benefits',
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
        { label: 'Why Us', href: '#benefits' },
        { label: 'Contact', href: '#contact' },
      ],
      ctaLabel: 'Free Estimate',
    },
    hero: {
      badge: 'Springdale & Northwest Arkansas',
      title: 'Clean Painting Finishes & Custom Remodeling in Springdale, AR',
      subtitle:
        'Clean Painting Finishes, Custom-Built Remodeling. We protect and transform homes and commercial spaces with thorough prep work, skilled craftsmanship, and fair per-square-foot pricing.',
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
      title: 'Painting, stucco, and remodeling solutions built to last',
      subtitle:
        'Serving residential and commercial projects across Springdale and Northwest Arkansas with spotless prep, reliable scheduling, and durable materials.',
      cardCta: 'Request an estimate',
      items: [
        {
          id: 'pintura',
          tag: 'Interior & Exterior',
          title: 'Residential & Commercial Painting',
          description:
            'Crisp interior and exterior finishes backed by thorough surface preparation, careful protection of your property, and durable professional-grade coatings.',
          imageAlt:
            'Professional interior painting project with freshly painted walls, crisp white trim, and clean painting tools on a protective drop cloth',
        },
        {
          id: 'stucco',
          tag: 'Commercial Facades',
          title: 'Stucco & Commercial Facades',
          description:
            'Application, repair, and resurfacing of exterior stucco for storefronts, offices, and commercial buildings built to withstand Arkansas weather.',
          imageAlt:
            'Newly finished commercial building facade featuring warm textured exterior stucco and clean architectural edges under a clear sky',
        },
        {
          id: 'remodelacion',
          tag: 'Custom Projects',
          title: 'Commercial & Residential Remodeling',
          description:
            'Interior and exterior renovations tailored to your space, style, and budget—executed with careful attention to every structural and finish detail.',
          imageAlt:
            'Remodeled open-concept kitchen and living area with custom cabinets, quartz island, recessed lighting, and freshly painted walls',
        },
      ],
    },
    benefits: {
      eyebrow: 'Why Choose Us',
      title: 'Quality you can see on every wall, peace of mind at every step',
      subtitle:
        'We work as dedicated local contractors committed to your property: clear pricing, direct communication, and guaranteed workmanship.',
      items: [
        {
          icon: 'shield',
          title: 'Guaranteed Work',
          description:
            'We stand behind our surface prep, application, and finishing so your investment looks great for years to come.',
        },
        {
          icon: 'award',
          title: 'Skilled Craftsmanship',
          description:
            'Experienced crew trained in detailed painting, exterior stucco, and remodeling for both homes and commercial properties.',
        },
        {
          icon: 'handshake',
          title: 'Personalized Service',
          description:
            'We listen to your goals, help guide color and material choices, and tailor every project to your space and schedule.',
        },
        {
          icon: 'ruler',
          title: 'Affordable Per-Sq-Ft Pricing',
          description:
            'Competitive, transparent pricing calculated fairly by square foot with no hidden fees or last-minute surprises.',
        },
        {
          icon: 'clipboard',
          title: 'Free Estimates',
          description:
            'We assess your project at no cost and with zero obligation so you receive a clear quote before work begins.',
        },
        {
          icon: 'chat',
          title: 'Constant Communication',
          description:
            'We keep you updated on progress, timelines, and every detail from day one through final walk-through.',
        },
      ],
    },
    cta: {
      eyebrow: 'Springdale & Surrounding Areas (Northwest Arkansas)',
      title: 'Ready to refresh your home or business? Get your free estimate today',
      description:
        'Tell us about your painting, stucco, or remodeling project. We serve Springdale, Fayetteville, Rogers, Bentonville, and nearby communities Monday through Saturday.',
      callCta: 'Call Now',
      whatsappCta: 'Quote on WhatsApp',
    },
    contact: {
      eyebrow: 'Contact & Location',
      title: 'Based in Springdale, AR and ready to help',
      subtitle:
        'Reach out by phone or WhatsApp to schedule your walk-through and no-obligation free estimate.',
      addressLabel: 'Address',
      directionsCta: 'Open in Google Maps',
      hoursLabel: 'Business Hours',
      hoursValue: 'Monday – Saturday',
      phoneLabel: 'Phone / WhatsApp',
      pendingPhoneLabel: 'Number coming soon',
      pendingPhoneNotice:
        'Phone number pending final confirmation. Direct calling and WhatsApp messaging will be active shortly.',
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
      benefits: 'beneficios',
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
        { label: 'Beneficios', href: '#beneficios' },
        { label: 'Contacto', href: '#contacto' },
      ],
      ctaLabel: 'Presupuesto Gratis',
    },
    hero: {
      badge: 'Springdale y Northwest Arkansas',
      title: 'Acabados Limpios en Pintura y Remodelaciones en Springdale, AR',
      subtitle:
        'Acabados Limpios en Pintura, Remodelaciones Construidas a Medida. Protegemos y renovamos hogares y negocios con preparación detallada, mano de obra calificada y precios claros por pie cuadrado.',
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
            'Interiores y exteriores con acabados limpios, preparación profesional de superficies, protección cuidadosa de tus espacios y materiales duraderos.',
          imageAlt:
            'Trabajo profesional de pintura interior con muros recién pintados, molduras blancas impecables y rodillo limpio sobre lona protectora',
        },
        {
          id: 'stucco',
          tag: 'Fachadas y Revestimientos',
          title: 'Stucco y Fachadas Comerciales',
          description:
            'Aplicación, reparación y revestimiento de stucco para exteriores y fachadas de locales, oficinas o edificios comerciales con resistencia climática.',
          imageAlt:
            'Fachada comercial recién terminada con revestimiento de stucco texturizado en tono arena y terminaciones limpias bajo cielo despejado',
        },
        {
          id: 'remodelacion',
          tag: 'Proyectos a Medida',
          title: 'Remodelación Comercial y Residencial',
          description:
            'Renovación de espacios interiores y exteriores adaptados a las necesidades, estilo y presupuesto de cada cliente, cuidando cada detalle constructivo.',
          imageAlt:
            'Cocina y sala remodeladas con gabinetes a medida, isla moderna, iluminación empotrada y pintura interior impecable',
        },
      ],
    },
    benefits: {
      eyebrow: 'Por Qué Elegirnos',
      title: 'Calidad que se nota en cada pared y tranquilidad en cada etapa',
      subtitle:
        'Trabajamos como contratistas locales comprometidos con tu propiedad: presupuestos transparentes, comunicación directa y resultados garantizados.',
      items: [
        {
          icon: 'shield',
          title: 'Trabajos Garantizados',
          description:
            'Respaldamos la calidad de nuestra preparación, aplicación y acabados para que tu inversión luzca bien por años.',
        },
        {
          icon: 'award',
          title: 'Mano de Obra Calificada',
          description:
            'Equipo con experiencia en pintura fina, stucco y remodelación tanto en viviendas como en locales comerciales.',
        },
        {
          icon: 'handshake',
          title: 'Trato Personalizado',
          description:
            'Escuchamos tus metas, te asesoramos en colores y materiales, y adaptamos el proyecto a tu espacio y horario.',
        },
        {
          icon: 'ruler',
          title: 'Precio Accesible por Pie Cuadrado',
          description:
            'Tarifas competitivas y transparentes calculadas de forma justa por pie cuadrado, sin cargos sorpresa.',
        },
        {
          icon: 'clipboard',
          title: 'Presupuesto Gratis',
          description:
            'Evaluamos tu proyecto sin costo ni compromiso para darte una cotización clara antes de empezar.',
        },
        {
          icon: 'chat',
          title: 'Comunicación Constante',
          description:
            'Te mantenemos informado sobre avances, tiempos y cada detalle del trabajo desde el primer día hasta la entrega.',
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
      title: 'Estamos en Springdale, AR listos para ayudarte',
      subtitle:
        'Contáctanos por llamada o WhatsApp para coordinar tu visita y presupuesto sin compromiso.',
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
