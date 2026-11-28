/* =====================================================================
   MANEK – společné jádro obou verzí: router, košík, hledání, konfigurátor,
   chatbot, objednávka, přepínač verzí. Vzhled stránek řeší v1.js / v2.js.
   ===================================================================== */
const D=window.MANEK;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const vat=n=>Math.round(n*1.21);
const kc=n=>new Intl.NumberFormat('cs-CZ').format(Math.round(n))+' Kč';
const kcOld=n=>new Intl.NumberFormat('de-DE').format(Math.round(n))+',- Kč'; // styl manek.cz: 69.215,- Kč
const AV='10';
const img=(n,alt='',cls='',sizes='')=>`<img src="./assets/m/${n}.webp?v=${AV}" alt="${esc(alt)}" ${cls?`class="${cls}"`:''} loading="lazy" decoding="async">`;
const brandImg=(n,alt='',cls='')=>`<img src="./assets/brand/${n}.png?v=${AV}" alt="${esc(alt)}" ${cls?`class="${cls}"`:''}>`;
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const getProduct=id=>D.products.find(p=>p.id===id);
const getBlade=id=>D.blades.find(b=>b.id===id);
const inCat=c=>D.products.filter(p=>p.cat===c);
const stockCls=s=>/skladem/i.test(s)?'ok':/týdne/.test(s)?'late':'soon';
const icon=n=>({
 cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
 down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
 sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4"/></svg>',
 truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
 wrench:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path transform="rotate(-45 12 12)" d="M1.64 10.7H4.2v2.6H1.64A3.6 3.6 0 0 0 8.39 13.2h7.22A3.6 3.6 0 0 0 22.36 13.3H19.8v-2.6h2.56A3.6 3.6 0 0 0 15.61 10.8H8.39A3.6 3.6 0 0 0 1.64 10.7z"/></svg>',
 digger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="17" width="13" height="4" rx="2"/><path d="M4 17v-5h5l2 3v2"/><path d="M11 14l4-8 5 4"/><path d="M20 10l1.8 4H17.5z"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 12h12"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 6v12M6 12h12"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'})[n]||'';
const stars=(n=5)=>`<span class="stars" aria-label="${n} z 5">${Array.from({length:5},(_,i)=>`<i class="${i<n?'on':''}">${icon('star')}</i>`).join('')}</span>`;

/* ---------- patička: doprava po ČR a sociální sítě (obě verze) ---------- */
const delivBand=(cls)=>`<section class="${cls}"><div class="${cls}-in"><div class="dv-map"><img src="./assets/brand/map-czsk.png?v=${AV}" alt="Mapa České republiky a Slovenska s prodejnami v Olomouci a Brně" class="dv-a"><img src="./assets/brand/map-hover-czsk.png?v=${AV}" alt="" class="dv-b" aria-hidden="true"></div><div class="dv-txt"><b>Dodáváme do celé ČR i na Slovensko</b><span>Produkty skladem <strong>odesíláme do 24 hodin</strong></span></div><ul class="dv-logos" aria-label="Dopravci a platby">${D.firm.carriers.map(([f,t])=>`<li><img src="./assets/brand/${f}.png?v=${AV}" alt="${t}"></li>`).join('')}</ul></div></section>`;
/* loga značek: rozpoznání značky z textu / obrázku kategorie a vykreslení čipů s logy */
/* bílé verze log (patička v2, carousel): oficiální SVG, kde existuje a odpovídá logu na manek.cz, jinak bílé PNG z log manek.cz */
const BRW={husqvarna:'svg/husqvarna-w.svg'};const brandWhite=id=>`./assets/brand/${BRW[id]||BR[id][0]+'-w.png'}?v=${AV}`;
const BR={husqvarna:['strip-7','Husqvarna'],norton:['strip-9','NORTON Clipper'],honda:['strip-4','HONDA'],medved:['strip-3','MEDVED'],atlas:['strip-6','Atlas Copco'],master:['strip-1','MASTER'],terma:['strip-2','TERMA']};
const BR_RX=[[/husqvarna|dynapac/i,'husqvarna'],[/norton|clipper/i,'norton'],[/honda/i,'honda'],[/medved/i,'medved'],[/atlas/i,'atlas'],[/\bmaster\b/i,'master'],[/terma/i,'terma']];
const brandsIn=t=>BR_RX.filter(([r])=>r.test(t||'')).map(([,b])=>b);
const IMG_BR={'mm-pechy':['husqvarna'],'mm-desky':['husqvarna'],'mm-valce':['husqvarna'],'mm-vibratory':['husqvarna'],'mm-listy':['husqvarna'],'mm-kotouce':['norton','husqvarna'],'mm-korunky':['norton','husqvarna'],'mm-jadrove':['husqvarna'],'mm-pily-obklady':['norton'],'mm-stolove-pily':['norton','husqvarna'],'mm-stolove-husqvarna':['husqvarna'],'mm-rezace-norton':['norton'],'mm-rezace-husqvarna':['husqvarna'],'mm-rozbrusovaci':['husqvarna'],'e-eu22it':['honda','medved'],'e-eu10i':['honda'],'e-eu32i':['honda'],'mm-generatory':['atlas','medved'],'mm-kompresory':['atlas'],'mm-hydr-naradi':['atlas'],'mm-agregaty':['atlas'],'mm-odvlhcovace':['master'],'mm-topidla':['master'],'mm-rakety':['terma']};
const brandsOfImg=n=>IMG_BR[n]||[];
const brandsOfP=p=>{const c=D.categories[p.cat];return [...new Set([...(c&&c.brand?[c.brand]:[]),...brandsIn((p.group||'')+' '+(p.type||'')+' '+p.name)])];};
const logos=(ids,cls='')=>{ids=[...new Set(ids)].filter(i=>BR[i]);return ids.length?`<span class="lgs ${cls}">${ids.map(id=>`<i title="${BR[id][1]}">${brandImg(BR[id][0]+(/lgs-white/.test(cls)?'-w':''),BR[id][1])}</i>`).join('')}</span>`:'';};
/* platební možnosti – loga z patičky manek.cz */
const payLogos=(cls)=>`<div class="${cls}"><small>Platit můžete</small><ul aria-label="Platební možnosti">${(cls==='pay2'?[['svg/visa-w.svg','VISA'],['svg/mastercard-w.svg','Mastercard'],['kb-w.png','Komerční banka – MojePlatba'],['essox-w.png','ESSOX – nákup na splátky']]:[['card-3.png','VISA'],['card-4.png','Mastercard'],['card-5.png','Komerční banka – MojePlatba'],['essox.png','ESSOX – nákup na splátky']]).map(([f,t])=>`<li><img src="./assets/brand/${f}?v=${AV}" alt="${t}" title="${t}"></li>`).join('')}</ul></div>`;
const socials=(cls)=>`<p class="${cls}">${D.firm.social.map(([t,u,ic])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="MANEK na ${t}"><img src="./assets/brand/${ic}.svg?v=${AV}" alt=""><span>${t}</span></a>`).join('')}</p>`;

/* ---------- verze ---------- */
const qsV=new URLSearchParams(location.search).get('v');
let VER=qsV==='2'||qsV==='1'?qsV:read('manek-ver','1');
const VIEWS={};
const view=()=>VIEWS[VER];
function setVersion(v){VER=v;const hs=document.getElementById('hero-switch');if(hs)hs.hidden=true;save('manek-ver',v);$('#css-v1').disabled=v!=='1';$('#css-v2').disabled=v!=='2';document.body.dataset.v=v;
 const u=new URL(location.href);u.searchParams.set('v',v);history.replaceState(null,'',u);mountShell();render();}

/* ---------- košík ---------- */
let cart=read('manek-cart',[]);
const persist=()=>{save('manek-cart',cart);updateBadges();refreshDrawer()};
function lineInfo(l){if(l.key.startsWith('k:')){const [,id,d]=l.key.split(':');const b=getBlade(id),r=b&&b.rows.find(x=>String(x[0])===d);if(!b||!r)return null;return {name:`Diamantový kotouč ${b.name}`,sub:`průměr ${r[0]} mm · vrtání ${r[1]} mm · segment ${r[2]} mm`,img:b.img,price:r[4],stock:r[3],href:`#k/${b.id}`};}
 const p=getProduct(l.key.slice(2));if(!p)return null;return {name:`${p.type} ${p.name}`,sub:p.note||p.row.slice(0,2).map(r=>`${r[0]} ${r[1]} ${r[2]}`).join(' · '),img:p.img,price:p.price,stock:p.stock,href:`#p/${p.id}`};}
