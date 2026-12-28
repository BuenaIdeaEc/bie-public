// Plataformas y herramientas con las que trabaja BIE.
// En la portada cada una es un cubo: cara negra (nombre y para qué la usamos) y cara con el color y el logotipo de la marca.
// `fondo` es el color propio de la marca; `negra` pone la letra en negro cuando ese color es muy claro.
// `ficha` deja el logotipo sobre blanco dentro del cubo: los de Google solo van con sus colores.
// `solo` = el logotipo ya trae el nombre escrito. `permiso` = la marca pide autorización para mostrar su logotipo (normas leídas el 28/12/2026).
export interface Herramienta { nombre: string; uso: string; fondo: string; logo: string; negra?: boolean; ficha?: boolean; solo?: boolean; permiso?: boolean }

export const HERRAMIENTAS: Herramienta[] = [
  { nombre: 'WhatsApp Business', uso: 'Atención y ventas', fondo: '#1daa61', logo: 'whatsapp-blanco' },
  { nombre: 'Claude', uso: 'Sistemas con IA', fondo: '#d97757', logo: 'claude', permiso: true },
  { nombre: 'Meta', uso: 'Publicidad', fondo: '#0064e0', logo: 'meta', permiso: true },
  { nombre: 'Google Ads', uso: 'Anuncios', fondo: '#4285f4', logo: 'google-ads', ficha: true, permiso: true },
  { nombre: 'TikTok', uso: 'Video corto', fondo: '#080808', logo: 'tiktok', permiso: true },
  { nombre: 'Canva', uso: 'Diseño', fondo: '#8b3dff', logo: 'canva', solo: true, permiso: true },
  { nombre: 'Nano Banana', uso: 'Imágenes con IA', fondo: '#fbbc04', logo: 'nano-banana', negra: true, permiso: true },
  { nombre: 'ElevenLabs', uso: 'Voz con IA', fondo: '#ffffff', logo: 'elevenlabs', negra: true },
  { nombre: 'YouTube', uso: 'Video y anuncios', fondo: '#ff0000', logo: 'youtube', permiso: true },
  { nombre: 'Supabase', uso: 'Bases de datos', fondo: '#006239', logo: 'supabase' },
  { nombre: 'Gmail', uso: 'Correo', fondo: '#ea4335', logo: 'gmail', ficha: true, permiso: true },
  { nombre: 'Netlify', uso: 'Páginas en línea', fondo: '#01d4e5', logo: 'netlify', negra: true },
  { nombre: 'Instagram', uso: 'Contenido', fondo: 'radial-gradient(circle at 28% 108%,#fdd073 0,#fdb04f 12%,#fd5949 40%,#d6249f 66%,#5b51d8 100%)', logo: 'instagram-blanco' },
  { nombre: 'GitHub', uso: 'Código', fondo: '#080808', logo: 'github', permiso: true },
  { nombre: 'Higgsfield', uso: 'Video con IA', fondo: '#dafd55', logo: 'higgsfield', negra: true },
  { nombre: 'Facebook', uso: 'Páginas y anuncios', fondo: '#0866ff', logo: 'facebook-blanco' },
  { nombre: 'OpenAI', uso: 'Imágenes con IA', fondo: '#10a37f', logo: 'openai' },
  { nombre: 'Google Maps', uso: 'Ficha del negocio', fondo: '#34a853', logo: 'google-maps', ficha: true, permiso: true },
  { nombre: 'Buffer', uso: 'Publicar en redes', fondo: '#ffffff', logo: 'buffer', negra: true },
  { nombre: 'Grok', uso: 'Agentes de IA', fondo: '#080808', logo: 'grok' },
];

// true = las marcas con `permiso` muestran su nombre en vez del logotipo, sobre el mismo color.
export const SOLO_LOGOS_LIBRES = false;

// Las que pasan por el cubo gigante, en este orden, antes de que se abra la pared con todas.
export const EN_GRANDE = ['WhatsApp Business', 'Claude', 'Meta', 'YouTube', 'ElevenLabs', 'Instagram'];
