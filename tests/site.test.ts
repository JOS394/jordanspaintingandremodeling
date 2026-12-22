import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  buildJsonLd,
  content,
  getAlternateLocale,
  getContactLinks,
  getLocalePath,
  getMapsEmbedUrl,
  getSocialEntries,
  siteConfig,
} from '../src/config/site.ts';

test('locale routing and map URL helpers support English (/) and Spanish (/es/)', () => {
  assert.equal(getLocalePath('en'), '/');
  assert.equal(getLocalePath('es'), '/es/');
  assert.equal(getAlternateLocale('en'), 'es');
  assert.equal(getAlternateLocale('es'), 'en');
  assert.match(getMapsEmbedUrl(siteConfig.address.full, 'en'), /hl=en/);
  assert.match(getMapsEmbedUrl(siteConfig.address.full, 'es'), /hl=es/);
});

test('getContactLinks falls back safely when phone is PENDING_PHONE_NUMBER', () => {
  const enRes = getContactLinks(
    'PENDING_PHONE_NUMBER',
    content.en.contact.whatsappMessage,
    content.en.contact.pendingPhoneLabel,
    '#contact',
  );
  assert.equal(enRes.isConfigured, false);
  assert.equal(enRes.display, 'Number coming soon');
  assert.equal(enRes.telHref, '#contact');
  assert.equal(enRes.whatsappHref, '#contact');
  assert.equal(enRes.e164, null);

  const esRes = getContactLinks(
    'PENDING_PHONE_NUMBER',
    content.es.contact.whatsappMessage,
    content.es.contact.pendingPhoneLabel,
    '#contacto',
  );
  assert.equal(esRes.display, 'Número por confirmar');
  assert.equal(esRes.telHref, '#contacto');
});

test('getContactLinks formats 10-digit US numbers and formatted E.164 numbers', () => {
  const plain = getContactLinks('4795550199', 'Free estimate');
  assert.equal(plain.isConfigured, true);
  assert.equal(plain.e164, '+14795550199');
  assert.equal(plain.display, '(479) 555-0199');
  assert.equal(plain.telHref, 'tel:+14795550199');
  assert.equal(
    plain.whatsappHref,
    'https://wa.me/14795550199?text=Free%20estimate',
  );

  const formatted = getContactLinks('+1 (479) 555-0199', 'Hi');
  assert.equal(formatted.isConfigured, true);
  assert.equal(formatted.e164, '+14795550199');
  assert.equal(formatted.display, '+1 (479) 555-0199');
  assert.equal(formatted.telHref, 'tel:+14795550199');
});

test('getSocialEntries distinguishes placeholder # from configured https URLs', () => {
  const entries = getSocialEntries({
    facebook: 'https://facebook.com/jordans',
    instagram: '#',
    tiktok: '',
    googleBusiness: 'https://g.page/r/example',
  });
  assert.equal(entries.length, 4);
  assert.equal(entries.find((e) => e.key === 'facebook')?.isConfigured, true);
  assert.equal(entries.find((e) => e.key === 'instagram')?.isConfigured, false);
  assert.equal(entries.find((e) => e.key === 'tiktok')?.href, '#');
  assert.equal(
    entries.find((e) => e.key === 'googleBusiness')?.isConfigured,
    true,
  );
});

test('buildJsonLd produces localized schema and omits placeholder telephone/sameAs', () => {
  const pendingSchema = buildJsonLd(
    { ...siteConfig, phone: 'PENDING_PHONE_NUMBER' },
    content.en,
    'en',
  );
  assert.equal(pendingSchema['@type'], 'HousePainter');
  assert.equal(pendingSchema.inLanguage, 'en');
  assert.equal(pendingSchema.url, 'https://jordanspaintingandremodeling.com/');
  assert.equal('telephone' in pendingSchema, false);
  assert.equal('sameAs' in pendingSchema, false);

  const liveEnSchema = buildJsonLd(siteConfig, content.en, 'en');
  assert.equal(liveEnSchema.telephone, '+14799256029');

  const esLiveSchema = buildJsonLd(
    {
      ...siteConfig,
      socials: {
        ...siteConfig.socials,
        facebook: 'https://facebook.com/jordanspainting',
      },
    },
    content.es,
    'es',
  );
  assert.equal(esLiveSchema.inLanguage, 'es');
  assert.equal(esLiveSchema.url, 'https://jordanspaintingandremodeling.com/es/');
  assert.equal(esLiveSchema.telephone, '+14799256029');
  assert.deepEqual(esLiveSchema.sameAs, ['https://facebook.com/jordanspainting']);
});

