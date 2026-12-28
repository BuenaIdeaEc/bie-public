// Plataformas y herramientas con las que trabaja BIE (pedido de EGO, 28/12/2026).
// Cada cubo empieza negro (nombre y para qué la usamos) y gira a `fondo`, el color de la marca, con letra blanca o, si el color es muy claro, `negra`.
// `logo` solo cuando la marca deja mostrarlo sin permiso escrito (normas leídas el 28/12/2026). Sin `logo`, sale el nombre en letra de BIE.
// El logotipo va en su versión oficial para ese fondo (blanca sobre su color): nunca se repinta con otro tono. Las marcas que son en blanco y negro van sobre blanco.
// Para sumar uno con permiso: dejar el archivo oficial en /public/images/herramientas/ y poner aquí logo y proporción (ancho ÷ alto).
// `solo`: el logotipo ya trae el nombre escrito.
export interface Herramienta { nombre: string; uso: string; fondo?: string; negra?: boolean; logo?: string; prop?: number; solo?: boolean }

export const HERRAMIENTAS: Herramienta[] = [
  { nombre: 'WhatsApp Business', uso: 'Atención y ventas', fondo: '#1daa61', logo: 'whatsapp-blanco', prop: 1 },
  { nombre: 'Google Ads', uso: 'Anuncios', fondo: '#4285f4' },
  { nombre: 'Canva', uso: 'Diseño', fondo: '#8b3dff' },
  { nombre: 'Instagram', uso: 'Contenido', fondo: '#ff0069', logo: 'instagram-blanco', prop: 1 },
  { nombre: 'OpenAI', uso: 'Imágenes con IA', logo: 'openai', prop: 4.06, solo: true },
  { nombre: 'Meta', uso: 'Publicidad', fondo: '#0064e0' },
  { nombre: 'Claude', uso: 'Sistemas con IA', fondo: '#d97757' },
  { nombre: 'Supabase', uso: 'Bases de datos', fondo: '#006239', logo: 'supabase-oscuro', prop: 5.14, solo: true },
  { nombre: 'YouTube', uso: 'Video y anuncios', fondo: '#ff0000' },
  { nombre: 'ElevenLabs', uso: 'Voz con IA', logo: 'elevenlabs', prop: 7.64, solo: true },
  { nombre: 'Facebook', uso: 'Páginas y anuncios', fondo: '#0866ff', logo: 'facebook-blanco', prop: 1 },
  { nombre: 'Nano Banana', uso: 'Imágenes con IA', fondo: '#fbbc04', negra: true },
  { nombre: 'TikTok', uso: 'Video corto', fondo: '#fe2c55' },
  { nombre: 'Netlify', uso: 'Páginas en línea', fondo: '#0a77a2', logo: 'netlify-blanco', prop: 1 },
  { nombre: 'Grok', uso: 'Agentes de IA', logo: 'grok', prop: 2.72, solo: true },
  { nombre: 'Google Maps', uso: 'Ficha del negocio', fondo: '#34a853' },
  { nombre: 'Higgsfield', uso: 'Video con IA', fondo: '#dafd55', negra: true, logo: 'higgsfield', prop: 1 },
  { nombre: 'GitHub', uso: 'Código', fondo: '#1f883d' },
  { nombre: 'Buffer', uso: 'Publicar en redes', logo: 'buffer', prop: 0.98 },
];