const cartLines=()=>cart.map(l=>({...l,info:lineInfo(l)})).filter(l=>l.info);
const cartCount=()=>cart.reduce((n,l)=>n+l.qty,0);
const cartTotal=()=>cartLines().reduce((n,l)=>n+l.info.price*l.qty,0);
function addToCart(key,qty=1){qty=Math.max(1,Number(qty)||1);const f=cart.find(l=>l.key===key);if(f)f.qty+=qty;else cart.push({key,qty});persist();const i=lineInfo({key});view().onAdd?.(i,qty);}
function setQty(key,q){const f=cart.find(l=>l.key===key);if(!f)return;f.qty=Math.max(1,q);persist();}
function removeLine(key){cart=cart.filter(l=>l.key!==key);persist();}
function updateBadges(){$$('[data-cart-count]').forEach(e=>{const n=cartCount();e.textContent=n;e.hidden=!n});$$('[data-cart-total]').forEach(e=>e.textContent=cartCount()?kc(cartTotal()):'')}

/* ---------- hledání ---------- */
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function searchAll(q){q=norm(q.trim());if(q.length<2)return [];const out=[];
 D.products.forEach(p=>{if(norm(`${p.type} ${p.name} ${p.group}`).includes(q))out.push({href:`#p/${p.id}`,name:`${p.type} ${p.name}`,img:p.img,price:p.price,kind:'Produkt'})});
 D.blades.forEach(b=>{if(norm(`diamantovy kotouc ${b.name} ${b.use}`).includes(q))out.push({href:`#k/${b.id}`,name:`Diamantový kotouč ${b.name}`,img:b.img,price:Math.min(...b.rows.map(r=>r[4])),kind:'Kotouč',from:true})});
 Object.entries(D.categories).forEach(([k,c])=>{if(norm(c.name).includes(q))out.unshift({href:`#c/${k}`,name:c.name,img:c.hero,kind:'Kategorie'})});
 return out.slice(0,8);}
