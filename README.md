# Jordan's Painting & Remodeling — Landing Page

Sitio web estático construido con **Astro** y **Tailwind CSS** para **Jordan's Painting & Remodeling** (Springdale, AR), listo para desplegar en **Hostinger**.

## Requisitos

- Node.js 22+
- npm 10+

## Comandos

```bash
npm install      # Instala dependencias
npm run dev      # Servidor local de desarrollo (http://localhost:4321)
npm run build    # Genera el sitio estático optimizado en dist/
npm run preview  # Previsualiza el build de producción
npm test         # Valida configuración, helpers de contacto y build en dist/
```

## Configuración antes de publicar

Edita un solo archivo: [`src/config/site.ts`](src/config/site.ts).

1. **Teléfono y WhatsApp:** reemplaza `phone: 'PENDING_PHONE_NUMBER'` por el número final del cliente (ej. `'+1 (479) 555-0199'`). Esto activa automáticamente todos los enlaces `tel:`, WhatsApp (`wa.me`) y el campo `telephone` en JSON-LD.
2. **Redes sociales:** sustituye los `'#'` en `siteConfig.socials` por las URLs reales (`https://...`) de Facebook, Instagram, TikTok y Google Business.
3. **Dirección o idioma:** todos los datos del negocio y textos en español viven en `src/config/site.ts` (objeto `content.es`), listos para duplicarse a inglés (`content.en`) si el cliente lo solicita.

## Despliegue en Hostinger

1. Ejecuta `npm run build`.
2. Sube el **contenido** de la carpeta `dist/` directamente dentro de `public_html/` del dominio `https://jordanspaintingandremodeling.com` en Hostinger (File Manager o FTP).
