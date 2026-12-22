# Jordan's Painting & Remodeling — Landing Page (EN / ES)

Sitio web estático bilingüe construido con **Astro** y **Tailwind CSS** para **Jordan's Painting & Remodeling** (Springdale, AR), listo para desplegar en **Hostinger**.

## Rutas e idiomas

- **Inglés (raíz para EE. UU.):** `/` (`https://jordanspaintingandremodeling.com/`)
- **Español:** `/es/` (`https://jordanspaintingandremodeling.com/es/`)

Ambas páginas se generan como HTML estático con selector visible **EN | ES**, etiquetas `hreflang`, `og:locale`, mapa de Google, mensajes de WhatsApp y datos estructurados `HousePainter` en su idioma correspondiente.

## Requisitos

- Node.js 22+
- npm 10+

## Comandos

```bash
npm install      # Instala dependencias
npm run dev      # Servidor local de desarrollo (http://localhost:4321)
npm run build    # Genera el sitio estático optimizado en dist/
npm run preview  # Previsualiza el build de producción
npm test         # Valida configuración, helpers bilingües y build en dist/
```

## Configuración antes de publicar

Edita un solo archivo: [`src/config/site.ts`](src/config/site.ts).

1. **Teléfono y WhatsApp:** reemplaza `phone: 'PENDING_PHONE_NUMBER'` por el número final del cliente (ej. `'+1 (479) 555-0199'`). Esto activa automáticamente todos los enlaces `tel:`, WhatsApp (`wa.me`) y el campo `telephone` en JSON-LD en ambos idiomas.
2. **Redes sociales:** sustituye los `'#'` en `siteConfig.socials` por las URLs reales (`https://...`) de Facebook, Instagram, TikTok y Google Business.
3. **Textos en inglés y español:** todos los contenidos viven centralizados en `content.en` y `content.es` dentro de `src/config/site.ts`.

## Despliegue en Hostinger

1. Ejecuta `npm run build`.
2. Sube el **contenido** de la carpeta `dist/` directamente dentro de `public_html/` del dominio `https://jordanspaintingandremodeling.com` en Hostinger (File Manager o FTP).