document.addEventListener('input',e=>{const i=e.target.closest('[data-search]');if(!i)return;const box=$(i.dataset.search);if(!box)return;const r=searchAll(i.value);
 box.hidden=!i.value.trim();box.innerHTML=r.length?r.map(x=>`<a href="${x.href}" class="sr-item">${img(x.img,'')}<span><small>${x.kind}</small><b>${esc(x.name)}</b></span>${x.price?`<em>${x.from?'od ':''}${kc(x.price)}</em>`:''}</a>`).join(''):`<p class="sr-empty">Nic jsme nenašli. Zkuste „pěch", „kotouč" nebo „EU 22".</p>`;});
document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))$$('.sr-box').forEach(b=>b.hidden=true);});

/* ---------- konfigurátor diamantových kotoučů ---------- */
const CFG={open:false,step:0,machine:'',material:'',diameter:0,silent:false};
const cfgMatch=()=>D.blades.filter(b=>(!CFG.material||b.mat.includes(CFG.material))&&(!CFG.silent||b.silent));
function cfgResults(){const out=[];cfgMatch().forEach(b=>b.rows.forEach(r=>{if(!CFG.diameter||r[0]===CFG.diameter)out.push({b,r})}));
 out.sort((a,b)=>(stockCls(a.r[3])==='ok'?0:1)-(stockCls(b.r[3])==='ok'?0:1)||a.r[4]-b.r[4]);return out;}
const cfgDiameters=()=>[...new Set(cfgMatch().flatMap(b=>b.rows.map(r=>r[0])))].sort((a,b)=>a-b);
const MACHINE_SVG={table:'<path d="M6 30h52M12 30v16M52 30v16M20 30a12 12 0 0 1 24 0"/><circle cx="32" cy="30" r="6"/>',grinder:'<path d="M10 34h28l6-6h10v12H44l-6-6"/><circle cx="20" cy="34" r="10"/>',cutoff:'<path d="M14 36h22l10-10h8M36 36v8"/><circle cx="16" cy="36" r="11"/>',tile:'<path d="M8 38h48M14 38v8M50 38v8M26 38a6 6 0 0 1 12 0M20 30h24"/>',stone:'<path d="M8 40h48M16 40V22h32v18"/><circle cx="32" cy="30" r="8"/>',block:'<path d="M8 42h48M14 42V18h36v24"/><circle cx="32" cy="28" r="9"/>',joint:'<path d="M10 42h44M16 42l6-16h20l4 16"/><circle cx="24" cy="38" r="6"/>',core:'<path d="M28 8h8v30h-8zM24 38h16v6H24zM20 50h24"/>',grind:'<path d="M12 40h40M22 40V28h20v12M28 28v-8h8v8"/>'};
const MAT_SVG={dlazba:'<path d="M6 22h20v10H6zM30 22h28v10H30zM6 36h28v10H6zM38 36h20v10H38z"/>',beton:'<path d="M8 20h48v28H8z"/><circle cx="20" cy="30" r="2"/><circle cx="36" cy="38" r="2"/><circle cx="46" cy="26" r="2"/>',cihly:'<path d="M6 18h24v8H6zM34 18h24v8H34zM6 30h12v8H6zM22 30h24v8H22zM50 30h8v8h-8zM6 42h24v8H6zM34 42h24v8H34z"/>',zula:'<path d="M10 44 20 18l14 8 10-10 10 28z"/>',mramor:'<path d="M8 18h48v30H8z"/><path d="M14 24c8 4 10 12 22 10s14 6 16 10"/>',keramika:'<path d="M8 16h22v15H8zM34 16h22v15H34zM8 35h22v15H8zM34 35h22v15H34z"/>'};
const pic=(svg)=>`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>`;
function cfgOpen(){Object.assign(CFG,{open:true,step:0,machine:'',material:'',diameter:0,silent:false});let m=$('#cfg');if(!m){m=document.createElement('div');m.id='cfg';document.body.appendChild(m);}
 m.className='cfg-overlay';m.hidden=false;document.body.classList.add('no-scroll');cfgDraw();requestAnimationFrame(()=>m.classList.add('in'));}
