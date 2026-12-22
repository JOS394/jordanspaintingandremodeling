import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  buildJsonLd,
  content,
  getContactLinks,
  getSocialEntries,
  siteConfig,
} from '../src/config/site.ts';

test('getContactLinks falls back safely when phone is PENDING_PHONE_NUMBER', () => {
  const res = getContactLinks('PENDING_PHONE_NUMBER', 'Hola');
  assert.equal(res.isConfigured, false);
  assert.equal(res.telHref, '#contacto');
  assert.equal(res.whatsappHref, '#contacto');
  assert.equal(res.e164, null);
});

test('getContactLinks formats 10-digit US numbers and formatted E.164 numbers', () => {
  const plain = getContactLinks('4795550199', 'Hola presupuesto');
  assert.equal(plain.isConfigured, true);
  assert.equal(plain.e164, '+14795550199');
  assert.equal(plain.display, '(479) 555-0199');
  assert.equal(plain.telHref, 'tel:+14795550199');
  assert.equal(
    plain.whatsappHref,
    'https://wa.me/14795550199?text=Hola%20presupuesto',
  );

  const formatted = getContactLinks('+1 (479) 555-0199', 'Hola');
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

test('buildJsonLd omits placeholder telephone/sameAs and includes real ones', () => {
  const copy = content.es;
  const pendingSchema = buildJsonLd(siteConfig, copy);
  assert.equal(pendingSchema['@type'], 'HousePainter');
  assert.equal('telephone' in pendingSchema, false);
  assert.equal('sameAs' in pendingSchema, false);
  assert.equal(pendingSchema.address.streetAddress, '1310 Young St');

  const liveSchema = buildJsonLd(
    {
      ...siteConfig,
      phone: '+1 (479) 555-0199',
      socials: {
        ...siteConfig.socials,
        facebook: 'https://facebook.com/jordanspainting',
      },
    },
    copy,
  );
  assert.equal(liveSchema.telephone, '+14795550199');
  assert.deepEqual(liveSchema.sameAs, ['https://facebook.com/jordanspainting']);
});

test('dist build output contains valid SEO, single h1, JSON-LD, WebP assets, and sitemap', () => {
  const distDir = path.resolve(process.cwd(), 'dist');
  const htmlPath = path.join(distDir, 'index.html');
  assert.equal(fs.existsSync(htmlPath), true, 'dist/index.html must exist (run npm run build first)');

  const html = fs.readFileSync(htmlPath, 'utf8');

  const h1Matches = html.match(/<h1\b/g) ?? [];
  assert.equal(h1Matches.length, 1, 'Expected exactly one <h1> on the page');

  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/jordanspaintingandremodeling\.com\/?"/,
  );
  assert.match(html, /property="og:title"/);
  assert.match(html, /property="og:description"/);
  assert.match(
    html,
    /property="og:image" content="https:\/\/jordanspaintingandremodeling\.com\/og-image\.jpg"/,
  );
  assert.doesNotMatch(html, /tel:PENDING_PHONE_NUMBER/);
  assert.doesNotMatch(html, /wa\.me\/PENDING_PHONE_NUMBER/);

  const ldMatch = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  assert.ok(ldMatch, 'JSON-LD script must be present');
  const ld = JSON.parse(ldMatch[1]);
  assert.equal(ld['@type'], 'HousePainter');
  assert.equal(ld.address.addressLocality, 'Springdale');

  assert.equal(fs.existsSync(path.join(distDir, 'robots.txt')), true);
  assert.equal(fs.existsSync(path.join(distDir, 'favicon.svg')), true);
  assert.equal(fs.existsSync(path.join(distDir, 'og-image.jpg')), true);
  assert.equal(fs.existsSync(path.join(distDir, 'sitemap-index.xml')), true);

  const webpFiles = fs
    .readdirSync(path.join(distDir, '_astro'))
    .filter((file) => file.endsWith('.webp'));
  assert.ok(webpFiles.length >= 4, 'Expected Astro to generate WebP images');
});
