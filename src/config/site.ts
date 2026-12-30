export const SITE = {
  name: 'BricoClave',
  domain: 'bricoclave.es',
  url: 'https://bricoclave.es',
  tagline:
    'Guías técnicas de herramientas, seguridad y mejora del hogar en España',
  locale: 'es-ES',
  lang: 'es-ES',
  reviewedLabel: 'diciembre 2026',
  reviewedISO: '2026-12-15',
  amazonDisclosure:
    'En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables.',
  amazonRel: 'nofollow sponsored noopener noreferrer',
} as const;

export const amazonTag =
  import.meta.env.PUBLIC_AMAZON_TAG || 'bricoclave-21';

export function amazonSearchUrl(query: string): string {
  const url = new URL('https://www.amazon.es/s');
  url.searchParams.set('k', query);
  url.searchParams.set('tag', amazonTag);
  return url.toString();
}

export function amazonProductUrl(asinOrQuery: string): string {
  const value = asinOrQuery.trim();
  if (/^[A-Z0-9]{10}$/i.test(value)) {
    const url = new URL(`https://www.amazon.es/dp/${value.toUpperCase()}`);
    url.searchParams.set('tag', amazonTag);
    return url.toString();
  }
  return amazonSearchUrl(value);
}

export const clusters = [
  {
    href: '/herramientas-bateria/',
    code: '01',
    title: 'Herramientas a batería',
    shortTitle: 'Batería 18V',
    kicker: 'Ecosistemas 18V / 20V',
    summary:
      'Makita LXT, Bosch Professional, Bosch verde, DeWalt XR y Einhell: qué batería entra en qué máquina, y cuándo no merece la pena cambiar de carril.',
  },
  {
    href: '/seguridad-hogar/',
    code: '02',
    title: 'Seguridad del hogar',
    shortTitle: 'Seguridad',
    kicker: 'Bombines y escudos',
    summary:
      'Perfil europeo, medida A×B, antibumping y escudo. Cómo no dejar el cilindro asomando a la calle.',
  },
  {
    href: '/eficiencia-energetica/',
    code: '03',
    title: 'Eficiencia energética',
    shortTitle: 'Eficiencia',
    kicker: 'OpenTherm, eBUS y EMS',
    summary:
      'Termostatos modulantes en calderas españolas. Primero el protocolo; después el wifi.',
  },
  {
    href: '/medicion-laser/',
    code: '04',
    title: 'Medición láser',
    shortTitle: 'Láser',
    kicker: 'Niveles 360 y diagnóstico',
    summary:
      'Láser de líneas cruzadas o 360, verde o rojo, precisión en mm/m. Qué sirve en un piso y qué es de obra.',
  },
  {
    href: '/exterior-riego/',
    code: '05',
    title: 'Exterior y riego',
    shortTitle: 'Exterior',
    kicker: 'Presión y agua',
    summary:
      'Hidrolimpiadoras para terraza y coche, y riego automatizado sin convertir el patio en una obra hidráulica.',
  },
] as const;

export const guides = [
  {
    href: '/herramientas-bateria/compatibilidad-baterias-18v-makita-bosch-dewalt-einhell/',
    cluster: '/herramientas-bateria/',
    category: 'Baterías 18V / 20V',
    readTime: '8 min',
    specTag: 'LXT · AMPShare · XR · PXC',
    image: '/images/guia-taladros.jpg',
    imageAlt: 'Taladro combinado brushless 18V con batería y juego de brocas sobre banco de madera de taller',
    title: 'Compatibilidad de baterías 18V: Makita, Bosch, DeWalt y Einhell',
    dek: 'Mismo voltaje, distinto carril. Tabla de plataformas, alianzas y lo que un adaptador de terceros no arregla.',
  },
  {
    href: '/seguridad-hogar/mejores-bombines-antibumping-perfil-europeo/',
    cluster: '/seguridad-hogar/',
    category: 'Seguridad del hogar',
    readTime: '9 min',
    specTag: 'EN 1303 · Cotas A×B mm',
    image: '/images/guia-bombin.jpg',
    imageAlt: 'Bombín de perfil europeo de latón y níquel con llaves de puntos y regla metálica en milímetros',
    title: 'Bombines antibumping de perfil europeo: cómo elegirlos y medirlos',
    dek: 'EN 1303, leva, medida 30×40 y escudo. Criterio de cerrajería, sin listas de «los 10 mejores» inventadas.',
  },
  {
    href: '/eficiencia-energetica/termostatos-modulantes-opentherm-ebus-espana/',
    cluster: '/eficiencia-energetica/',
    category: 'Eficiencia energética',
    readTime: '8 min',
    specTag: 'OpenTherm · eBUS · EMS',
    image: '/images/guia-termostato.jpg',
    imageAlt: 'Termostato inteligente minimalista instalado en pared de salón moderno junto a panelado de roble',
    title: 'Termostatos modulantes OpenTherm y eBUS en España',
    dek: 'On/off, OpenTherm, eBUS y EMS. Qué pierde una caldera de condensación si solo le pones un relé.',
  },
  {
    href: '/medicion-laser/mejores-niveles-laser-360-bricolaje/',
    cluster: '/medicion-laser/',
    category: 'Medición láser',
    readTime: '7 min',
    specTag: '±0,3 mm/m · Haz verde',
    image: '/images/guia-laser.jpg',
    imageAlt: 'Nivel láser de líneas verdes sobre trípode proyectando planos horizontal y vertical en obra interior',
    title: 'Niveles láser 360 para bricolaje: especificaciones que sí importan',
    dek: 'Autonivelación, alcance, IP y color del haz. Cuándo un cruzado de dos líneas te sobra.',
  },
  {
    href: '/exterior-riego/mejores-hidrolimpiadoras-presion-hogar/',
    cluster: '/exterior-riego/',
    category: 'Exterior y riego',
    readTime: '7 min',
    specTag: 'Bar · l/h · Motor inducción',
    image: '/images/guia-hidrolimpiadora.jpg',
    imageAlt: 'Lanza de hidrolimpiadora limpiando baldosas de terraza de piedra con contraste entre zona limpia y musgo',
    title: 'Hidrolimpiadoras para el hogar: presión, caudal y motor',
    dek: 'Bar no es lo mismo que litros por hora. Qué máquina limpia una terraza y cuál solo hace ruido.',
  },
] as const;

export const tools = [
  {
    href: '/herramientas/calculadora-bombin/',
    badge: 'COTAS A×B MM',
    cta: 'Abrir calculadora',
    title: 'Calculadora de bombín europeo',
    summary:
      'Grosor de puerta, cotas A y B y tipo de escudo. Devuelve una medida exacta tipo 30×40 o 35×45 sin pasarte hacia la calle.',
  },
  {
    href: '/herramientas/selector-ecosistema-18v/',
    badge: 'PLATAFORMAS 18V / 20V',
    cta: 'Lanzar selector',
    title: 'Selector de ecosistema 18V / 20V',
    summary:
      'Uso, presupuesto y herramientas prioritarias. Te dice en qué carril quedarte, o si no hace falta comprar nada.',
  },
] as const;

export type Crumb = { href: string; label: string };

export function canonicalUrl(pathname: string): string {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return new URL(path, SITE.url).toString();
}