function cfgClose(){const m=$('#cfg');if(!m)return;m.classList.remove('in');document.body.classList.remove('no-scroll');setTimeout(()=>m.hidden=true,300);}
/* fotky strojů (z manek.cz, chybějící z Magnificu) a vzorky materiálů (Magnific) místo ikon */
const CFG_IMG={uhlova:'c-uhlova',rozbrus:'mm-rozbrusovaci',obklad:'mm-pily-obklady',stolova:'mm-stolove-pily',kamen:'c-kamen',blokova:'mm-stolove-husqvarna',rezac:'mm-rezace-norton',jadrova:'mm-jadrove',brouseni:'c-brouseni'};
const MAT_IMG={dlazba:'c-dlazba',beton:'c-beton',cihly:'c-cihly',zula:'c-zula',mramor:'c-mramor',keramika:'c-keramika'};
function cfgDraw(){const m=$('#cfg');const steps=['Stroj','Materiál','Průměr','Výsledky'];const s=CFG.step;const C=D.configurator;
 const demo=CFG.machine&&CFG.machine!==C.demoMachine;
 const count=cfgResults().length;
 let body='';
 if(s===0)body=`<h3 class="cfg-q">Jakým strojem budete řezat?</h3><p class="cfg-hint">Vyberte jednu možnost. Další otázka se zobrazí sama.</p>
  <div class="cfg-grid cfg-machines">${C.machines.map(([id,t,ic])=>`<button type="button" class="cfg-opt ${CFG.machine===id?'on':''}" data-cfg="machine" data-val="${id}"><span class="cfg-ic">${CFG_IMG[id]?img(CFG_IMG[id],t,'cfg-photo'):pic(MACHINE_SVG[ic])}</span><b>${t}</b>${id===C.demoMachine?'<em>nejčastější</em>':''}</button>`).join('')}</div>`;
 if(s===1)body=`<h3 class="cfg-q">Co budete řezat?</h3><p class="cfg-hint">Podle materiálu vybereme typ segmentu a pojiva.</p>
  <div class="cfg-grid cfg-mats">${C.materials.map(([id,t,sub])=>{const n=D.blades.filter(b=>b.mat.includes(id)).length;return `<button type="button" class="cfg-opt ${CFG.material===id?'on':''}" data-cfg="material" data-val="${id}" ${n?'':'disabled'}><span class="cfg-ic">${MAT_IMG[id]?img(MAT_IMG[id],t,'cfg-photo'):pic(MAT_SVG[id])}</span><b>${t}</b><small>${sub}</small><em class="cfg-n">${n} ${n===1?'kotouč':n<5?'kotouče':'kotoučů'}</em></button>`}).join('')}</div>`;
 if(s===2){const ds=cfgDiameters();body=`<h3 class="cfg-q">Jaký průměr kotouče potřebujete?</h3><p class="cfg-hint">Průměr najdete na krytu pily nebo v návodu. Nevíte? Zvolte „nevím" a ukážeme všechny.</p>
  <div class="cfg-grid cfg-dias">${ds.map(d=>`<button type="button" class="cfg-opt cfg-dia ${CFG.diameter===d?'on':''}" data-cfg="diameter" data-val="${d}"><span class="cfg-disc" style="--s:${0.55+((d-300)/200)*0.45}"></span><b>${d} mm</b></button>`).join('')}<button type="button" class="cfg-opt cfg-dia" data-cfg="diameter" data-val="0"><span class="cfg-disc q">?</span><b>nevím</b></button></div>
  <label class="cfg-toggle"><input type="checkbox" data-cfg-silent ${CFG.silent?'checked':''}><span></span><b>Řežu v obytné zóně nebo v interiéru</b><small>doporučíme tiché kotouče SILENCIO (−9 až −15 dB)</small></label>`;}
 if(s===3){const r=cfgResults();body=demo?`<div class="cfg-demo"><h3 class="cfg-q">Pro tento stroj vám kotouč vybereme osobně</h3><p>V ukázce konfigurátoru jsou data jen pro <b>stolové pily</b>. V ostré verzi tu budou kotouče pro všechny stroje.</p><div class="cfg-demo-btns"><button class="btn primary" type="button" data-cfg-machine-demo>Zobrazit kotouče pro stolové pily</button><a class="btn ghost" href="tel:776195303">${icon('phone')} 776 195 303</a></div></div>`
  :r.length?`<h3 class="cfg-q">Doporučujeme ${r.length===1?'tento kotouč':`${r.length} ${r.length<5?'kotouče':'kotoučů'}`}</h3><p class="cfg-hint">Seřazeno: skladem první, pak podle ceny. Ceny bez DPH po slevě 10 %.</p>
  <div class="cfg-results">${r.map(({b,r:row},i)=>`<article class="cfg-res ${i===0?'best':''}">${i===0?'<span class="cfg-badge">Nejlepší volba</span>':''}${img(b.img,b.name)}<div class="cfg-res-main"><b>${b.name}</b><small>${esc(b.use)}</small><ul><li>⌀ ${row[0]} mm</li><li>vrtání ${row[1]} mm</li><li>segment ${row[2]} mm</li>${b.silent?'<li class="silent">tichý řez</li>':''}</ul></div><div class="cfg-res-buy"><span class="stock ${stockCls(row[3])}">${row[3]}</span><strong>${kc(row[4])}</strong><small>${kc(vat(row[4]))} s DPH</small><button class="btn primary sm" type="button" data-add="k:${b.id}:${row[0]}">${icon('cart')} Do košíku</button></div></article>`).join('')}</div>`
  :`<div class="cfg-demo"><h3 class="cfg-q">Tuhle kombinaci nemáme skladem</h3><p>Zkuste jiný průměr, nebo zavolejte – kotouč objednáme.</p><button class="btn primary" type="button" data-cfg-step="2">Změnit průměr</button></div>`;}
 const lab=k=>({machine:(C.machines.find(x=>x[0]===CFG.machine)||[])[1],material:(C.materials.find(x=>x[0]===CFG.material)||[])[1],diameter:CFG.diameter?CFG.diameter+' mm':s>2?'všechny':''})[k];
 m.innerHTML=`<div class="cfg-panel" role="dialog" aria-modal="true" aria-labelledby="cfg-title">
 <header class="cfg-head"><span class="cfg-logo">${icon('sliders')}</span><h2 id="cfg-title">Konfigurátor diamantových kotoučů</h2><button class="cfg-x" type="button" data-cfg-close aria-label="Zavřít">${icon('close')}</button></header>
 <ol class="cfg-steps">${steps.map((t,i)=>`<li class="${i<s?'done':i===s?'cur':''}"><button type="button" ${i<s?`data-cfg-step="${i}"`:'disabled'}><span>${i<s?icon('check'):i+1}</span>${t}</button></li>`).join('')}</ol>
 <div class="cfg-body"><div class="cfg-main" key="${s}">${body}</div>
 <aside class="cfg-sum"><p class="cfg-sum-t">Vaše volba</p><dl>${[['Stroj','machine'],['Materiál','material'],['Průměr','diameter']].map(([t,k])=>`<div class="${lab(k)?'set':''}"><dt>${t}</dt><dd>${lab(k)||'—'}</dd></div>`).join('')}${CFG.silent?'<div class="set"><dt>Tichý řez</dt><dd>ano</dd></div>':''}</dl>
 <p class="cfg-live"><b>${demo?'—':count}</b> ${demo?'variant v ukázce':count===1?'vhodná varianta':count<5?'vhodné varianty':'vhodných variant'}<small>kotouč × průměr</small></p>
 <p class="cfg-help">Nevíte si rady? <a href="tel:776195303">776 195 303</a></p></aside></div>
 <footer class="cfg-foot">${s>0?`<button class="btn ghost" type="button" data-cfg-step="${s-1}">← Zpět</button>`:'<span></span>'}${s===2?`<button class="btn primary" type="button" data-cfg-step="3">Zobrazit výsledky ${icon('arrow')}</button>`:`<button class="btn link" type="button" data-cfg-close>Zrušit</button>`}</footer></div>`;}