test('dist build output contains valid bilingual EN (/) and ES (/es/) pages, hreflang, SEO, WebP assets, and sitemap', () => {
  const distDir = path.resolve(process.cwd(), 'dist');

  const checkLocaleHtml = (
    relPath: string,
    expectedLang: 'en' | 'es',
    expectedCanonical: string,
    expectedOgLocale: string,
    expectedSwitchHref: string,
  ) => {
    const htmlPath = path.join(distDir, relPath);
    assert.equal(
      fs.existsSync(htmlPath),
      true,
      `dist/${relPath} must exist (run npm run build first)`,
    );

    const html = fs.readFileSync(htmlPath, 'utf8');

    assert.match(html, new RegExp(`<html lang="${expectedLang}"`));

    const h1Matches = html.match(/<h1\b/g) ?? [];
    assert.equal(h1Matches.length, 1, `Expected exactly one <h1> in ${relPath}`);

    assert.ok(
      html.includes(`<link rel="canonical" href="${expectedCanonical}">`),
      `Expected canonical ${expectedCanonical} in ${relPath}`,
    );
    assert.ok(
      html.includes(
        '<link rel="alternate" hreflang="en" href="https://jordanspaintingandremodeling.com/">',
      ),
      `Missing hreflang="en" in ${relPath}`,
    );
    assert.ok(
      html.includes(
        '<link rel="alternate" hreflang="es" href="https://jordanspaintingandremodeling.com/es/">',
      ),
      `Missing hreflang="es" in ${relPath}`,
    );
    assert.ok(
      html.includes(
        '<link rel="alternate" hreflang="x-default" href="https://jordanspaintingandremodeling.com/">',
      ),
      `Missing hreflang="x-default" in ${relPath}`,
    );
    assert.ok(
      html.includes(`<meta property="og:locale" content="${expectedOgLocale}">`),
      `Expected og:locale ${expectedOgLocale} in ${relPath}`,
    );
    assert.ok(
      html.includes(`href="${expectedSwitchHref}"`),
      `Expected language switch link to ${expectedSwitchHref} in ${relPath}`,
    );
    assert.ok(
      html.includes('class="ba-slider'),
      `Expected Before & After comparison sliders in ${relPath}`,
    );
    assert.ok(
      html.includes('id="quote-form"'),
      `Expected Contact quote form in ${relPath}`,
    );
    assert.match(
      html,
      />\s*01\s*<\/span>[\s\S]*>\s*02\s*<\/span>[\s\S]*>\s*03\s*<\/span>/,
      `Expected 3-step Process section in ${relPath}`,
    );
    assert.ok(
      (html.match(/<blockquote\b/g) ?? []).length === 3,
      `Expected 3 testimonial cards in ${relPath}`,
    );
    assert.ok(
      html.includes('href="tel:+14799256029"'),
      `Expected live tel:+14799256029 link in ${relPath}`,
    );
    assert.ok(
      html.includes('https://wa.me/14799256029?text='),
      `Expected live WhatsApp link in ${relPath}`,
    );
    assert.ok(
      html.includes('data-wa-digits="14799256029"'),
      `Expected quote form WhatsApp digits in ${relPath}`,
    );
    assert.doesNotMatch(html, /tel:PENDING_PHONE_NUMBER/);
    assert.doesNotMatch(html, /wa\.me\/PENDING_PHONE_NUMBER/);

    const ldMatch = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    assert.ok(ldMatch, `JSON-LD script must be present in ${relPath}`);
    const ld = JSON.parse(ldMatch[1]);
    assert.equal(ld['@type'], 'HousePainter');
    assert.equal(ld.inLanguage, expectedLang);
    assert.equal(ld.telephone, '+14799256029');
    assert.equal(ld.address.addressLocality, 'Springdale');
  };

  checkLocaleHtml(
    'index.html',
    'en',
    'https://jordanspaintingandremodeling.com/',
    'en_US',
    '/es/',
  );
  checkLocaleHtml(
    path.join('es', 'index.html'),
    'es',
    'https://jordanspaintingandremodeling.com/es/',
    'es_US',
    '/',
  );

  assert.equal(fs.existsSync(path.join(distDir, 'robots.txt')), true);
  assert.equal(fs.existsSync(path.join(distDir, 'favicon.svg')), true);
  assert.equal(fs.existsSync(path.join(distDir, 'og-image.jpg')), true);
  assert.equal(fs.existsSync(path.join(distDir, 'logos', 'logo-full.svg')), true);
  assert.equal(
    fs.existsSync(path.join(distDir, 'logos', 'logo-wordmark.svg')),
    true,
  );
  assert.equal(fs.existsSync(path.join(distDir, 'sitemap-index.xml')), true);

  const sitemapXml = fs.readFileSync(path.join(distDir, 'sitemap-0.xml'), 'utf8');
  assert.ok(sitemapXml.includes('https://jordanspaintingandremodeling.com/'));
  assert.ok(sitemapXml.includes('https://jordanspaintingandremodeling.com/es/'));

  const webpFiles = fs
    .readdirSync(path.join(distDir, '_astro'))
    .filter((file) => file.endsWith('.webp'));
  assert.ok(webpFiles.length >= 4, 'Expected Astro to generate WebP images');
});
