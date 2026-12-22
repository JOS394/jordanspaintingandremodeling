export type Locale = 'es';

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
   * Reemplaza 'PENDING_PHONE_NUMBER' con el número real del cliente
   * (ej. '+1 (479) 555-0199' o '4795550199') para activar automáticamente
   * los botones de llamada (tel:), WhatsApp y los datos estructurados JSON-LD.
   */
  phone: string;
  whatsappMessage: string;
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
    days: string;
    schemaDays: string[];
  };
  maps: {
    embedUrl: string;
    directionsUrl: string;
  };
  socials: SocialLinks;
}

export const siteConfig: SiteConfig = {
  name: "Jordan's Painting & Remodeling",
  shortName: "Jordan's Painting",
  domain: 'https://jordanspaintingandremodeling.com',
  defaultLocale: 'es',
  phone: 'PENDING_PHONE_NUMBER',
  whatsappMessage:
    "Hola, me gustaría solicitar un presupuesto gratis con Jordan's Painting & Remodeling.",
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
    days: 'Lunes a Sábado',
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
    embedUrl:
      'https://maps.google.com/maps?q=1310+Young+St,+Springdale,+AR+72764&z=15&hl=es&output=embed',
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
  pendingLabel = 'Número por confirmar',
): ContactLinks {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, '');

  if (!trimmed || trimmed === 'PENDING_PHONE_NUMBER' || digits.length < 10) {
    return {
      isConfigured: false,
      display: pendingLabel,
      telHref: '#contacto',
      whatsappHref: '#contacto',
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

export const content = {
  es: {
    lang: 'es',
    ogLocale: 'es_US',
    skipToContent: 'Saltar al contenido principal',
    seo: {
      title:
        "Jordan's Painting & Remodeling | Pintura y Remodelación en Springdale, AR",
      description:
        "Servicios profesionales de pintura residencial y comercial, aplicación y reparación de stucco, y remodelación a medida en Springdale, Arkansas y Northwest Arkansas. Solicita tu presupuesto gratis hoy.",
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
      title: '¿Listo para renovar tu hogar o negocio? Pide tu presupuesto gratis hoy',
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
      phoneLabel: 'Teléfono / WhatsApp',
      pendingPhoneNotice:
        'Número telefónico pendiente de confirmación final. Pronto disponible para llamada directa y WhatsApp.',
      callCta: 'Llamar Ahora',
      whatsappCta: 'Enviar WhatsApp',
      serviceAreaLabel: 'Área de servicio',
      mapTitle: "Ubicación de Jordan's Painting & Remodeling en 1310 Young St, Springdale, AR 72764",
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
} as const;

export type SiteCopy = (typeof content)[Locale];

export function buildJsonLd(config: SiteConfig, copy: SiteCopy) {
  const contact = getContactLinks(config.phone, config.whatsappMessage);
  const sameAs = getSocialEntries(config.socials)
    .filter((item) => item.isConfigured)
    .map((item) => item.href);

  return {
    '@context': 'https://schema.org',
    '@type': 'HousePainter',
    name: config.name,
    description: copy.seo.description,
    url: config.domain,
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
