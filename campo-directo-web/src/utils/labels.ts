/**
 * Sistema de Etiquetado y Nombrado — HuevosCampesinos
 * Sección 3.2 del documento de Arquitectura de la Información
 * Universidad del Cauca, 2026
 *
 * Fuente única de verdad para todas las etiquetas visibles, vocabulario controlado
 * y metadatos de la plataforma. Garantiza coherencia semántica entre vistas.
 */

// ─── Marca / Brand ────────────────────────────────────────────────────────────

export const BRAND = {
  name: 'HuevosCampesinos',
  namePart1: 'Huevos',
  namePart2: 'Campesinos',
  tagline: 'Frescura rural directa a tu hogar',
  description:
    'Conecta con productores del Cauca, elimina intermediarios y apoya el trabajo de nuestro campo.',
  location: 'Popayán, Cauca, Colombia',
  copyright: '© 2026 Huevos Campesinos · Popayán, Cauca · Universidad del Cauca',
  institution: 'Universidad del Cauca',
  course: 'Arquitectura de la Información para Ambientes Digitales',
};

// ─── Etiquetas de navegación global (Sección 3.2 y 3.3) ──────────────────────

export const NAV_LABELS = {
  home: 'Inicio',
  products: 'Productos',
  producers: 'Productores',
  map: 'Mapa',
  search: 'Buscar',
  account: 'Mi Cuenta',
  publish: 'Vender',
  messages: 'Mensajes',
  favorites: 'Favoritos',
  dashboard: 'Panel',
  login: 'Ingresar',
  register: 'Registrarse',
  logout: 'Cerrar sesión',
  producer: 'Productor',
  consumer: 'Consumidor',
};

// ─── Etiquetas de contenido visibles / rótulos (Sección 3.2) ─────────────────

export const CONTENT_LABELS = {
  pricePerUnit: 'Precio por unidad',
  pricePerTray: 'Precio por cubeta',
  availableToday: 'Disponible hoy',
  neighborhood: 'Vereda',
  producer: 'Productor',
  contact: 'Contactar',
  viewDetail: 'Ver detalle',
  viewProfile: 'Ver perfil',
  location: 'Ubicación approximada',
  reviews: 'Reseñas',
  distance: 'Distancia',
  availability: 'Disponibilidad',
  presentation: 'Presentación',
  productType: 'Tipo de producto',
  certification: 'Certificaciones',
  call: 'Llamar',
  sendMessage: 'Enviar mensaje',
  viewAll: 'Ver todos',
  viewOnMap: 'Ver todos en el mapa',
  about: 'Sobre el productor',
  catalog: 'Catálogo de productos',
  rating: 'Puntuación',
  sales: 'Ventas',
  responseTime: 'Respuesta',
  noResults: 'Sin resultados',
  loading: 'Cargando...',
};

// ─── Vocabulario controlado — términos preferidos y sinónimos (Sección 2.3.5) ─

export const CONTROLLED_VOCABULARY = {
  presentations: {
    cubeta: {
      preferred: 'Cubeta (30 unidades)',
      synonyms: ['Panel', 'panal de 30', 'cartón'],
    },
    panal: {
      preferred: 'Panal (12 unidades)',
      synonyms: ['Media cubeta', 'medio panal'],
    },
    docena: {
      preferred: 'Docena (12 unidades)',
      synonyms: ['12 huevos'],
    },
    unidad: {
      preferred: 'Unidad',
      synonyms: ['huevo', 'pieza'],
    },
  },
  productTypes: {
    criollo: {
      preferred: 'Huevos Criollos',
      synonyms: ['Huevo campesino', 'de campo', 'casero'],
    },
    ecologico: {
      preferred: 'Huevos Ecológicos',
      synonyms: ['Orgánico', 'de pastoreo'],
    },
    doble_yema: {
      preferred: 'Huevos Doble Yema',
      synonyms: ['Doble yema', 'dos yemas'],
    },
    campesino: {
      preferred: 'Huevos Campesinos',
      synonyms: ['Huevo de campo', 'rural'],
    },
    codorniz: {
      preferred: 'Huevos de Codorniz',
      synonyms: ['Codorniz'],
    },
  },
  geography: {
    vereda: {
      preferred: 'Vereda',
      synonyms: ['Sector', 'corregimiento'],
    },
    municipio: {
      preferred: 'Municipio',
      synonyms: ['Pueblo', 'localidad'],
    },
  },
};

// ─── Etiquetas de tipo de producto (badges y filtros) ────────────────────────

export const PRODUCT_TYPE_LABELS: Record<string, string> = {
  criollo: 'Huevos Criollos',
  ecologico: 'Huevos Ecológicos',
  doble_yema: 'Huevos Doble Yema',
  campesino: 'Huevos Campesinos',
  codorniz: 'Huevos de Codorniz',
};

// ─── Etiquetas de presentación (badges y precios) ────────────────────────────

export const PRESENTATION_LABELS: Record<string, string> = {
  unidad: 'Unidad',
  panal: 'Panal (12)',
  cubeta: 'Cubeta (30)',
  docena: 'Docena (12)',
};

// ─── Etiquetas de disponibilidad (Sección 5.8 — enumerado controlado) ────────

export const AVAILABILITY_LABELS: Record<string, string> = {
  today: 'Disponible hoy',
  tomorrow: 'Disponible mañana',
  out_of_stock: 'Agotado',
};

// ─── Etiquetas de jornada de entrega (Sección 5.8) ───────────────────────────

export const DELIVERY_TIME_LABELS: Record<string, string> = {
  morning: 'Entrega en la mañana',
  afternoon: 'Entrega en la tarde',
  evening: 'Entrega en la noche',
};

