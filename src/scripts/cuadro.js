// ═══ El cuadro guía ═══
// El cuadro rojo es el negocio de quien visita. Empieza saltando entre tareas sueltas, entra en el cubo, toma la inicial
// del nombre que la persona escribe, recorre la portada señalando lo que toca mirar y termina completando el logo de BIE.
// Solo mira y se mueve: no cambia textos, precios ni enlaces. Con movimiento reducido salta de un punto a otro sin animarse.
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),box=e=>e.getBoundingClientRect();
const raiz=document.documentElement;raiz.classList.add('cx-js');
const cx=document.body.appendChild(document.createElement('div'));cx.id='cx';cx.setAttribute('aria-hidden','true');cx.innerHTML='<b></b>';const letra=cx.firstChild;
let W=innerWidth,H=innerHeight,t=0,movil=W<=860;addEventListener('resize',()=>{W=innerWidth;H=innerHeight;movil=W<=860;tmed=-9e3},{passive:true});
// final de un texto en pantalla: ahí se apoya el cuadro como un punto que late
const rg=document.createRange(),menu=$('#mobile-menu');
const fin=el=>{let n=el;while(n&&n.nodeType!==3){let k=n.lastChild;while(k&&!k.textContent.trim())k=k.previousSibling;if(!k)break;n=k}if(!n||n.nodeType!==3)return box(el);const s=n.data.trimEnd().length;rg.setStart(n,Math.max(0,s-1));rg.setEnd(n,Math.max(0,s));const q=rg.getClientRects();return q.length?q[q.length-1]:box(el)};
const visto=r=>r.width>0&&r.bottom>70&&r.top<H-10;
// apoyos: cada uno devuelve [x, y, lado, clave, opciones]
const tras=(el,k,s)=>{const r=fin(el),z=s||cl(r.height*.26,9,22);return[Math.min(r.right+z*.95,W-z/2-3),r.bottom-r.height*.24-z/2+2,z,k]};
const antes=(el,k,s,dx=0)=>{const r=box(el);return[Math.max(s/2+2,r.left-s*.5-10+dx),r.top+r.height/2,s,k]};
const esquina=(el,k,s)=>{const r=box(el);return[cl(r.left,s/2+2,W-s/2-2),Math.max(r.top,74+s/2),s,k]};
const boton=(el,k,s=20)=>{const r=box(el);return[Math.min(r.right-2,W-s/2-4),r.top+2,s,k,{lleno:el}]};
const cerca=(els,y=H*.5)=>{let b=null,d=9e9;for(const e of els){const r=box(e);if(!r.height)continue;const q=Math.abs(r.top+r.height/2-y);if(q<d){d=q;b=e}}return b};
let aqui=null,quiere=null;const marca=el=>{quiere=el},fija=el=>{if(aqui===el)return;aqui?.classList.remove('cx-aqui');aqui=el;el?.classList.add('cx-aqui')};
let lleno=null;const llena=el=>{if(lleno===el)return;lleno?.classList.remove('cx-lleno');lleno=el;el?.classList.add('cx-lleno')};

// comentarios: cada palabra se enciende cuando el cuadro la lee
const voces=$('#voces'),vozs=$$('#voces .voz');
if(!calm)$$('#voces .voz-q').forEach(q=>{q.innerHTML=q.innerHTML.split(/(\s+)/).map(p=>p.trim()?`<i>${p}</i>`:p).join('')});

