// Reseñas que los clientes dejaron en la ficha de Google de BIE.
// Se copian tal cual (nombre, palabras y ortografía). Nada redactado por BIE.
// `url` solo si la reseña abre en Google para cualquiera, sin iniciar sesión; si no, se publica sin enlace.
// `negocio` es la web del cliente (opcional).
export interface Resena { nombre: string; sector: string; negocio?: { nombre: string; url: string }; estrellas: number; texto: string; url?: string }

export const RESENAS: Resena[] = [
  {
    // octubre de 2026; comprobada en público el 2026-12-28
    nombre: 'OSCAR CAICHO', sector: 'Conferencias y clínica', estrellas: 5,
    texto: 'Comprometido en trabajar con calidad y calidez!! Siempre basada cada acción en la mejor evidencia científica disponible',
    url: 'https://maps.app.goo.gl/pM343LyK2EFTKVnj6',
  },
  {
    // octubre de 2026; Google no la muestra en público (2026-12-28): sin enlace
    nombre: 'Pao González Obando', negocio: { nombre: 'Tasting Ecuador', url: 'https://tasting-ecuador.com' }, sector: 'Experiencias gastronómicas · Cuenca', estrellas: 5,
    texto: 'Podría decir toda una lista de lo que me ha ayudado BIE en mi negocio, pero lo resumo así: me ha agilizado mucho trabajo por ende ahorro tiempo, diseña y se encarga de mis redes y comunicación así que ahorro dinero, siempre están atentos a mi requerimientos y hasta me crearon un sistema personalizado para mí negocio! Así que lo super recomiendo.',
  },
  {
    // octubre de 2026; Google no la muestra en público (2026-12-28): sin enlace
    nombre: 'lourdes galindo', sector: 'Luway · Moda en vivo', estrellas: 5,
    texto: 'Como CEO de Luway, trabajar con BIE nos ha proporcionado herramientas de avanzada que nos permite agilizar inventarios, cobros, estadísticas, contabilidad y demás soportes que facilitan y mejoran resultados',
  },
];

// Redes de BIE. Solo se muestran las que tienen enlace.
export const REDES: { nombre: string; handle: string; url?: string; desc: string }[] = [
  { nombre: 'Instagram', handle: '@businessintelligence.ec', url: 'https://instagram.com/businessintelligence.ec', desc: 'Casos reales, decisiones y aprendizajes de cada implementación.' },
  { nombre: 'WhatsApp', handle: '097 874 8804', url: 'https://wa.me/593978748804?text=' + encodeURIComponent('Hola, vengo de la web de BIE.\n\n— Origen: web/home/redes/es'), desc: 'El canal donde pasa todo: escríbenos y seguimos ahí.' },
  { nombre: 'TikTok', handle: '', desc: 'Tecnología explicada en un minuto.' },
  { nombre: 'LinkedIn', handle: '', desc: 'Análisis de negocio para directores y dueños.' },
];