document.addEventListener('click',e=>{const t=e.target;
 if(t.closest('[data-cfg-open]')){e.preventDefault();cfgOpen();return;}
 if(!t.closest('#cfg'))return;
 if(t.closest('[data-cfg-close]')||t.id==='cfg'){cfgClose();return;}
 const o=t.closest('[data-cfg]');if(o&&!o.disabled){const k=o.dataset.cfg,v=o.dataset.val;CFG[k]=k==='diameter'?Number(v):v;if(k==='material'){CFG.diameter=0;}
  o.classList.add('on');setTimeout(()=>{CFG.step=Math.min(3,CFG.step+1);cfgDraw();},k==='diameter'?260:220);return;}
 const st=t.closest('[data-cfg-step]');if(st){CFG.step=Number(st.dataset.cfgStep);cfgDraw();return;}
 if(t.closest('[data-cfg-machine-demo]')){CFG.machine=D.configurator.demoMachine;cfgDraw();return;}});
document.addEventListener('change',e=>{if(e.target.matches('[data-cfg-silent]')){CFG.silent=e.target.checked;if(CFG.diameter&&!cfgDiameters().includes(CFG.diameter))CFG.diameter=0;cfgDraw();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#cfg')&&!$('#cfg').hidden)cfgClose();closeDrawer();}});

/* ---------- košík: přidání, množství ---------- */
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){e.preventDefault();const q=a.dataset.qtyFrom?Number($(a.dataset.qtyFrom)?.value||1):1;addToCart(a.dataset.add,q);return;}
 const r=e.target.closest('[data-remove]');if(r){removeLine(r.dataset.remove);view().refreshCart?.();if(location.hash.startsWith('#kosik')||location.hash.startsWith('#objednavka'))render();return;}
 const q=e.target.closest('[data-qty]');if(q){const l=cart.find(x=>x.key===q.dataset.qty);if(l){setQty(l.key,l.qty+Number(q.dataset.d));view().refreshCart?.();if(/#(kosik|objednavka)/.test(location.hash))render();}return;}
 const s=e.target.closest('[data-step]');if(s){const i=$(s.dataset.step);if(i){i.value=Math.max(1,Number(i.value||1)+Number(s.dataset.d));}return;}
 if(e.target.closest('[data-open-cart]')){e.preventDefault();openDrawer();return;}
 if(e.target.closest('[data-close-drawer]')){closeDrawer();return;}
 const v=e.target.closest('[data-ver]');if(v){setVersion(v.dataset.ver);return;}});

/* ---------- boční košík (obě verze, vzhled řeší CSS) ---------- */
function drawerHtml(){const L=cartLines();const t=cartTotal();
 return `<div class="drawer-panel" role="dialog" aria-label="Košík"><header><h2>Košík <small>${cartCount()} ks</small></h2><button type="button" data-close-drawer aria-label="Zavřít">${icon('close')}</button></header>
 ${L.length?`<div class="drawer-lines">${L.map(l=>`<div class="dl">${img(l.info.img,'')}<div><a href="${l.info.href}" data-close-drawer>${esc(l.info.name)}</a><small>${esc(l.info.sub)}</small><div class="dl-row"><span class="qty"><button type="button" data-qty="${l.key}" data-d="-1" aria-label="Méně">${icon('minus')}</button><b>${l.qty}</b><button type="button" data-qty="${l.key}" data-d="1" aria-label="Více">${icon('plus')}</button></span><strong>${kc(l.info.price*l.qty)}</strong></div></div><button class="dl-x" type="button" data-remove="${l.key}" aria-label="Odebrat">${icon('close')}</button></div>`).join('')}</div>
 <footer><div class="drawer-sum"><span>Celkem bez DPH</span><b>${kc(t)}</b></div><div class="drawer-sum vat"><span>s DPH</span><span>${kc(vat(t))}</span></div><p class="drawer-free">${icon('truck')} Doprava strojů a kotoučů zdarma</p><a class="btn primary block" href="#objednavka" data-close-drawer>Pokračovat k objednávce ${icon('arrow')}</a><a class="btn link block" href="#kosik" data-close-drawer>Zobrazit košík</a></footer>`
 :`<div class="drawer-empty"><p>Košík je prázdný.</p><a class="btn primary" href="#c/vibracni-pechy" data-close-drawer>Prohlédnout stroje</a></div>`}</div>`;}
function openDrawer(){let d=$('#drawer');if(!d){d=document.createElement('div');d.id='drawer';d.className='drawer';document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d)closeDrawer()});}
 d.innerHTML=drawerHtml();d.hidden=false;requestAnimationFrame(()=>d.classList.add('in'));}