const hero=$('#hero'),tuyo=$('#tuyo'),tyIn=$('#ty-in'),nom=()=>(tyIn?.value||'').trim();
const medir=document.createElement('canvas').getContext('2d');
const caret=el=>{const r=box(el),c=getComputedStyle(el);medir.font=`${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;if('letterSpacing'in medir)medir.letterSpacing=c.letterSpacing;const v=el.tagName==='SELECT'?el.selectedOptions[0]?.textContent||'':el.value||el.placeholder||'';return[r,Math.min(medir.measureText(v).width,r.width),parseFloat(c.fontSize),parseFloat(c.paddingLeft)||0]};
const enCampo=(el,k)=>{const[r,w,f,p]=caret(el),s=cl(f*.62,16,34);return[Math.min(r.left+p+w+s*.85,W-s/2-6),r.top+r.height/2-1,s,k,{late:!nom()}]};

// en la frase de contacto va sobre la línea del campo, para no tapar las palabras de al lado
const enLinea=(el,k)=>{const[r,w,,p]=caret(el),v=el.tagName==='SELECT'?0:el.value;return[Math.min(r.left+(v?p+w:9),r.right,W-14),r.bottom,movil?13:17,k,{late:!v}]};

const partes=[
 // 1. son las 11: el cuadro no para, va de una tarea a otra; luego acompaña cada pieza a su sitio y se vuelve la cara del cubo
 [hero,()=>{const c=window.__cubo,sp=hero.offsetHeight-H,raw=cl(-box(hero).top/sp),p=c?c.p:cl(raw/.6);
  if(calm)return movil?[W/2,H*.27,Math.min(W*.42,H*.26),'cara',{sin:1}]:[W*.7,H*.45,Math.min(W*.26,H*.5),'cara',{sin:1}];
  if(raw>.72)return[c?c.x:W/2,c?c.y:H/2,30,'cara',{oculto:1}];
  if(p>=.8)return[c?c.x:W/2,c?c.y:H*.4,c?c.s*.5:60,'cara',{oculto:p>.84}];
  if(p>=.2&&c)return[c.px,c.py,18,'pieza'+c.i,{firme:1}];
  const lb=$$('.cubo-lbl').filter(l=>+l.style.opacity>.35&&visto(box(l)));
  if(lb.length>1){const l=lb[Math.floor(t/780)*7%lb.length],r=box(l);return[r.left-14,r.top+r.height/2,13,'suelta'+l.textContent,{salta:1}]}
  return{...tras($('.cubo-line[data-i="0"] .cubo-h'),'manana'),4:{late:1}}}],
 // 2. la persona escribe su nombre: el cuadro es el cursor y se queda con su inicial
 [tuyo,()=>{const rw=box($('#ty-row')),on=$('.ty-c.on .ty-scene',tuyo),wa=$('#ty-wa'),b=box(wa);
  if(b.top<H*.62)return boton(wa,'tywa');
  if(rw.top<H*.6&&on){const r=box(on);return[cl(r.left,20,W-24),Math.max(r.top,86),34,'ej'+[...on.parentNode.parentNode.children].indexOf(on.parentNode)]}
  return enCampo(tyIn,'nombre')}],
 // 3. trabajos: manda el del centro
 [$('#work'),()=>{const c=$('.wt.center'),g=box($('#gx')),n=$('.gx-names .on');
  if(n&&g.bottom<H*.66)return movil?tras(n,'cli'+n.dataset.ci):antes(n,'cli'+n.dataset.ci,16);
  if(c&&g.top<H*.62){const r=box(c);return[cl(r.left,20,W-20),Math.max(r.top,86),32,'obra'+c.dataset.i]}
  return tras($('#work .section-h2'),'t-work')}],
 // 4. comentarios: lee la frase palabra por palabra
 [voces,()=>{if(calm)return tras($('#voces .section-h2'),'t-voces');const sp=voces.offsetHeight-H,q=cl(-box(voces).top/sp,0,.9999)*vozs.length,i=Math.floor(q),v=vozs[i],ws=$$('.voz-q i',v),n=Math.ceil(cl((q-i)*1.35+.04)*ws.length);
  ws.forEach((w,j)=>w.classList.toggle('y',j<n));const w=ws[Math.max(0,n-1)];if(!w)return tras($('.voz-name',v),'voz');
  if(n>=ws.length)return tras($('.voz-name',v),'quien'+i,9);const r=box(w),z=cl(r.height*.26,8,14);return[Math.min(r.right+z*.8,W-z),r.top+r.height*.6,z,'lee'+i,{firme:1}]}],
 // 5. precios: visita paquete por paquete y se para en el precio
 [$('#top'),()=>{const ps=$$('.packs .pack'),g=box($('.packs')),gar=$('.top-gar');if(gar&&box(gar).top<H*.62)return tras(gar,'gar');
  if(g.top>H*.55)return tras($('#top .section-h2'),'t-top');
  const p=movil?cerca(ps,H*.55):ps[Math.min(ps.length-1,Math.floor(cl((H*.55-g.top)/(g.height*.92))*ps.length))],b=$('.pack-p b',p),r=box(b);marca(p);
  if(r.top>H-40)return esquina(p,'pk'+ps.indexOf(p),26);return[r.left-14,r.top+r.height*.55,16,'pr'+ps.indexOf(p)]}],
 // 6. los 47: en computadora ocupa su casilla; en el teléfono acompaña el nombre
 [$('#productos'),()=>{const px=box($('#px'));if(px.top>H*.4)return tras($('#productos .section-h2'),'t-prod');if(px.bottom<H*.75)return tras($('.pc-one'),'todo',10);
  const c=$('#px-map .on'),r=c&&box(c);if(r&&r.width>4)return[r.left+r.width/2,r.top+r.height/2,r.width*1.05,'caja'+[...c.parentNode.children].indexOf(c)];
  const a=$('.px-wheel li.on a');return a?{...tras(a,'px'+a.textContent),3:'px'+a.textContent}:null}],
 // 7. la página web, por etapas
 [$('#este-mes'),()=>{const e=$('#este-mes'),cta=$('.em-cta',e),pr=$('.em-prices-alone .em-amt b',e)||$('.em-prices-promo .em-amt b',e),et=e.dataset.stage;
  if(movil||calm){const k=cerca([$('.em-slide.is-on .em-frame',e),$('.em-title',e),pr,$('.em-growth',e),cta]);if(k===cta)return boton(cta,'emcta');if(k&&k.className==='em-frame')return esquina(k,'emfoto',26);if(k===pr)return antes(pr,'empr',12);return tras(k||$('.em-title',e),'em'+(k?.className||''))}
  if(et==='cta')return boton(cta,'emcta');if(et==='evo'){const l=$$('.em-evo .is-on',e).pop();return tras(l||$('.em-growth',e),'evo'+(l?.textContent||''),9)}
  if(et==='cases')return esquina($('.em-slide.is-on .em-frame',e),'emfoto'+$('.em-slide.is-on',e).dataset.i,30);
  return et==='offer'||!et?tras($('.em-title',e),'emt'):antes(pr,'empr',16)}],
 // 8. análisis de marca: lo que incluye, uno por uno
 [$('#a01-esencial'),()=>{const e=$('#a01-esencial'),r=box(e),li=$$('.a01e-list li',e),cta=$('.a01e-cta',e);
  if(movil){const k=cerca([$('.a01e-title',e),$('.a01e-price b',e),...li,cta]);if(k===cta)return boton(cta,'acta');if(li.includes(k)){marca(k);return punto(k,'ali'+li.indexOf(k))}return tras(k,'a'+k.className+k.tagName)}
  const q=cl((H*.62-r.top)/(r.height*.9))*(li.length+3)|0;if(q<1)return tras($('.a01e-title',e),'at');if(q<2)return tras($('.a01e-price b',e),'ap');if(q-2<li.length){const l=li[q-2];marca(l);return punto(l,'ali'+(q-2))}return boton(cta,'acta')}],
 // 9. ¿qué problema tienes hoy?: señala y, si eliges, trae la respuesta
 [$('#catalog'),()=>{const o=$$('.qz-opt'),r=$('.qz-answer.on'),br=$('.cat-btn-main');if(!o.length||box(o[0]).top>H*.72)return tras($('#catalog .section-h2'),'t-cat');
  if(r&&box(r).top<H*.85){const b=$('.qz-see',r);return esquina(r,'res'+$('.qz-name',r)?.textContent,24)}
  if(br&&box(o[o.length-1]).bottom<H*.42)return boton(br,'cbr');const k=cerca(o,H*.55);marca(k);const q=box(k);return[q.left+(movil?15:24),q.top+q.height/2,movil?13:18,'qz'+k.dataset.i]}],
 // 10. cuatro pasos: el cuadro es el número que toca
 [$('#simple'),()=>{const c=$('#kin-cta'),s=$('.kin-step.on');if(calm)return tras($('#kin-h2'),'t-kin');if(c?.classList.contains('on'))return boton($('#sim-wa'),'sim');
  if(s){const r=box($('h3',s)),n=box($('.kin-n',s));return[n.left+9,r.top+r.height/2,18,'paso'+s.dataset.i]}const w=$$('#kin-h2 .kin-w.on').pop();return w?{...tras(w,'kin'),4:{firme:1}}:tras($('#simple .kin-label'),'kl',9)}],
 // 11. cada mes: vuelve a pasar por lo mismo, una y otra vez
 [$('#estrella'),()=>{const li=$$('.est-l li'),b=$('.est-btn'),l0=box(li[0]);if(l0.top>H*.72)return tras($('#estrella .section-h2'),'t-est');if(box(b).top<H*.5)return boton(b,'est');
  const l=li[calm?0:Math.floor(t/1150)%li.length];marca(l);return antes(l,'el'+li.indexOf(l),13,26)}],
 // 12. el cuadro crece hasta ser toda la pantalla; adentro queda en negro
 [$('#nicho'),()=>{const n=$('#nicho-cta'),q=box($('#nicho')),sp=q.height-H,p=cl(-q.top/sp);if(calm)return{...tras($('#nicho-line'),'nl'),4:{tinta:1}};
  if(p<.03)return[W/2,H/2,40,'mar',{oculto:1}];if(p>.93)return[W/2,H/2,20,'sale',{oculto:1}];if(p>.8)return{...boton(n,'ncta',18),4:{tinta:1}};
  const f=fin($('#nicho-num'));return[Math.min(f.right+22,W-14),f.bottom-f.height*.2,cl(f.height*.12,12,22),'cifra'+Math.floor(p/.72*4),{tinta:1}]}],
 // 13. la frase de contacto: el campo que falta
 [$('#contact'),()=>{const fs=['in-name','in-comp','in-need','in-phone'].map(i=>document.getElementById(i)),sub=$('#contact .form-submit');if(box(fs[0]).top>H*.8)return tras($('#contact .section-h2'),'t-con');
  const f=fs.find(e=>e.tagName==='SELECT'?e.selectedIndex<1:!e.value.trim());if(!f||box(sub).top<H*.42)return boton(sub,'manda',22);if(f===document.activeElement||visto(box(f))){marca(f);return enLinea(f,'ml'+f.id)}return boton(sub,'manda',22)}],
 // 14. el sitio que le esperaba: completa el logo
 [$('footer'),()=>{const r=box($('.footer-mark img')),s=r.width*.08;return[r.left+r.width*.975,r.top+r.height*.198,s,'logo',{sin:1}]}],
 // 15. herramientas (va después de las reseñas; al final de la lista para no mover los números de arriba): empuja el frente que da color
 [$('#herramientas'),()=>{const e=$('#herramientas'),f=+e.dataset.f,r=box($('.hr-clip'));if(calm||!f||quietoHr())return tras($('#hr-h2'),'t-hr');return[cl(f,14,W-14),r.top-2,18,'frente',{firme:1}]}]
];
const quietoHr=()=>box($('.hr-clip')).top>H*.9;
const punto=(l,k)=>{const r=box(l);return[Math.max(8,r.left-6),r.top+Math.min(r.height/2,13),13,k]};

// ── lo que la persona toca o mira manda por un momento ──
let mx=0,my=0,tm=-9e3,ts=-9e3,sobre=null,foco=null,dedo=null;
const VIVO='a,button,input,select,textarea,.wt,label.ty-q';
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX;my=e.clientY;tm=t;sobre=e.target.closest?.(VIVO)},{passive:true});
addEventListener('scroll',()=>{ts=t},{passive:true});
addEventListener('focusin',e=>{foco=e.target.matches('input,select,textarea,.gx')||e.target.matches(':focus-visible')?e.target:null});addEventListener('focusout',()=>foco=null);
addEventListener('pointerdown',e=>{if(e.button)return;golpe=1;const el=e.target.closest?.(VIVO);if(e.pointerType==='mouse'||el)return;dedo={x:e.clientX,y:e.clientY,t}},{passive:true});
tyIn?.addEventListener('input',()=>{golpe=1;polvo(P.x,P.y,5)});
const toca=()=>{
 if(foco&&foco.isConnected&&visto(box(foco))){if(foco.matches('input,select,textarea'))return foco===tyIn?enCampo(foco,'f'):enLinea(foco,'f'+foco.id);if(t-ts>300)return imanta(foco,'f')}
 if(dedo){if(t-dedo.t<750)return[dedo.x,dedo.y,26,'dedo'+dedo.t];dedo=null}
 if(sobre&&sobre.isConnected&&t-tm<1500&&tm>ts+60)return imanta(sobre,'s');return null};
const imanta=(el,k)=>{const r=box(el);if(!visto({width:r.width,bottom:r.bottom+70,top:r.top}))return null;const o={sobre:!!el.closest('#nav,#mobile-menu')};if(el.closest('#wa-fab,#wa-widget,#wa-bubble,.px-map'))return null;
 const id=k+(el.id||el.className+el.textContent.slice(0,18));
 if(el.matches('input,select,textarea'))return el===tyIn?enCampo(el,id):enLinea(el,id);if(el.matches('.btn-primary,.nav-cta,.sim-cta,.form-submit,.em-cta,.a01e-cta,.cat-btn-main'))return[r.right-2,r.top+2,o.sobre?12:20,id,{...o,lleno:el}];
 if(r.height>150)return[cl(r.left,18,W-18),Math.max(r.top,86),32,id,o];if(el.matches('.qz-opt')){marca(el);return[r.left+(movil?15:24),r.top+r.height/2,18,id]}
 if(el.matches('label'))return enCampo(tyIn,id);if(o.sobre)return[r.left-9,r.top+r.height/2,8,id,o];return[Math.max(8,r.left-12),r.top+r.height/2,cl(r.height*.3,9,16),id]};

// ── polvo de píxeles al llegar y al correr ──
const motas=calm?[]:Array.from({length:22},()=>{const d=document.body.appendChild(document.createElement('div'));d.className='cx-p';d.setAttribute('aria-hidden','true');return d});let mi=0;
const mota=(x,y,dx,dy,s,c,o)=>{const d=motas[mi=(mi+1)%motas.length];if(!d?.animate)return;d.style.background=c;d.animate([{transform:`translate(${x}px,${y}px) scale(${s/6})`,opacity:o},{transform:`translate(${x+dx}px,${y+dy}px) scale(${s/12})`,opacity:0}],{duration:420+Math.random()*260,easing:'steps(9)'})};
const polvo=(x,y,n)=>{if(calm)return;for(let i=0;i<n;i++){const a=i/n*6.283+.5,d=22+Math.random()*30;mota(x,y,Math.cos(a)*d,Math.sin(a)*d,5+Math.random()*5,tinta?'#080808':i%3?'#080808':'#E53935',.75)}};

// ── movimiento: resorte, estirón con la velocidad y aplastón al llegar ──
const P={x:W/2,y:H/2,s:16,vx:0,vy:0,g:0};let golpe=0,clave='',llego=true,tinta=false,ax=0,ay=0,ini='';
const dibuja=()=>{const v=calm?0:Math.min(Math.hypot(P.vx,P.vy)/46,1.35),an=Math.atan2(P.vy,P.vx),k=P.s/20*(1-golpe*.28);
 letra.style.transform=v>.05?`rotate(${-an}rad)`:'';
 cx.style.transform=`translate(${P.x.toFixed(2)}px,${P.y.toFixed(2)}px)`+(v>.05?` rotate(${an.toFixed(3)}rad) scale(${(k*(1+v)).toFixed(3)},${(k/(1+v*.55)).toFixed(3)})`:` scale(${(k*(1+golpe*.5)).toFixed(3)},${k.toFixed(3)})`)};
// dónde empieza y termina cada sección; se vuelve a medir dos veces por segundo, no en cada cuadro
let med=[],tmed=-9e3;const mide=()=>{tmed=t;med=partes.map(p=>{if(!p[0])return[0,0];const r=box(p[0]);return[r.top+scrollY,r.bottom+scrollY]})};
const parte=()=>{if(t-tmed>500)mide();const m=H*.52,Y=scrollY,n={top:med[11][0]-Y};if(!calm&&n.top<H*.86&&n.top>2)return[W/2,Math.min(n.top+H/2,H-26),cl((H*.9-n.top)/H*130,18,46),'nace',{oculto:n.top<H*.62}];
 if(med[13][0]-Y<H*.62||med[13][1]-Y<H+40)return partes[13][1]();
 let el=null;for(let i=0;i<partes.length;i++){if(i===0&&!calm&&document.body.classList.contains('past-cube'))continue;if(med[i][0]-Y<=m&&med[i][1]-Y>m){el=partes[i];if(i===0)break}}
 return el?el[1]():null};
const cuadro=now=>{t=now;requestAnimationFrame(cuadro);if(document.hidden)return;
 quiere=null;let a=null;try{a=parte();const q=toca();if(q)a=q}catch(e){if(!cuadro.e){cuadro.e=1;console.warn('cuadro',e)}}
 if(!a){cx.classList.remove('on');fija(null);llena(null);return}
 const o=a[4]||{},x=a[0],s=a[2],k=a[3],y=o.firme||o.oculto?a[1]:Math.min(a[1],H-s*.5-6);
 if(!isFinite(x+y+s))return;
 fija(usa(k)?quiere:null);
 llena(o.lleno||null);tinta=!!o.tinta;
 cx.classList.toggle('on',!o.oculto&&!menu.classList.contains('open'));cx.classList.toggle('tinta',tinta);cx.classList.toggle('sobre',!!o.sobre);
 const l=nom().charAt(0).toUpperCase();if(l!==ini){ini=l;letra.textContent=l}cx.classList.toggle('letra',!!l&&s>=15&&!o.sin&&!tinta);
 if(k!==clave){clave=k;llego=false;ax=P.x;ay=P.y}
 const late=o.late&&!calm?(Math.floor(t/530)%2?.72:1):1,S=s*late;
 if(calm){P.x=x;P.y=y;P.s=s}
 else{const K=o.firme?.24:.15,F=o.firme?.6:.7;P.vx=(P.vx+(x-P.x)*K)*F;P.vy=(P.vy+(y-P.y)*K)*F;P.x+=P.vx;P.y+=P.vy;P.s+=(S-P.s)*.2;
  const v=Math.hypot(P.vx,P.vy);if(v>17&&!o.oculto&&Math.random()<.55)mota(P.x,P.y,-P.vx*.5,-P.vy*.5,P.s*.42,tinta?'#080808':'#E53935',.42);
  if(!llego&&Math.hypot(x-P.x,y-P.y)<5){llego=true;if(Math.hypot(x-ax,y-ay)>70&&!o.oculto){golpe=1;polvo(P.x,P.y,o.salta?3:7)}}
  golpe*=.84;if(golpe<.02)golpe=0}
 dibuja()};
// solo algunas claves dejan marcado su elemento
const usa=k=>/^(pk|pr|ali|el|qz|ml)/.test(k)||/^s.*qz-opt/.test(k);
requestAnimationFrame(cuadro);
}
