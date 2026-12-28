// Plataformas y herramientas con las que trabaja BIE.
// En la portada cada una es un cubo: cara negra (nombre y para qué la usamos) y cara con el color y el logotipo de la marca.
// `fondo` es el color propio de la marca; `negra` pone la letra en negro cuando ese color es muy claro.
// Los de Google van directos sobre blanco, porque solo se muestran con sus colores.
// El orden es el de aparición: primero la inteligencia artificial, Canva al final. Dots va con su nombre porque OpenAI no publica un logotipo propio.
// `solo` = el logotipo ya trae el nombre escrito. `permiso` = la marca pide autorización para mostrar su logotipo (normas leídas el 28/12/2026).
export interface Herramienta { nombre: string; uso: string; fondo: string; logo: string; negra?: boolean; solo?: boolean; permiso?: boolean }

export const HERRAMIENTAS: Herramienta[] = [
  { nombre: 'Claude', uso: 'Sistemas con IA', fondo: '#d97757', logo: 'claude', permiso: true },
  { nombre: 'Claude Duet', uso: 'Agente de IA', fondo: '#fafaf8', logo: 'claude-duet', negra: true, permiso: true },
  { nombre: 'OpenAI', uso: 'Imágenes con IA', fondo: '#10a37f', logo: 'openai' },
  { nombre: 'Dots', uso: 'Agentes de ChatGPT', fondo: '#ffffff', logo: '', negra: true },
  { nombre: 'Grok', uso: 'Agentes de IA', fondo: '#080808', logo: 'grok' },
  { nombre: 'Meta', uso: 'Publicidad', fondo: '#0064e0', logo: 'meta', permiso: true },
  { nombre: 'GitHub', uso: 'Código', fondo: '#080808', logo: 'github', permiso: true },
  { nombre: 'Netlify', uso: 'Páginas en línea', fondo: '#01d4e5', logo: 'netlify', negra: true },
  { nombre: 'ElevenLabs', uso: 'Voz con IA', fondo: '#ffffff', logo: 'elevenlabs', negra: true },
  { nombre: 'Nano Banana', uso: 'Imágenes con IA', fondo: '#fbbc04', logo: 'nano-banana', negra: true, permiso: true },
  { nombre: 'Higgsfield', uso: 'Video con IA', fondo: '#dafd55', logo: 'higgsfield', negra: true },
  { nombre: 'Supabase', uso: 'Bases de datos', fondo: '#006239', logo: 'supabase' },
  { nombre: 'Google Ads', uso: 'Anuncios', fondo: '#ffffff', logo: 'google-ads', negra: true, permiso: true },
  { nombre: 'WhatsApp Business', uso: 'Atención y ventas', fondo: '#1daa61', logo: 'whatsapp-blanco' },
  { nombre: 'Instagram', uso: 'Contenido', fondo: 'radial-gradient(circle at 28% 108%,#fdd073 0,#fdb04f 12%,#fd5949 40%,#d6249f 66%,#5b51d8 100%)', logo: 'instagram-blanco' },
  { nombre: 'Gmail', uso: 'Correo', fondo: '#ffffff', logo: 'gmail', negra: true, permiso: true },
  { nombre: 'YouTube', uso: 'Video y anuncios', fondo: '#ff0000', logo: 'youtube', permiso: true },
  { nombre: 'Buffer', uso: 'Publicar en redes', fondo: '#ffffff', logo: 'buffer', negra: true },
  { nombre: 'TikTok', uso: 'Video corto', fondo: '#080808', logo: 'tiktok', permiso: true },
  { nombre: 'Google Maps', uso: 'Ficha del negocio', fondo: '#ffffff', logo: 'google-maps', negra: true, permiso: true },
  { nombre: 'Facebook', uso: 'Páginas y anuncios', fondo: '#0866ff', logo: 'facebook-blanco' },
  { nombre: 'Canva', uso: 'Diseño', fondo: '#8b3dff', logo: 'canva', solo: true, permiso: true },
];

// true = las marcas con `permiso` muestran su nombre en vez del logotipo, sobre el mismo color.
export const SOLO_LOGOS_LIBRES = false;