function closeDrawer(){const d=$('#drawer');if(!d||d.hidden)return;d.classList.remove('in');setTimeout(()=>d.hidden=true,280);}
function refreshDrawer(){const d=$('#drawer');if(d&&!d.hidden)d.innerHTML=drawerHtml();}

/* ---------- objednávka: 2 kroky (košík → údaje, doprava a platba) ---------- */
let order=read('manek-order',{ship:'ppl',pay:'prevod'});
const SHIP=[['ppl','Doručení dopravcem PPL / TOPTRANS','na adresu v ČR i na Slovensko','zdarma'],['olomouc','Osobní odběr – Olomouc','Přerovská 68, 779 00 Olomouc','zdarma'],['brno','Osobní odběr – Brno','Hviezdoslavova 41, 627 00 Brno','zdarma']];
const PAY=[['prevod','Bankovním převodem','platební údaje pošleme e-mailem'],['karta','Platební kartou online','Visa, Mastercard'],['prodejna','Na prodejně','hotově nebo kartou při převzetí',['olomouc','brno']],['essox','Nákup na splátky ESSOX','s odkladem, schválení online']];
// rozepsané údaje se ukládají, aby je překreslení (změna dopravy) nesmazalo
document.addEventListener('input',e=>{const f=e.target.closest('form[data-order]');if(!f||!e.target.name||['ship','pay'].includes(e.target.name))return;order[e.target.name]=e.target.type==='checkbox'?e.target.checked:e.target.value;save('manek-order',order);});
document.addEventListener('change',e=>{const f=e.target.closest('form[data-order]');if(!f)return;if(e.target.type==='checkbox'&&e.target.name){order[e.target.name]=e.target.checked;save('manek-order',order);render(false);return;}
 if(['ship','pay'].includes(e.target.name)){order[e.target.name]=e.target.value;if(order.pay==='prodejna'&&order.ship==='ppl')order.pay='prevod';save('manek-order',order);render(false);}});
const ov=k=>esc(order[k]||'');
document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.order===undefined)return;e.preventDefault();if(!f.checkValidity()){f.reportValidity();return;}
 const fd=Object.fromEntries(new FormData(f));order={...order,...fd};save('manek-order',order);
 save('manek-last',{n:'2026'+String(Date.now()).slice(-5),lines:cartLines().map(l=>({name:l.info.name,qty:l.qty,price:l.info.price})),total:cartTotal(),email:fd.email,ship:order.ship,pay:order.pay});cart=[];persist();location.hash='#hotovo';});
document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.form!=='demo')return;e.preventDefault();if(!f.checkValidity()){f.reportValidity();return;}toast('Děkujeme! V ukázce se formulář nikam neodesílá.');f.reset();});

