// ═══ Hub de BIE ═══  Reglas: contenido en datos.js, medición en medir.js, aquí solo comportamiento.
const HUB = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D = DATOS, redN = { ig: 'Instagram', tt: 'TikTok', wa: 'WhatsApp', qr: 'código QR' };
  const ahora = () => HUB_AHORA ?? Date.now(); let HUB_AHORA = null;
  const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const videos = todos => D.videos.filter(v => (todos || !v.oculto) && (!v.desde || ahora() >= Date.parse(v.desde)) && !(v.quita && ahora() > Date.parse(v.quita)));
  const mide = (a, q) => MEDIR.cuenta(a, q);

  // ── ¿de dónde viene? ──  #dolar-tt en el borrador; ?v=dolar&r=tt (o utm_*) en la web
  const origen = { video: null, red: '' };
  const lee = () => {
    const h = decodeURIComponent(location.hash.slice(1)).toLowerCase(), q = new URLSearchParams(location.search);
    const [a, b] = PANELES[h.split('.')[0]] ? [''] : h.split('-');
    const v = llano(q.get('v') || q.get('utm_campaign') || a), r = q.get('r') || q.get('utm_source') || b || (redN[a] ? a : '');
    const ref = (document.referrer || '').toLowerCase();
    origen.video = videos(true).find(x => x.id === v || (v && llano(x.palabra || '') === v)) || null;
    origen.red = { instagram: 'ig', tiktok: 'tt', whatsapp: 'wa' }[r] || (redN[r] ? r : /instagram/.test(ref) ? 'ig' : /tiktok/.test(ref) ? 'tt' : '');
    MEDIR.contexto({ video: origen.video?.id || '', red: origen.red });
  };

  // ── WhatsApp: la persona siempre ve el mensaje antes de mandarlo ──
  const firma = () => { const p = [origen.video && `el video «${origen.video.corto}»`, origen.red && redN[origen.red]].filter(Boolean); return p.length ? ` Llegué por ${p.join(', en ')}.` : '' };
  const aBie = txt => `https://api.whatsapp.com/send?phone=${D.whatsapp}&text=${encodeURIComponent(txt)}`;
  const aOtro = txt => `https://api.whatsapp.com/send?text=${encodeURIComponent(txt)}`;
  const huecos = s => esc(s).replace(/\[[^\]]+\]/g, m => `<span class="hueco">${m}</span>`);

  const aviso = t => { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 2200) };
  const copia = async txt => {
    try { await navigator.clipboard.writeText(txt); return true } catch {
      const t = document.body.appendChild(Object.assign(document.createElement('textarea'), { value: txt })); t.style.cssText = 'position:fixed;top:0;opacity:0'; t.select();
      let ok = false; try { ok = document.execCommand('copy') } catch {} t.remove(); return ok
    }
  };
  const msj = (txt, id, ia) => `<div class="msj">${ia ? '<p class="para">Pégalo en la IA que uses</p>' : ''}<p class="txt">${huecos(txt)}</p>${/\[/.test(txt) ? '<p class="para bajo">Cambia lo marcado por tus datos.</p>' : ''}<div class="dos${ia ? ' una' : ''}"><button type="button" data-copia="${esc(txt)}" data-id="${id}">Copiar</button>${ia ? '' : `<a href="${aOtro(txt)}" target="_blank" rel="noopener" data-m="compartir" data-id="${id}">Mandar por WhatsApp</a>`}</div></div>`;
  const ficha = v => {
    const s = v.hasta && ahora() > Date.parse(v.hasta) ? v.despues : v.s, ig = origen.red === 'ig';
    const enl = [['ig', v.ig], ['tt', v.tt]].filter(x => x[1]).sort((a, b) => ig ? (a[0] === 'ig' ? 1 : -1) : 0);
    return { s, cuerpo: `${v.lista ? `<ul class="datos">${v.lista.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul>` : ''}${msj(v.copia, v.id, v.ia)}${v.hoja ? `<a class="hoja" href="${v.hoja}" download="${v.hoja.split('/').pop()}" data-pdf="${v.id}">Guardar la guía en una página <span>PDF</span></a>` : ''}<p class="letra">${esc(v.nota)}</p><p class="letra">Fuente: ${esc(v.fuente)}</p>${enl.length ? `<div class="verlo">${enl.map(([r, u]) => `<a href="${u}" target="_blank" rel="noopener" data-m="red" data-id="${v.id}-${r}">Ver en ${redN[r]}</a>`).join('')}</div>` : ''}` };
  };

  // ── dibujos de píxeles ──
  const DIB = {
    negocio: ['11111111', '11011011', '01111110', '01000010', '01011010', '01011010', '01011010', '11111111'],
    guia: ['11111111', '10000001', '10111101', '10000001', '10110001', '11111111', '01100000', '01000000'],
    videos: ['11000000', '11110000', '11111100', '11111111', '11111111', '11111100', '11110000', '11000000'],
    entradas: ['00000000', '11111111', '10000101', '01000110', '01000110', '10000101', '11111111', '00000000']
  };
  const pix = k => { let i = 0, o = ''; DIB[k].forEach((f, y) => [...f].forEach((c, x) => { if (c === '1') { i++; const a = i * 2.4; o += `<rect x="${x}" y="${y}" width=".94" height=".94" style="--dx:${(Math.cos(a) * 5).toFixed(1)}px;--dy:${(Math.sin(a) * 5).toFixed(1)}px;--d:${(i * 11) % 420}ms"/>` } })); return `<svg class="pix" viewBox="0 0 8 8" aria-hidden="true">${o}</svg>` };

  // ── portada: cambia según quién llega ──
  const CARAS = {
    negocio: ['Mejorar mi negocio', '30 minutos contigo, sin costo'],
    guia: ['Responde más rápido', 'Guía gratis: 12 respuestas de WhatsApp'],
    videos: ['Lo que vi en un video', 'Mensajes listos para copiar'],
    entradas: ['Entradas', '']
  };
  const evento = () => D.evento && !(D.evento.hasta && ahora() > Date.parse(D.evento.hasta)) ? D.evento : null;
  const orden = () => {
    if (evento()) return ['entradas', 'negocio', 'guia', 'videos'];
    if (origen.video?.puerta) return [origen.video.puerta, ...['negocio', 'guia', 'videos', 'entradas'].filter(k => k !== origen.video.puerta)];
    if (origen.red === 'wa' || origen.red === 'qr') return ['negocio', 'guia', 'videos', 'entradas'];
    if (origen.video) return ['guia', 'videos', 'negocio', 'entradas'];
    return ['negocio', 'guia', 'videos', 'entradas'];
  };
  const portada = () => {
    const v = origen.video, f = v && ficha(v);
    $('#saludo').innerHTML = v
      ? `<p class="de">Lo del video, listo para usar</p><h1>${esc(v.t)}</h1><p class="sub">${esc(f.s)}</p>${f.cuerpo}`
      : `<h1>${origen.red === 'wa' ? 'Hola. ¿En qué te ayudamos?' : 'Hola. ¿Qué te trae por aquí?'}</h1><p class="sub">Elige una opción.</p>`;
    $('#tablero').innerHTML = orden().map(k => { const [t, s] = CARAS[k]; const s2 = k === 'entradas' && evento() ? evento().titulo : s; return `<button type="button" class="cara" data-panel="${k}">${pix(k)}<b>${k === 'videos' && v ? 'Los otros videos' : esc(t)}</b>${s2 ? `<small>${esc(s2)}</small>` : ''}</button>` }).join('');
    $('#redes').innerHTML = D.redes.map(r => `<a href="${r.u}" target="_blank" rel="noopener" data-m="red" data-id="${r.id}">${r.n}</a>`).join('');
    const t = `Hola, BIE. Quiero hablar con una persona.${firma()}`; $('#persona').href = aBie(t);
    setTimeout(() => $('#tablero').classList.add('armado'), 60); paseo(v ? ['.msj [data-copia]', ...[1, 2, 3, 4].map(n => `.cara:nth-child(${n})`), '.msj [data-copia]'] : [1, 2, 3, 4, 1].map(n => `.cara:nth-child(${n})`));
  };

  // ── paneles ──
  const elegido = { tipo: null, problema: null, tema: null, cuantas: 1 };
  const cab = t => `<button type="button" class="volver" data-volver>Volver</button><h2 id="p-t">${t}</h2>`;
  const plegable = (id, t, cuerpo, abierto) => `<li><button type="button" class="fila" aria-expanded="${!!abierto}" aria-controls="d-${id}" data-fila="${id}">${esc(t)}</button><div class="dentro" id="d-${id}"${abierto ? '' : ' hidden'}>${cuerpo}</div></li>`;
  const PANELES = {
    videos: () => cab('Lo que vi en un video') + `<p class="sub">Cada uno con su mensaje listo para copiar y su fuente.</p><ul class="lista">${videos().map(v => { const f = ficha(v); return plegable(v.id, v.t, `<p class="sub">${esc(f.s)}</p>${f.cuerpo}`) }).join('')}</ul>`,

    guia: () => { const g = D.guia; return cab(esc(g.t)) + `<div class="libro"><div class="tapa"><i>${'<s></s>'.repeat(8)}</i>12 respuestas de WhatsApp</div><p class="sub">${esc(g.s)} Cambia lo que está marcado y guárdalas en WhatsApp Business. No te pedimos correo ni teléfono.</p></div><a class="btn" href="${g.pdf}" download="${g.nombre}" data-pdf>Descargar la guía en PDF</a>${g.grupos.map(([n, l]) => `<p class="lab grupo">${esc(n)}</p><ul class="lista">${l.map(([id, t, m]) => plegable('g-' + id, t, msj(m, 'guia-' + id))).join('')}</ul>`).join('')}<div class="bloque"><h3>¿Y si se contestaran solas?</h3><p class="sub">Un asistente responde lo repetido a toda hora y te avisa cuando hace falta una persona.</p><button type="button" class="btn dos2" data-panel="negocio">Ver qué necesita mi negocio</button></div>` },

    negocio: () => {
      const N = D.negocio, tp = N.tipos.find(x => x.id === elegido.tipo), pr = N.problemas.find(x => x.id === elegido.problema);
      const ops = (k, l) => l.map(o => `<button type="button" class="op" aria-pressed="${elegido[k] === o.id}" data-elige="${k}" data-v="${o.id}">${esc(o.n)}</button>`).join('');
      let h = cab('Mejorar mi negocio') + `<fieldset class="preg"><legend>¿Qué tienes?</legend>${ops('tipo', N.tipos)}</fieldset>`;
      if (tp) h += `<fieldset class="preg" id="p2"><legend>¿Qué te pasa más?</legend>${ops('problema', N.problemas)}</fieldset>`;
      if (tp && pr) {
        const que = tp.id === 'nuevo' ? 'Recién voy a empezar un negocio' : tp.id === 'servicio' ? 'Ofrezco un servicio' : `Tengo ${tp.n.toLowerCase()}`;
        const txt = `Hola, BIE. ${que}. Lo que más me pasa: ${pr.n.charAt(0).toLowerCase() + pr.n.slice(1)}. Quiero la conversación de 30 minutos sin costo.${firma()}`;
        h += `<div class="bloque" id="res"><p class="lab">Haz esto hoy, sin pagar nada</p><p class="grande">${esc(pr.hoyT?.[tp.id] || pr.hoy)}</p>${pr.guia ? '<button type="button" class="btn dos2" data-panel="guia">Abrir la guía gratis</button>' : ''}</div>
<div class="bloque"><p class="lab">Si prefieres que lo hagamos nosotros</p><p class="grande">${esc(pr.pack)}, ${esc(pr.precio)}.</p><div class="verlo"><a href="${D.web + pr.ver}" target="_blank" rel="noopener" data-m="web" data-id="${pr.id}">Ver qué incluye</a>${tp.ver ? `<a href="${D.web + tp.ver}" target="_blank" rel="noopener" data-m="web" data-id="${tp.id}">${tp.id === 'clinica' ? 'Ver lo que hacemos para consultorios' : 'Ver lo que hacemos para restaurantes'}</a>` : ''}</div></div>
<div class="bloque"><h3>${esc(N.asesoria.t)}</h3><p class="sub">${esc(N.asesoria.s)}</p><div class="dice"><small>Este mensaje se abre en tu WhatsApp. Lo mandas tú.</small>${esc(txt)}</div><a class="btn" id="cta" href="${aBie(txt)}" target="_blank" rel="noopener" data-m="contacto" data-id="asesoria-${tp.id}-${pr.id}">Pedir la conversación</a></div>`;
      }
      return h;
    },

    entradas: () => {
      const e = evento();
      if (!e) {
        const t = elegido.tema, txt = t && `Hola, BIE. Avísenme cuando abran un taller sobre: ${t.charAt(0).toLowerCase() + t.slice(1)}.${firma()}`;
        return cab('Estamos eligiendo el próximo taller') + `<p class="sub">Todavía no hay fecha. Dinos a cuál irías y te avisamos si lo abrimos.</p><div class="ticket"><div><p class="t1">${t ? esc(t) : 'Taller de BIE'}</p><p>Fecha y lugar por confirmar</p></div><div>${pix('entradas').replace('class="pix"', 'class="pix" style="position:static;width:44px;height:44px"')}<span>Sin fecha todavía</span></div></div><fieldset class="preg"><legend>¿A cuál irías?</legend>${D.temas.map(x => `<button type="button" class="op" aria-pressed="${x === t}" data-tema="${esc(x)}">${esc(x)}</button>`).join('')}</fieldset>${t ? `<div class="dice"><small>Este mensaje se abre en tu WhatsApp. Lo mandas tú.</small>${esc(txt)}</div><a class="btn" id="cta" href="${aBie(txt)}" target="_blank" rel="noopener" data-m="contacto" data-id="avisame">Avísenme por WhatsApp</a>` : ''}`;
      }
      const n = typeof e.pago === 'string' ? 1 : Math.min(elegido.cuantas, 5), pago = typeof e.pago === 'string' ? e.pago : e.pago?.[n], usd = x => 'USD ' + (Number.isInteger(x) ? x : x.toFixed(2)), txt = `Hola, BIE. Quiero ${n} ${n > 1 ? 'entradas' : 'entrada'} para «${e.titulo}», ${e.fecha}. Total: ${usd(n * e.precio)}.${firma()}`;
      return cab('Tu entrada') + `<div class="ticket"><div><p class="t1">${esc(e.titulo)}</p><p>${esc(e.fecha)}<br>${esc(e.lugar)}</p>${e.nota ? `<p>${esc(e.nota)}</p>` : ''}</div><div><span>${esc(e.cupos)} cupos</span><span class="n">${n}</span><span>${n > 1 ? 'entradas' : 'entrada'}</span></div></div>${typeof e.pago === 'string' ? '' : `<div class="cuantas"><button type="button" data-mas="-1" aria-label="Una menos">−</button><output aria-live="polite">${n} por ${usd(n * e.precio)}</output><button type="button" data-mas="1" aria-label="Una más">+</button></div>`}${pago ? `<a class="btn" id="cta" href="${esc(pago)}" target="_blank" rel="noopener" data-m="pago" data-id="entradas-${n}">Pagar ${usd(n * e.precio)}</a>` : `<a class="btn" id="cta" href="${aBie(txt)}" target="_blank" rel="noopener" data-m="contacto" data-id="entradas-${n}">Separar por WhatsApp</a><p class="letra">Te respondemos con los datos para pagar. Tu cupo queda separado cuando te lo confirmamos.</p>`}`;
    }
  };

  // ── abrir y cerrar: la cara tocada crece hasta ser la pantalla ──
  const P = $('#panel'); let abierto = null, desde = null, volverA = null;
  const pinta = k => { P.innerHTML = `<div class="pc">${PANELES[k]()}</div>`; $$('.pix', P).forEach(p => p.parentNode.classList.add('armado')) };
  const abre = k => {
    const nuevo = k !== abierto; abierto = k; pinta(k); P.hidden = false; $('#inicio').inert = true; document.body.style.overflow = 'hidden';
    if (!nuevo) return; P.scrollTop = 0; mide('puerta', k);
    if (!calma && desde) { const r = desde, W = innerWidth, H = innerHeight; P.animate([{ clipPath: `inset(${Math.max(0, r.top)}px ${Math.max(0, W - r.right)}px ${Math.max(0, H - r.bottom)}px ${Math.max(0, r.left)}px)` }, { clipPath: 'inset(0px 0px 0px 0px)' }], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' }) }
    desde = null; P.focus({ preventScroll: true }); paseo(['#p-t']);
  };
  const cierra = () => { if (!abierto) return; abierto = null; P.hidden = true; P.innerHTML = ''; $('#inicio').inert = false; document.body.style.overflow = ''; const b = volverA && $(`.cara[data-panel="${volverA}"]`); b?.focus({ preventScroll: true }); paseo(volverA ? [`.cara[data-panel="${volverA}"]`] : ['.cara']) };
  const ruta = () => { const k = location.hash.slice(1).split('.')[0]; if (PANELES[k]) { if (k !== abierto) abre(k) } else cierra() };
  const ir = k => { if (!abierto) volverA = k; if (location.hash !== '#' + k) history.pushState({ hub: 1 }, '', '#' + k); ruta() };
  let entrada = '';
  // «Volver» y el botón de atrás del teléfono hacen lo mismo: regresan a lo que se veía antes
  const volver = () => { if (history.state?.hub) return history.back(); history.replaceState(null, '', entrada ? '#' + entrada : location.pathname + location.search); cierra() };

  document.addEventListener('click', async e => {
    const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
    if (d.m) { mide(d.m, d.id); return }
    if (b.id === 'persona') { mide('contacto', 'persona'); return }
    if (d.volver !== undefined) return volver();
    if (d.panel) { desde = b.getBoundingClientRect(); return ir(d.panel) }
    if (d.copia) { const ok = await copia(d.copia); if (!ok) return aviso('No se pudo copiar. Mantén presionado el texto.'); mide('copiar', d.id); b.textContent = 'Copiado'; aviso('Copiado. Pégalo donde quieras.'); paseo([b.nextElementSibling]); setTimeout(() => b.textContent = 'Copiar', 2400); return }
    if (d.fila) { const x = $('#d-' + d.fila), abr = x.hidden; x.hidden = !abr; b.setAttribute('aria-expanded', abr); if (abr) { mide('ver', d.fila); paseo([$('[data-copia]', x)]) } else paseo([b]); return }
    if (d.elige) { if (elegido[d.elige] === d.v) return; elegido[d.elige] = d.v; mide('respuesta', d.v); const y = P.scrollTop; pinta('negocio'); P.scrollTop = y; const sig = d.elige === 'tipo' && !elegido.problema ? '#p2' : '#res'; $(`[data-v="${d.v}"]`).focus({ preventScroll: true }); $(sig)?.scrollIntoView({ behavior: calma ? 'auto' : 'smooth', block: 'start' }); if (elegido.problema && elegido.tipo) mide('resultado', elegido.tipo + '-' + elegido.problema); paseo([`[data-v="${d.v}"]`, sig === '#p2' ? '#p2 legend' : '#res .grande']); return }
    if (d.tema) { if (elegido.tema === d.tema) return; elegido.tema = d.tema; mide('tema', d.tema); const y = P.scrollTop; pinta('entradas'); P.scrollTop = y; $$('[data-tema]').find(x => x.dataset.tema === d.tema).focus({ preventScroll: true }); $('#cta').scrollIntoView({ behavior: calma ? 'auto' : 'smooth', block: 'center' }); paseo(['[data-tema][aria-pressed=true]', '#cta']); return }
    if (d.mas) { elegido.cuantas = Math.max(1, Math.min(5, elegido.cuantas + +d.mas)); const y = P.scrollTop; pinta('entradas'); P.scrollTop = y; $(`[data-mas="${d.mas}"]`).focus({ preventScroll: true }); paseo(['.ticket .n']); return }
    if (d.pdf !== undefined) { mide('pdf', d.pdf || 'guia-whatsapp'); if (window.claude?.use) { e.preventDefault(); baja(b.href, b.download) } }
  });
  // en el borrador la descarga pasa por el permiso de la página; en la web es un enlace normal
  const baja = async (u, n) => { try { const [dl, r] = await Promise.all([window.claude.use('downloads'), fetch(u)]); if (!dl || !r.ok) throw 0; await dl.save({ filename: n, data: await r.blob() }) } catch (x) { if (x?.code !== 'user_declined') aviso('Esta vista no dejó descargar el PDF.') } };
  addEventListener('keydown', e => { if (e.key === 'Escape' && abierto) volver() });
  addEventListener('popstate', ruta);

  // ── el cuadro guía: es quien visita. Señala lo que sigue y nunca tapa letras ──
  const G = $('#guia'), g = { x: innerWidth / 2, y: 180, s: 20, vx: 0, vy: 0 }; let pasos = [], hasta = 0, mano = null, dedo = null, tocado = null, llego = true;
  const paseo = l => { pasos = l.slice(); hasta = performance.now() + (l.length > 1 ? 1500 : 0); llego = false };
  const el = q => typeof q === 'string' ? $(q, abierto ? P : document) : q;
  const fin = n => { const r = document.createRange(); r.selectNodeContents(n); const q = r.getClientRects(); return q[q.length - 1] || n.getBoundingClientRect() };
  const lugar = n => {
    const r = n.getBoundingClientRect(); if (!r.width) return null;
    if (n.matches('.op')) return [r.left + 23, r.top + r.height / 2, 12];
    if (n.matches('.cara')) return [r.right - 4, r.top + 4, n.matches(':first-child') ? 26 : 18];
    if (n.matches('.btn,.dos>*,#persona')) return [r.right - 5, r.top + 1, 20, n];
    if (n.matches('.fila')) return [r.right - 11, r.top + 8, 10];
    const f = fin(n), z = Math.max(8, Math.min(16, f.height * .24)); return [Math.min(f.right + z * .95, innerWidth - z), f.bottom - f.height * .22 - z / 2 + 2, z];
  };
  document.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') mano = e.target.closest?.('.cara,.btn,.op,.dos>*,#persona,.fila') });
  document.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') dedo = { x: e.clientX, y: e.clientY, t: performance.now() } }, { passive: true });
  const motas = calma ? [] : Array.from({ length: 10 }, () => { const m = document.body.appendChild(document.createElement('div')); m.className = 'mota'; m.setAttribute('aria-hidden', 'true'); return m });
  const polvo = (x, y) => motas.forEach((m, i) => { const a = i * .628, d = 18 + (i * 7) % 20; m.animate?.([{ transform: `translate(${x}px,${y}px)`, opacity: .8 }, { transform: `translate(${x + Math.cos(a) * d}px,${y + Math.sin(a) * d}px) scale(.4)`, opacity: 0 }], { duration: 460, easing: 'steps(8)' }) });
  const juega = n => { if (!n?.matches?.('.cara')) return; n.classList.remove('juega'); void n.offsetWidth; n.classList.add('juega') };
  const cuadro = t => {
    requestAnimationFrame(cuadro); if (document.hidden) return;
    if (pasos.length > 1 && t > hasta) { pasos.shift(); hasta = t + 1150; llego = false }
    const n = mano?.isConnected ? mano : el(pasos[0]); let a = n && lugar(n); if (dedo && t - dedo.t < 260) a = [dedo.x, dedo.y, 26];
    const vis = a && a[1] > -10 && a[1] < innerHeight + 10; G.classList.toggle('on', !!vis);
    const lleno = a?.[3] || null; if (lleno !== tocado) { tocado?.classList.remove('toca'); tocado = lleno; tocado?.classList.add('toca') }
    if (!a) return;
    if (calma) { g.x = a[0]; g.y = a[1]; g.s = a[2] } else { g.vx = (g.vx + (a[0] - g.x) * .16) * .7; g.vy = (g.vy + (a[1] - g.y) * .16) * .7; g.x += g.vx; g.y += g.vy; g.s += (a[2] - g.s) * .2 }
    if (!llego && Math.hypot(a[0] - g.x, a[1] - g.y) < 5) { llego = true; if (!calma && vis) polvo(g.x, g.y); juega(n) }
    const v = Math.min(Math.hypot(g.vx, g.vy) / 46, 1.2), an = Math.atan2(g.vy, g.vx), k = g.s / 20;
    G.style.transform = `translate(${g.x.toFixed(1)}px,${g.y.toFixed(1)}px)` + (v > .06 ? ` rotate(${an.toFixed(3)}rad) scale(${(k * (1 + v)).toFixed(3)},${(k / (1 + v * .5)).toFixed(3)}) rotate(${(-an).toFixed(3)}rad)` : ` scale(${k.toFixed(3)})`);
  };

  const arranca = () => { lee(); entrada = PANELES[location.hash.slice(1).split('.')[0]] ? '' : location.hash.slice(1); portada(); ruta() };
  arranca(); mide('visita', origen.red || 'directo'); requestAnimationFrame(cuadro);
  return { origen, PANELES, ir, cierra, arranca, portada, videos, abrePropio: (k, f) => { PANELES[k] = f; if (abierto === k) pinta(k); ir(k) }, repinta: () => { portada(); if (abierto) pinta(abierto) }, fecha: x => { HUB_AHORA = x }, evento };
})();
