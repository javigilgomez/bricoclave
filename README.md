# BricoClave (`bricoclave.es`)

Sitio estático en Astro con guías técnicas de bricolaje, seguridad y mejora del hogar en España.

## Requisitos

- Node.js 22.23.4 o superior (recomendado: 24)
- npm

## Desarrollo local

```bash
npm install
cp .env.example .env
npm run dev
```

La variable `PUBLIC_AMAZON_TAG` define el tag de Afiliados de Amazon España. Si no está definida, el sitio usa `bricoclave-21`.

```bash
PUBLIC_AMAZON_TAG=tu-tag-21 npm run build
npm run preview
```

`npm run build` genera el sitio estático en `dist/`, con sitemap.

## Despliegue: GitHub Pages + Cloudflare DNS-only

El hosting es GitHub Pages. Cloudflare se usa solo como DNS, con el proxy desactivado (nube gris / DNS only), para que el tráfico llegue directo a GitHub Pages.

### 1. Repositorio en GitHub

1. Sube este proyecto a un repositorio de GitHub.
2. En **Settings → Pages**, elige **GitHub Actions** como fuente.
3. Opcional: en **Settings → Secrets and variables → Actions → Variables**, crea `PUBLIC_AMAZON_TAG` con tu tag real.

El workflow `.github/workflows/deploy.yml` se ejecuta en cada push a `main`: instala, ejecuta `npm run build` y publica `dist/`.

### 2. Dominio en GitHub Pages

1. En **Settings → Pages → Custom domain**, escribe `bricoclave.es` y guarda.
2. El archivo `public/CNAME` ya contiene `bricoclave.es`.
3. En `astro.config.mjs`, `site` es `https://bricoclave.es`. No hace falta `base`: el sitio vive en la raíz del dominio.

### 3. DNS en Cloudflare (DNS only)

Deja todos estos registros en **DNS only** (nube gris). No actives el proxy naranja.

| Tipo | Nombre | Contenido |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `<usuario>.github.io` |

Sustituye `<usuario>` por tu usuario u organización de GitHub, sin el nombre del repositorio.

Cuando GitHub emita el certificado, activa **Enforce HTTPS** en Pages.

### 4. Comprobar

```bash
dig bricoclave.es +short
dig www.bricoclave.es +short
```

El ápex debe resolver a las IP de GitHub Pages. `www` debe apuntar a `<usuario>.github.io`.