// ─── Categorías de la home (Sección 2.3.4 y mockup Figura 6.3) ──────────────

export const HOME_CATEGORIES = [
  {
    type: 'criollo',
    label: 'Huevos Criollos',
    emoji: '🥚',
    color: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100',
  },
  {
    type: 'ecologico',
    label: 'Huevos Ecológicos',
    emoji: '🌿',
    color: 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100',
  },
  {
    type: 'doble_yema',
    label: 'Doble Yema',
    emoji: '⭐',
    color: 'bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100',
  },
  {
    type: 'campesino',
    label: 'Campesinos',
    emoji: '🐔',
    color: 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100',
  },
];

// ─── Etiquetas del buscador y filtros (Sección 3.4 y 5.8) ───────────────────

export const SEARCH_LABELS = {
  placeholder: 'Buscar productos o veredas...',
  headerPlaceholder: 'Buscar huevos, productores, veredas...',
  button: 'Buscar',
  filters: 'Filtros',
  orderBy: 'Ordenar por',
  relevance: 'Relevancia',
  priceLow: 'Precio: menor a mayor',
  priceHigh: 'Precio: mayor a menor',
  byRating: 'Calificación',
  byDistance: 'Distancia',
  noResults: 'No se encontraron resultados',
  popularSearches: 'Búsquedas populares',
  results: 'resultados para',
  products: 'Productos',
  producersList: 'Productores',
};

// ─── Etiquetas de secciones de la home (Mockup Figura 6.3) ───────────────────

export const HOME_LABELS = {
  heroTitle: 'Frescura rural directa a tu hogar',
  heroSubtitle:
    'Conecta con productores del Cauca, elimina intermediarios y apoya el trabajo de nuestro campo.',
  heroCta: 'Explorar Productos',
  heroCtaProducer: 'Soy Productor',
  categoriesTitle: '¿Qué estás buscando hoy?',
  producersSectionBadge: 'CERCA DE TI: POPAYÁN',
  producersSectionTitle: 'Productores destacados',
  producersSectionLink: 'Ver todos en el mapa',
  productsSectionTitle: 'Productos destacados',
  productsSectionSubtitle: 'Los favoritos de nuestra comunidad',
  productsSectionLink: 'Ver todos',
  ctaBannerTitle: '¿Eres productor en el Cauca?',
  ctaBannerSubtitle:
    'Únete a nuestra plataforma y empieza a vender tus productos directamente a clientes en la ciudad.',
  ctaBannerButton: 'Regístrate ahora',
};

// ─── Etiquetas de acciones del productor (Sección 6.4.2) ─────────────────────

export const PRODUCER_ACTION_LABELS = {
  publishProduct: 'Publicar producto',
  updateAvailability: 'Actualizar disponibilidad',
  respondMessage: 'Responder',
  editProduct: 'Editar',
  viewStats: 'Ver estadísticas',
  available: 'Disponible',
  unavailable: 'No disponible',
  availableToday: 'Disponible hoy',
  availableTomorrow: 'Disponible mañana',
  outOfStock: 'Agotado',
};

// ─── Personas (Sección 4.7) ───────────────────────────────────────────────────

export const PERSONAS = [
  {
    id: 'don-aurelio',
    name: 'Don Aurelio',
    archetype: 'Avicultor semitecnificado, jefe de hogar',
    age: 54,
    role: 'producer' as const,
    location: 'Vereda La Esperanza, Cajibío, Cauca',
    digitalLevel: 'Bajo',
    device: 'Teléfono móvil gama media',
    goal: 'Vender directo y a mejor precio; reducir dependencia del acopiador',
    needs: 'Publicar su oferta de forma muy simple; recibir contactos directos',
    frustrations: 'Formularios largos, tecnicismos, pasos confusos',
    quote: '"Yo solo quiero que me llamen directo y me paguen lo justo"',
  },
  {
    id: 'marleny',
    name: 'Marleny',
    archetype: 'Productora artesanal, venta a vecinos y acopiador',
    age: 38,
    role: 'producer' as const,
    location: 'Vereda El Carmelo, Cauca',
    digitalLevel: 'Medio-bajo',
    device: 'Teléfono móvil',
    goal: 'Ampliar su base de clientes urbanos',
    needs: 'Mostrar fotos y origen; gestionar pedidos sin complicarse',
    frustrations: 'No saber si su publicación se ve; desconfianza en pagos en línea',
    quote: '"Si es fácil de usar, lo hago todos los días"',
  },
  {
    id: 'catalina',
    name: 'Catalina',
    archetype: 'Profesional, compradora doméstica consciente',
    age: 32,
    role: 'consumer' as const,
    location: 'Popayán, Cauca',
    digitalLevel: 'Alto',
    device: 'Smartphone',
    goal: 'Comprar producto fresco y local con buen origen',
    needs: 'Filtrar por cercanía, ver origen y disponibilidad, contactar fácil',
    frustrations: 'Oferta dispersa; dudas sobre frescura y procedencia',
    quote: '"Quiero saber de qué finca viene y que esté cerca"',
  },
  {
    id: 'jorge',
    name: 'Jorge',
    archetype: 'Dueño de panadería, comprador por volumen',
    age: 45,
    role: 'consumer' as const,
    location: 'Popayán, Cauca',
    digitalLevel: 'Medio',
    device: 'Smartphone y computador',
    goal: 'Asegurar un proveedor estable y a buen precio por cubeta',
    needs: 'Comparar precio por cubeta, confirmar disponibilidad recurrente',
    frustrations: 'Inestabilidad de proveedores; precios poco claros',
    quote: '"Necesito que nunca me falte y que el precio sea claro"',
  },
];
