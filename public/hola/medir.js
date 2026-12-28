// ═══ Medir el interés sin guardar datos de nadie ═══
// En la web usa lo que BIE ya tiene: /api/track → tabla page_events de BIE OS. No crea tablas ni tipos nuevos.
// En el borrador guarda las pruebas en la base privada de esta página. Nunca recibe nombre ni teléfono.
const MEDIR = (() => {
  const TIPO = { visita: 'page_view', puerta: 'section_reach', respuesta: 'quiz_step', resultado: 'quiz_complete', contacto: 'contact_click' };
  const memoria = []; let base = null, cola = [], contexto = {};
  const enWeb = /(^|\.)businessintelligence\.solutions$/.test(location.hostname);
  const sesion = (() => { try { const k = 'hub_s'; let s = sessionStorage.getItem(k); if (!s) sessionStorage.setItem(k, s = Math.random().toString(36).slice(2, 12)); return s } catch { return Math.random().toString(36).slice(2, 12) } })();
  const guarda = e => base ? base.collection('eventos').doc(e.sesion + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)).set(e).catch(() => {}) : cola.push(e);
  if (!enWeb && window.claude?.use) window.claude.use('db').then(d => { if (d) { base = d; cola.splice(0).forEach(guarda) } }).catch(() => {});
  return {
    contexto(c) { contexto = { ...contexto, ...c } },
    cuenta(accion, que = '') {
      const e = { accion, que, video: contexto.video || '', red: contexto.red || '', sesion, cuando: new Date().toISOString() };
      memoria.push(e);
      if (!enWeb) return guarda(e);
      const cuerpo = JSON.stringify({ event_type: TIPO[accion] || 'cta_click', path: '/hola/', session_id: sesion, utm_source: contexto.red || null, utm_medium: 'hub', utm_campaign: contexto.video || null, meta: { accion, que } });
      try { if (navigator.sendBeacon?.('/api/track', new Blob([cuerpo], { type: 'application/json' }))) return } catch {}
      fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: cuerpo, keepalive: true }).catch(() => {});
    },
    async todo() {
      if (!base) return memoria;
      const g = await base.collection('eventos').limit(1000).get(); return g.docs.map(d => d.data());
    }
  };
})();
