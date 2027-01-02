export const SITE = {
  name: 'BricoClave',
  domain: 'bricoclave.es',
  url: 'https://bricoclave.es',
  tagline:
    'Guías técnicas de herramientas, seguridad y mejora del hogar en España',
  locale: 'es-ES',
  lang: 'es-ES',
  reviewedLabel: 'diciembre 2026',
  reviewedISO: '2026-12-31',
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
    kicker: 'Taladros y plataformas 18V',
    summary:
      'Taladros percutores, atornilladores y compatibilidad real de baterías 18V/20V en Makita LXT, Bosch Professional, DeWalt XR y Einhell.',
  },
  {
    href: '/seguridad-hogar/',
    code: '02',
    title: 'Seguridad del hogar',
    shortTitle: 'Seguridad',
    kicker: 'Cerraduras, bombines y escudos',
    summary:
      'Cilindros de perfil europeo, medida exterior × interior en milímetros, protección antibumping y escudos acorazados para puerta de entrada.',
  },
  {
    href: '/eficiencia-energetica/',
    code: '03',
    title: 'Eficiencia energética',
    shortTitle: 'Eficiencia',
    kicker: 'Calderas y termostatos',
    summary:
      'Termostatos modulantes OpenTherm, eBUS y EMS para calderas murales en España, compatibilidad por fabricante y control térmico.',
  },
  {
    href: '/medicion-laser/',
    code: '04',
    title: 'Medición láser',
    shortTitle: 'Medición',
    kicker: 'Niveles láser y replanteo',
    summary:
      'Niveles láser 360° y de líneas cruzadas, precisión en mm/m, visibilidad de haz verde o rojo y trípodes para reforma interior.',
  },
  {
    href: '/exterior-riego/',
    code: '05',
    title: 'Exterior y riego',
    shortTitle: 'Exterior',
    kicker: 'Terrazas, presión y jardín',
    summary:
      'Hidrolimpiadoras de agua fría evaluadas por caudal (l/h) y motor, junto a riego programado para patio, terraza y lavado de coche.',
  },
] as const;

export const guides = [
  {
    href: '/rebajas-enero/que-herramientas-comprar-rebajas-enero/',
    cluster: '/rebajas-enero/',
    category: 'Rebajas de enero',
    readTime: '7 min',
    specTag: 'Por presupuesto · 18V · Enero 2027',
    image: '/images/hero-taller.jpg',
    imageAlt: 'Banco de taller con herramientas eléctricas, brocas y accesorios ordenados',
    title: 'Rebajas de enero 2027: qué herramientas comprar y cuáles pueden esperar',
    dek: 'Compras de bricolaje ordenadas por presupuesto y por la plataforma 18V que ya tienes, con lo que puede esperar a primavera.',
  },
  {
    href: '/rebajas-enero/regalos-reyes-bricolaje/',
    cluster: '/rebajas-enero/',
    category: 'Regalos de Reyes',
    readTime: '6 min',
    specTag: 'Por presupuesto · Última hora · Reyes 2027',
    image: '/images/hero-taller.jpg',
    imageAlt: 'Banco de taller con herramientas eléctricas, brocas y accesorios ordenados',
    title: 'Regalos de Reyes de bricolaje de última hora, por presupuesto',
    dek: 'Flexómetro, destornilladores, detector de pared, atornillador y nivel láser para regalar a quien hace bricolaje, con para quién es cada uno.',
  },
  {
    href: '/herramientas-bateria/mejores-taladros-percutores-18v-ladrillo-hormigon/',
    cluster: '/herramientas-bateria/',
    category: 'Herramientas a batería',
    readTime: '9 min',
    specTag: '48–65 Nm · 13 mm · Percusión',
    image: '/images/guia-taladros.jpg',
    imageAlt: 'Taladro percutor 18V sin cable con portabrocas de 13 mm, batería de litio y brocas de widia sobre banco de taller',
    title: 'Mejores taladros percutores 18V sin cable para pared de ladrillo y hormigón en España',
    dek: 'Par en Nm, impactos por minuto y portabrocas metálico de 13 mm para ladrillo hueco doble, macizo y hormigón vibrado.',
  },
  {
    href: '/herramientas-bateria/compatibilidad-baterias-18v-makita-bosch-dewalt-einhell/',
    cluster: '/herramientas-bateria/',
    category: 'Herramientas a batería',
    readTime: '8 min',
    specTag: 'LXT · AMPShare · XR · PXC',
    image: '/images/guia-taladros.jpg',
    imageAlt: 'Taladro combinado brushless 18V con batería y juego de brocas sobre banco de madera de taller',
    title: 'Compatibilidad de baterías 18V: Makita, Bosch, DeWalt y Einhell',
    dek: 'Mismo voltaje nominal, carriles incompatibles. Tabla de plataformas, alianzas oficiales y límites de los adaptadores.',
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
    dek: 'Norma EN 1303, leva larga o corta, medida 30×40 y ajuste del escudo para elegir cilindro por cotas reales.',
  },
  {
    href: '/eficiencia-energetica/termostatos-modulantes-opentherm-ebus-espana/',
    cluster: '/eficiencia-energetica/',
    category: 'Eficiencia energética',
    readTime: '8 min',
    specTag: 'OpenTherm · eBUS · EMS',
    image: '/images/guia-termostato.jpg',
    imageAlt: 'Termostato digital modulante instalado en pared blanca mostrando temperatura de calefacción',
    title: 'Termostatos modulantes en España: OpenTherm, eBUS, EMS y qué caldera admite qué',
    dek: 'Diferencia entre control on/off y modulación real en calderas Vaillant, Junkers, Baxi, Saunier Duval y Ferroli.',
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
    dek: 'Autonivelación, precisión en mm/m, grado IP y color del haz. Cuándo basta un cruzado de dos líneas.',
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
    dek: 'Caudal real en litros/hora, presión útil en bar y motor de inducción frente a escobillas para terraza y coche.',
  },
] as const;

export const tools = [
  {
    href: '/herramientas/calculadora-bombin/',
    badge: 'COTAS A×B MM',
    cta: 'Abrir calculadora',
    title: 'Calculadora de bombín europeo',
    summary:
      'Introduce grosor de puerta, cotas A y B y tipo de escudo para obtener la medida exacta (30×40, 35×45) sin que asome a la calle.',
  },
  {
    href: '/herramientas/selector-ecosistema-18v/',
    badge: 'PLATAFORMAS 18V / 20V',
    cta: 'Lanzar selector',
    title: 'Selector de ecosistema 18V / 20V',
    summary:
      'Filtra por uso, presupuesto y máquinas que ya tienes en casa para elegir plataforma 18V o quedarte con tu taladro con cable.',
  },
] as const;

export type Crumb = { href: string; label: string };

export function canonicalUrl(pathname: string): string {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return new URL(path, SITE.url).toString();
}
