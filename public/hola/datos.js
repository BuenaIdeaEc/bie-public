// ═══ Lo único que se cambia para actualizar el hub ═══
// Para otra marca: se reemplaza este archivo, el logo y el color de acento en hub.css.
const DATOS = {
  marca: 'Business Intelligence Ecuador',
  whatsapp: '593978748804',
  web: 'https://businessintelligence.solutions',
  redes: [
    { id: 'ig', n: 'Instagram', u: 'https://www.instagram.com/businessintelligence.ec/' },
    { id: 'tt', n: 'TikTok', u: 'https://www.tiktok.com/@businessintelligence.ec' }
  ],

  // El evento que vende entradas. Mientras sea null, el hub pregunta qué evento quiere la gente.
  // Ejemplo: { titulo, fecha, hasta: '2027-02-06T10:00:00-05:00', lugar, precio: 80, cupos: 20, nota, pago }
  // «pago» puede ser un enlace para una entrada, o uno por cantidad: { 1: 'https://…', 2: 'https://…' }. Sin «pago», se separa por WhatsApp.
  evento: null,
  temas: ['Usar la IA en mi negocio', 'Vender por WhatsApp', 'Que me encuentren en internet'],

  // Cada video tiene su propia bienvenida. «desde» lo muestra desde esa fecha, «hasta» le cambia el texto y «quita» lo saca.
  // «palabra» es la que la gente escribe por mensaje y «hoja» la guía que recibe.
  videos: [
    { id: 'multa', hoja: '/hola/hojas/BIE-guia-MULTA.pdf', palabra: 'MULTA', desde: '2027-01-04T12:30:00-05:00',
      t: '¿Qué te sube este año?', corto: 'Multas y IESS',
      s: 'El básico está en 500 dólares, y esto cambió con él.',
      lista: [['Celular al manejar', 'USD 50'], ['No usar el cinturón', 'USD 75'], ['IESS por tu cuenta, el mínimo', 'USD 88'], ['La buena: tu décimo cuarto', 'USD 500']], ia: true,
      copia: 'El básico subió a 500 dólares en Ecuador. ¿Qué me sube a mí? Trabajo en [tu trabajo] y pago [tus pagos]. Dime el valor de antes, el de ahora y dónde lo compruebo.',
      nota: 'La IA puede equivocarse con un número. Compáralo antes de pagar.',
      fuente: 'Primicias, 26 de noviembre de 2026, y Teleamazonas.' },
    // «oculto» no aparece en la lista, pero recibe a quien llega con su palabra. Quitarlo cuando salga el video.
    { id: 'aparecer', oculto: true, puerta: 'negocio', hoja: '/hola/hojas/BIE-guia-APARECER.pdf', palabra: 'APARECER',
      t: '¿La IA recomienda tu negocio?', corto: 'Aparecer en la IA',
      s: 'Compruébalo ahora. Pregúntale como si fueras tu cliente.',
      copia: '¿Dónde compro [lo que vendes] en [tu ciudad]? Dame tres opciones con su horario, su teléfono y de dónde sacaste cada dato.', ia: true,
      nota: '¿No sales? Empieza por escribir tu horario, tus precios y tu ciudad donde cualquiera pueda leerlos. Nadie puede garantizar que una IA te recomiende.',
      fuente: 'Prueba escrita por BIE.' },
    { id: 'dinero', hoja: '/hola/hojas/BIE-guia-DEVOLVER.pdf', palabra: 'DEVOLVER', desde: '2026-12-29T12:30:00-05:00',
      t: '¿La tienda te quiere dar un vale?', corto: 'Pedir la devolución',
      s: 'Si compraste por internet, puedes pedir tu dinero. Este mensaje ya está escrito.',
      copia: 'Mi compra me llegó el [día] y quiero devolverla. Según el artículo 45 de la Ley de Defensa del Consumidor, pido mi dinero, no un vale.',
      nota: 'Quince días desde que te llegó y con el producto como vino. No aplica a comida que se daña. ¿Tienda de otro país? Mira también su política.',
      fuente: 'Ley Orgánica de Defensa del Consumidor, artículo 45.' },
    { id: 'cedula', hoja: '/hola/hojas/BIE-guia-CEDULA.pdf', palabra: 'CÉDULA', quita: '2027-01-31T23:59:59-05:00',
      t: '¿Se te caducó la cédula?', corto: 'Cédula y turnos falsos',
      s: 'Te sirve hasta el 31 de enero de 2027. El pasaporte vencido, no.',
      copia: 'Si te ofrecen un turno rápido para la cédula, no pagues ni mandes fotos: el Registro Civil no vende turnos. La cédula caducada sirve hasta el 31 de enero de 2027. Compruébalo en registrocivil.gob.ec',
      nota: 'No hay fecha de regreso del Registro Civil y la situación puede cambiar. Somos BIE, no el Registro Civil: nunca te pediremos tu cédula, una clave ni dinero.',
      fuente: 'Comunicado del Registro Civil, 27 de diciembre de 2026.',
      ig: 'https://www.instagram.com/reel/DhgJWneqx5-/', tt: 'https://www.tiktok.com/@businessintelligence.ec/video/7724423450000936210' },
    { id: 'dolar', hoja: '/hola/hojas/BIE-guia-DOLAR.pdf', palabra: 'DÓLAR',
      t: '¿Te ofrecieron un «dólar digital»?', corto: 'Dólar digital',
      s: 'Antes de entregar dinero, manda estas tres preguntas.',
      copia: 'Antes de aceptar: ¿qué empresa emite estas fichas? ¿Quién revisa que el dinero exista de verdad? ¿Me las cambia hoy por dólares, y cuánto me cobra?',
      nota: 'El «dólar digital de Ecuador» no existe. La ley que permitiría pagar con fichas parecidas todavía no rige y puede cambiar. No es consejo de inversión.',
      fuente: 'Reserva Federal (USDC, marzo de 2023), Asamblea Nacional, Primicias y Notimundo.',
      ig: 'https://www.instagram.com/reel/DhgLBXvhWbx/', tt: 'https://www.tiktok.com/@businessintelligence.ec/video/7724427203378728212' },
    { id: 'whatsapp', hoja: '/hola/hojas/BIE-guia-IPHONE.pdf', palabra: 'IPHONE',
      t: '¿Tu iPhone se quedará sin WhatsApp?', corto: 'WhatsApp en tu iPhone',
      s: 'Mándale estos pasos a quien nunca actualiza.',
      copia: 'Actualiza tu iPhone: guarda una copia de tus chats, entra a Configuración (o Ajustes), General, Actualización de software. Hazlo solo desde ahí, no desde un enlace que te manden.',
      nota: 'WhatsApp no ha dicho qué día de enero ni qué versiones exactas. Pide como mínimo iOS 15.5. Para Android no hay un corte anunciado.',
      fuente: 'Centro de Ayuda de WhatsApp, diciembre de 2026.',
      ig: 'https://www.instagram.com/reel/DhgDDQ_hwNi/', tt: 'https://www.tiktok.com/@businessintelligence.ec/video/7724408756666158356' },
    { id: 'sri', hasta: '2026-12-31T23:59:59-05:00',
      t: '¿Facturas con el programa gratis del SRI?', corto: 'Programa del SRI',
      s: 'Se puede descargar hasta el 31 de diciembre. Haz esto antes.',
      despues: 'El plazo para descargarlo terminó el 31 de diciembre. El reemplazo es gratis: el Facturador SRI en línea.',
      copia: '1. Copia tus facturas a otro lugar. 2. Revisa que tu firma electrónica esté vigente. 3. Entra al Facturador SRI en línea. Cada factura que emitas ahí es real: no hagas pruebas.',
      nota: 'El SRI no dice si el programa ya instalado dejará de funcionar. Los grandes contribuyentes no pueden usar el Facturador en línea.',
      fuente: 'SRI, páginas revisadas el 24 de diciembre de 2026.',
      ig: 'https://www.instagram.com/reel/DhX9ldWxqCC/', tt: 'https://www.tiktok.com/@businessintelligence.ec/video/7723243488506105095' },
    { id: 'pagina',
      t: '¿La página te pidió la tarjeta dos veces?', corto: 'Te piden la tarjeta otra vez',
      s: 'No sigas. Guarda estos pasos para cuando compres.',
      copia: 'Si una página me pide la tarjeta dos veces: 1. Cierro la página. 2. Llamo al banco con el número que está atrás de la tarjeta. 3. Activo los avisos de compra en la app del banco.',
      nota: 'También puede ser un error de la página. Ante la duda, detente y pregunta a tu banco.',
      fuente: 'ABC News Australia, 24 de diciembre de 2026.',
      ig: 'https://www.instagram.com/reel/DhZMaY8sd4c/', tt: 'https://www.tiktok.com/@businessintelligence.ec/video/7723421534689168641' },
    { id: 'voces',
      t: '¿Te llaman llorando y pidiendo dinero?', corto: 'Voces falsas con IA',
      s: 'La voz puede ser falsa. Manda esto hoy al grupo de tu familia.',
      copia: 'Familia: escojamos una palabra clave. Si alguien llama pidiendo dinero con apuro, pídanle la palabra. Si no la sabe, cuelguen y llamen ustedes al número de siempre. No la escriban aquí.',
      nota: 'Escojan la palabra en persona, no la escriban en el chat.',
      fuente: 'Entrust, noviembre de 2026, y Teleamazonas con datos de la Fiscalía.',
      ig: 'https://www.instagram.com/reel/DhTgtjHsy7i/', tt: 'https://www.tiktok.com/@businessintelligence.ec/video/7722602513588849938' },
    { id: 'pymes', puerta: 'guia',
      t: '¿Te preguntan el precio veinte veces al día?', corto: 'Contestar lo mismo',
      s: 'Copia esta respuesta. Las otras once están en la guía gratis.',
      copia: 'Hola, [nombre]. [Producto o servicio] cuesta [precio] e incluye [qué incluye]. ¿Para cuándo lo necesita?',
      nota: 'Cambia lo que está entre corchetes y guárdala en WhatsApp Business como respuesta rápida.',
      fuente: 'Mensaje escrito por BIE.',
      ig: 'https://www.instagram.com/reel/DhUQFjexuG3/', tt: 'https://www.tiktok.com/@businessintelligence.ec/video/7722709179751861510' }
  ],

  guia: {
    t: 'Deja de contestar lo mismo',
    s: '12 respuestas de WhatsApp listas para copiar.',
    pdf: '/hola/guia/BIE-12-respuestas-de-WhatsApp.pdf', nombre: 'BIE-12-respuestas-de-WhatsApp.pdf',
    grupos: [
      ['Lo que más preguntan', [
        ['precio', '¿Cuánto cuesta?', 'Hola, [nombre]. [Producto o servicio] cuesta [precio] e incluye [qué incluye]. ¿Para cuándo lo necesita?'],
        ['horario', '¿A qué hora atienden?', 'Atendemos de [día] a [día], de [hora] a [hora]. Si me dice qué día le queda bien, le separo un espacio.'],
        ['donde', '¿Dónde están?', 'Estamos en [dirección], cerca de [referencia]. Aquí tiene el mapa: [enlace]. ¿Le queda bien venir hoy?'],
        ['pago', '¿Cómo pago?', 'Puede pagar con [efectivo, transferencia o tarjeta]. Los datos de la cuenta se los envío solo desde este número. Si le llegan de otro, no transfiera y avíseme.']]],
      ['Para cerrar la venta', [
        ['hay', '¿Todavía hay?', 'Sí tenemos [producto] en [opciones]. Se lo puedo separar hasta [día y hora]. ¿Se lo separo?'],
        ['envio', '¿Hacen envíos?', 'Sí enviamos a [ciudad]. Cuesta [precio] y llega en [tiempo]. ¿A qué sector sería?'],
        ['caro', 'Está muy caro', 'Le entiendo. El precio incluye [beneficio 1] y [beneficio 2]. Si prefiere gastar menos, también está [otra opción] en [precio].'],
        ['sigo', 'Dejó de contestar', 'Hola, [nombre]. Quedó pendiente [producto o cita]. ¿Se lo separo o lo dejamos para otro momento? Como usted prefiera.']]],
      ['Para atender mejor', [
        ['cita', '¿Tiene cita disponible?', 'Tengo espacio el [día] a las [hora] o el [día] a las [hora]. ¿Cuál le queda mejor?'],
        ['recuerdo', 'Recordar una cita', 'Le recuerdo su cita de mañana, [día], a las [hora]. Si no puede venir, avíseme por aquí y le busco otra fecha.'],
        ['espere', 'Estoy ocupado', 'Recibí su mensaje. Estoy atendiendo a otra persona y le respondo antes de las [hora].'],
        ['gracias', 'Después de la compra', 'Gracias por su compra, [nombre]. ¿Nos cuenta en Google cómo le fue? Toma un minuto: [enlace].']]]
    ]
  },

  negocio: {
    tipos: [
      { id: 'clinica', n: 'Un consultorio o clínica', ver: '/salud/' },
      { id: 'tienda', n: 'Una tienda' },
      { id: 'restaurante', n: 'Un restaurante', ver: '/restaurantes/' },
      { id: 'servicio', n: 'Ofrezco un servicio' },
      { id: 'nuevo', n: 'Recién voy a empezar' }
    ],
    problemas: [
      { id: 'encuentren', n: 'No me encuentran en internet',
        hoy: 'Busca tu negocio en Google y pregúntale a una IA por lo que vendes, en tu ciudad. Anota qué dato sale mal: horario, teléfono o dirección.',
        hoyT: { clinica: 'Busca tu especialidad y tu ciudad en Google, y pregúntale lo mismo a una IA. Anota si sales y si tu horario y tu dirección están bien.', nuevo: 'Escribe en una sola frase qué vendes, dónde y cómo te compran. Esa frase va primero en tu página y en tus redes.' },
        pack: 'Página web', precio: 'USD 350 de creación y USD 25 al mes de acompañamiento', ver: '/productos/pagina-web/' },
      { id: 'compren', n: 'Me escriben y no alcanzo a contestar', guia: 1,
        hoy: 'Guarda hoy tres respuestas: precio, horario y ubicación. Están escritas en la guía gratis.',
        hoyT: { clinica: 'Guarda hoy tres respuestas: precio de la consulta, horario y ubicación. Los síntomas y los resultados los contesta siempre una persona.' },
        pack: 'Que te compren', precio: 'desde USD 247: WhatsApp Business con catálogo, asistente que contesta a toda hora y manejo de redes', ver: '/productos/asistente-inteligente-whatsapp/' },
      { id: 'solo', n: 'Todo depende de mí',
        hoy: 'Anota las cinco preguntas que en tu negocio solo tú sabes contestar. Por ahí se empieza a ordenar.',
        hoyT: { clinica: 'Anota las cinco cosas que tu recepción siempre te tiene que preguntar. Por ahí se empieza a ordenar.' },
        pack: 'Que funcione solo', precio: 'desde USD 250: tareas automáticas, registro de clientes y sistema de gestión', ver: '/productos/sistema-operativo/' },
      { id: 'sigan', n: 'Publico y casi nadie compra',
        hoy: 'Mira tus tres últimas publicaciones. ¿Dicen el precio, la ciudad y cómo comprar? Corrige la que más vistas tenga.',
        hoyT: { clinica: 'Mira tus tres últimas publicaciones. ¿Dicen qué atiendes, dónde y cómo pedir cita? Corrige la que más vistas tenga.' },
        pack: 'Que te sigan', precio: 'desde USD 450: análisis de marca y mercado, plan de contenido, página web y asesoría', ver: '/productos/gestion-redes-sociales/' }
    ],
    asesoria: { t: 'Conversación de 30 minutos, sin costo', s: 'Nos cuentas qué te pasa y te decimos qué haríamos primero. Si después quieres un estudio completo, el Análisis de Marca Esencial cuesta USD 47 con IVA incluido.', ver: '/productos/analisis-de-marca/' }
  }
};
if (typeof module !== 'undefined') module.exports = DATOS;