/* ---------- chatbot ---------- */
const BOT=[[/doprav|doruc|posl/,'Stroje a diamantové kotouče vozíme zdarma po celé ČR i na Slovensko. Zboží skladem odesíláme do 24 hodin.'],
 [/servis|oprav|zaruk/,'Děláme autorizovaný záruční i pozáruční servis Husqvarna, Atlas Copco a motorů HONDA. Na stroje koupené u nás máte 15% slevu na pozáruční servisní práce.'],
 [/kotouc|konfigur|rezat|řez/,'S výběrem kotouče pomůže konfigurátor – 3 otázky a máte doporučení. <button class="chip" type="button" data-cfg-open>Spustit konfigurátor</button>'],
 [/pujc|půjč|pronaj/,'Půjčujeme stavební mechanizaci, mobilní kompresory a generátory. Domluvte se na prodejně v Olomouci (776 195 303) nebo v Brně (774 404 112).'],
 [/splat|essox/,'Ano, stroje můžete koupit na splátky s odkladem přes ESSOX. Vyberete si to v objednávce.'],
 [/olomouc|brno|prodejn|adres|kde/,'Prodejny: Olomouc, Přerovská 68 (776 195 303) a Brno, Hviezdoslavova 41 (774 404 112). E-mail info@manek.cz.']];
function botAnswer(q){const n=norm(q);const a=BOT.find(([r])=>r.test(n));return a?a[1]:'Na tohle vám nejlépe odpoví technik. Zavolejte 776 195 303, nebo nechte číslo a ozveme se. <button class="chip" type="button" data-bot="zavolejte">Zavolejte mi</button>';}
function botMount(){if($('#bot'))return;const b=document.createElement('div');b.id='bot';b.innerHTML=`<button class="bot-btn" type="button" data-bot-toggle aria-label="Otevřít poradnu">${icon('chat')}<span>Poradíme</span></button>
 <div class="bot-panel" hidden><header><span class="bot-av">M</span><div><b>Poradna MANEK</b><small><i></i> technik je online</small></div><button type="button" data-bot-toggle aria-label="Zavřít">${icon('close')}</button></header>
 <div class="bot-log"><p class="bot-msg">Dobrý den 👋 S čím vám můžeme pomoct? Vyberte téma, nebo napište dotaz.</p><div class="bot-chips">${['Doprava','Servis','Výběr kotouče','Půjčovna','Splátky'].map(t=>`<button class="chip" type="button" data-bot="${t}">${t}</button>`).join('')}</div></div>
 <form class="bot-form"><input placeholder="Napište dotaz…" aria-label="Dotaz" autocomplete="off"><button type="submit" aria-label="Odeslat">${icon('arrow')}</button></form><p class="bot-note">Ukázka: odpovědi jsou předpřipravené.</p></div>`;document.body.appendChild(b);
 const say=(q)=>{const log=$('.bot-log',b);log.insertAdjacentHTML('beforeend',`<p class="bot-msg me">${esc(q)}</p>`);setTimeout(()=>{log.insertAdjacentHTML('beforeend',`<p class="bot-msg">${q==='zavolejte'?'Rádi zavoláme. Nechte nám číslo: <form class="bot-call" data-form="demo"><input type="tel" required placeholder="Telefon" aria-label="Telefon"><button class="chip" type="submit">Odeslat</button></form>':botAnswer(q)}</p>`);log.scrollTop=log.scrollHeight;},450);log.scrollTop=log.scrollHeight;};
 b.addEventListener('click',e=>{if(e.target.closest('[data-bot-toggle]')){const p=$('.bot-panel',b);p.hidden=!p.hidden;b.classList.toggle('open',!p.hidden);if(!p.hidden)$('input',p).focus();return;}const c=e.target.closest('[data-bot]');if(c)say(c.dataset.bot);});
 $('.bot-form',b).addEventListener('submit',e=>{e.preventDefault();const i=$('input',e.target);if(i.value.trim()){say(i.value.trim());i.value='';}});
 setTimeout(()=>{if(!b.classList.contains('open'))b.classList.add('nudge')},6000);}

/* ---------- toast ---------- */
function toast(t){let el=$('#toast');if(!el){el=document.createElement('div');el.id='toast';el.setAttribute('role','status');document.body.appendChild(el);}el.innerHTML=t;el.classList.add('in');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('in'),2800);}

/* ---------- přepínač verzí ---------- */
/* mřížka „jedna řada“: ukáže tolik karet, kolik se vejde do řady (na mobilu 4) */
function fitRows(){document.querySelectorAll('[data-onerow]').forEach(g=>{const n=getComputedStyle(g).gridTemplateColumns.split(' ').length;const show=n>=3?n:4;[...g.children].forEach((el,i)=>el.hidden=i>=show);});}
addEventListener('resize',fitRows);
/* panel přepínačů návrhu (verze, úvodní banner, půjčovna): jde přetáhnout myší i prstem za úchyt, poloha se pamatuje; dvojklik na úchyt = výchozí místo vlevo dole */
function protoDock(){let d=document.getElementById('proto-dock');if(d)return d;
 d=document.createElement('div');d.id='proto-dock';d.innerHTML='<button type="button" class="dock-grip" aria-label="Přesunout panel přepínačů (dvojklik vrátí vlevo dolů)" title="Přetáhněte kamkoli · dvojklik = zpět vlevo dolů"><i></i><i></i><i></i><i></i><i></i><i></i></button><div class="dock-stack"></div>';
 document.body.appendChild(d);const grip=d.querySelector('.dock-grip');
 const place=p=>{if(!p){d.style.left='';d.style.top='';d.style.right='';d.style.bottom='';d.classList.remove('moved');return;}const r=d.getBoundingClientRect();const x=Math.min(Math.max(6,p.x),innerWidth-r.width-6),y=Math.min(Math.max(6,p.y),innerHeight-r.height-6);d.style.left=x+'px';d.style.top=y+'px';d.style.right='auto';d.style.bottom='auto';d.classList.add('moved');};
 d._place=()=>place(read('manek-dock',null));
 let start=null;
 grip.addEventListener('pointerdown',e=>{e.preventDefault();const r=d.getBoundingClientRect();start={dx:e.clientX-r.left,dy:e.clientY-r.top};grip.setPointerCapture(e.pointerId);d.classList.add('dragging');});
 grip.addEventListener('pointermove',e=>{if(!start)return;place({x:e.clientX-start.dx,y:e.clientY-start.dy});});
 const end=e=>{if(!start)return;start=null;d.classList.remove('dragging');const r=d.getBoundingClientRect();save('manek-dock',{x:Math.round(r.left),y:Math.round(r.top)});};
 grip.addEventListener('pointerup',end);grip.addEventListener('pointercancel',end);
 grip.addEventListener('dblclick',()=>{save('manek-dock',null);place(null);});
 grip.addEventListener('keydown',e=>{const k={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(!k)return;e.preventDefault();const r=d.getBoundingClientRect();place({x:r.left+k[0],y:r.top+k[1]});end({});start=null;save('manek-dock',{x:Math.round(d.getBoundingClientRect().left),y:Math.round(d.getBoundingClientRect().top)});});
 addEventListener('resize',()=>d._place());
 return d;}
/* vloží přepínač do panelu (nad přepínač verze) a srovná polohu panelu, kdyby se změnila jeho velikost */
function dockAdd(el,top){const s=protoDock().querySelector('.dock-stack');if(el.parentNode!==s){top?s.prepend(el):s.appendChild(el);}protoDock()._place();setTimeout(()=>protoDock()._place(),0);return el;}
function switchMount(){let s=$('#ver-switch');if(!s){s=document.createElement('div');s.id='ver-switch';dockAdd(s);}
 s.innerHTML=`<span>Návrh</span>${[['1','Verze 1','úprava stávajícího'],['2','Verze 2','nový design']].map(([v,t,sub])=>`<button type="button" data-ver="${v}" class="${VER===v?'on':''}" aria-pressed="${VER===v}"><b>${t}</b><small>${sub}</small></button>`).join('')}`;}

/* ---------- router ---------- */
function route(){const h=location.hash.replace(/^#/,'');const [r,id]=h.split('/');return {r:r||'home',id:decodeURIComponent(id||'')};}
function mountShell(){view().shell();switchMount();botMount();updateBadges();}
function render(scroll=true){const R=route();const V=view();let html='';
 switch(R.r){case'c':html=D.categories[R.id]?V.category(R.id):V.notFound();break;case'p':html=getProduct(R.id)?V.product(getProduct(R.id)):V.notFound();break;
  case'k':html=getBlade(R.id)?V.blade(getBlade(R.id)):V.notFound();break;case'kosik':html=V.cart();break;case'objednavka':html=cartCount()?V.checkout():V.cart();break;
  case'hotovo':html=V.done(read('manek-last',null));break;case'page':html=V.page(R.id);break;default:html=V.home();}
 $('#main').innerHTML=html;V.after?.(R);fitRows();setTimeout(fitRows,0);setTimeout(fitRows,250);V.navState?.(R);if(scroll)window.scrollTo({top:0,behavior:'instant'});
 const p=getProduct(R.id);const t=R.r==='c'?D.categories[R.id]?.name:R.r==='p'?(p&&`${p.type} ${p.name}`):R.r==='k'?`Diamantový kotouč ${getBlade(R.id)?.name||''}`:R.r==='kosik'?'Košík':R.r==='objednavka'?'Objednávka':null;
 document.title=t?`${t} | MANEK`:'MANEK stavební stroje – prodej, servis a půjčovna | Olomouc, Brno';}
addEventListener('hashchange',()=>{closeDrawer();render();});
window.addEventListener('DOMContentLoaded',()=>{$('#css-v1').disabled=VER!=='1';$('#css-v2').disabled=VER!=='2';document.body.dataset.v=VER;mountShell();render();});
