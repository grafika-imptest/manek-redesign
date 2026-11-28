/* =====================================================================
   VERZE 2 – volný redesign. Moderní obchod se stavební technikou:
   velké hledání, sortiment v obrazech, filtry, srovnání modelů,
   lepivý nákupní box, konfigurátor jako hlavní funkce webu.
   ===================================================================== */
VIEWS['2']=(()=>{
const F=D.firm;
const fx={groups:[],stock:false,max:0,sort:'rec',view:'rows',mat:'',silent:false};
document.addEventListener('click',e=>{const d=e.target.closest('[data-demo]');if(d&&document.body.dataset.v==='2'){e.preventDefault();toast(`„${esc(d.dataset.demo)}" v ukázce není. Připravené jsou Vibrační pěchy, Diamantové kotouče a Elektrocentrály Honda.`);}});
const logo=`<a class="logo2" href="#home" aria-label="MANEK stavební stroje spol. s r.o. – úvod"><span class="logo2-mark" role="img" aria-label="MANEK stavební stroje spol. s r.o."></span></a>`;
const catHref=(slug,t)=>slug?`href="#c/${slug}"`:`href="#" data-demo="${esc(t)}"`;

function shell(){
 $('#app').innerHTML=`<a class="skip" href="#main">Přejít na obsah</a>
 <div class="top2"><div class="w2 top2-in"><span class="top2-l"><span>${icon('shield')} ${F.years} let zkušeností</span><span>${icon('truck')} Skladem expedujeme do 24 h</span><span class="top2-x">${icon('wrench')} Autorizovaný servis</span></span><span class="top2-r">${F.stores.map(s=>`<a href="tel:${s.phone.replace(/\s/g,'')}">${s.city} <b>${s.phone}</b></a>`).join('')}</span></div></div>
 <header class="h2"><div class="w2 h2-in">${logo}
  <div class="search-wrap h2-search"><span>${icon('search')}</span><input type="search" placeholder="Hledejte stroj, typ nebo značku – např. „pěch", „EU 22", „kotouč 350"" aria-label="Hledat" data-search="#sr2"><div class="sr-box" id="sr2" hidden></div></div>
  <button class="h2-act cfg" type="button" data-cfg-open>${icon('sliders')}<span>Konfigurátor<small>kotoučů</small></span></button>
  <a class="h2-act" href="#page/kontakt">${icon('pin')}<span>Prodejny<small>Olomouc · Brno</small></span></a>
  <button class="h2-act cart" type="button" data-open-cart>${icon('cart')}<span>Košík<small data-cart-total></small></span><i class="badge2" data-cart-count hidden></i></button>
  <button class="h2-burger" type="button" data-burger aria-label="Menu">${icon('menu')}</button></div>
  <nav class="nav2" aria-label="Hlavní menu"><div class="w2 nav2-in"><button class="nav2-sort" type="button" data-mega-btn aria-expanded="false">${icon('menu')} Sortiment</button>
  ${D.nav.filter(([k])=>k!=='prodej').map(([k,t])=>`<a href="#page/${k}" data-nav="${k}">${t}</a>`).join('')}<span class="nav2-free">${icon('truck')} Doprava strojů zdarma · skladem odesíláme do 24 h</span></div>
  <div class="mega2" hidden><div class="w2 mega2-in"><ul class="mega2-tabs">${D.mega.map(([g],i)=>`<li><button type="button" data-mtab="${i}" class="${i?'':'on'}">${g}${icon('chev')}</button></li>`).join('')}</ul>
  <div class="mega2-panels">${D.mega.map(([g,items],i)=>`<div class="mega2-p" data-mpanel="${i}" ${i?'hidden':''}><h3>${g}</h3><div class="mega2-grid">${items.map(([slug,t,im,sub])=>`<a class="mega2-card" ${catHref(slug,t)}>${logos(brandsOfImg(im),'lgs-tr lgs-sm')}${img(im,'')}<b>${t}</b>${sub?`<small>${sub.join(' · ')}</small>`:''}${slug?'<em>v ukázce</em>':''}</a>`).join('')}</div></div>`).join('')}
  <aside class="mega2-cfg">${img('s-rezani-s','')}<div><b>Nevíte, který kotouč?</b><p>Konfigurátor vybere za vás.</p><button class="btn primary sm" type="button" data-cfg-open>Spustit</button></div></aside></div></div></div></nav></header>
 <main id="main" tabindex="-1"></main>
 ${heurekaTab()}
 ${delivBand('deliv2').replace('class="deliv2-in"','class="w2 deliv2-in"')}
 <footer class="f2"><div class="w2">
  <div class="f2-top"><div>${logo.replace('logo2','logo2 light')}<p>Autorizovaný prodej, servis a půjčovna stavebních strojů a mechanizace již ${F.years} let. Olomouc a Brno.</p>${socials('soc2')}</div>
  ${F.stores.map(s=>`<div><h3>${s.city}</h3><p>${s.street}<br>${s.zip}</p><p><a href="tel:${s.phone.replace(/\s/g,'')}">${s.phone}</a><br><a href="mailto:${F.email}">${F.email}</a></p></div>`).join('')}
  <div><h3>Nakupování</h3><p><a href="#page/doprava">Doprava a platba</a><br><a href="#page/obchodni-podminky">Obchodní podmínky</a><br><a href="#page/splatky">Nákup na splátky ESSOX</a><br><a href="#page/ochrana-udaju">Ochrana osobních údajů</a></p>${payLogos('pay2')}</div></div>
  <div class="f2-brands" aria-label="Zastupované značky">${D.brands.map(b=>`<span><img src="${brandWhite(b.id)}" alt="${esc(b.name)}" title="${esc(b.name)}"></span>`).join('')}</div>
  <p class="f2-copy">© 2026 MANEK stavební stroje spol. s r.o. · Návrh IMPnet – ukázka, objednávky se neodesílají</p></div></footer>`;
 const mb=$('[data-mega-btn]'),mp=$('.mega2');
 mb.onclick=()=>{mp.hidden=!mp.hidden;mb.setAttribute('aria-expanded',String(!mp.hidden));};
 mp.addEventListener('click',e=>{const t=e.target.closest('[data-mtab]');if(t){$$('[data-mtab]').forEach(x=>x.classList.toggle('on',x===t));$$('[data-mpanel]').forEach(p=>p.hidden=p.dataset.mpanel!==t.dataset.mtab);return;}if(e.target.closest('a'))closeMega();});
 mp.addEventListener('mouseover',e=>{const t=e.target.closest('[data-mtab]');if(t&&matchMedia('(hover:hover)').matches)t.click();});
 document.addEventListener('click',e=>{if(!e.target.closest('.nav2'))closeMega();});
 $('[data-burger]').onclick=()=>{mp.hidden=!mp.hidden;};
 const h=$('.h2');addEventListener('scroll',()=>h.classList.toggle('scrolled',scrollY>40),{passive:true});}
function heurekaTab(){const R=F.reviews,h=R.latest.filter(x=>x[2]==='Heureka');return `<aside class="hk2" tabindex="0" aria-label="Hodnocení obchodu na Heurece: ${R.heureka.pct} % zákazníků doporučuje">
 <span class="hk2-tab">${brandImg('heureka','Ověřeno zákazníky – Heureka')}<span class="hk2-v"><b>${R.heureka.pct} %</b> Ověřeno zákazníky</span></span>
 <div class="hk2-panel">${brandImg('heureka','Heureka – Ověřeno zákazníky','hk2-logo')}<div><p class="hk2-t">Ověřeno zákazníky</p><p class="hk2-n"><b>${R.heureka.pct} %</b> zákazníků doporučuje</p>${stars(5)}<p class="hk2-c">Obchod Manek.cz hodnotilo ${R.heureka.count} zákazníků</p></div>
 <ul>${h.map(([n,d])=>`<li>${stars(5)}<b>${n}</b><small>${d}</small></li>`).join('')}</ul>
 <p class="hk2-g">${brandImg('google','Google')} Google: <b>${R.google.pct} %</b> · ${R.google.count} hodnocení</p><a class="btn ghost sm" href="#" data-demo="Hodnocení na Heurece">Všechna hodnocení na Heurece</a></div></aside>`;}
function closeMega(){const mp=$('.mega2');if(mp&&!mp.hidden){mp.hidden=true;$('[data-mega-btn]')?.setAttribute('aria-expanded','false');}}

const crumbs=a=>`<nav class="crumbs2" aria-label="Drobečková navigace"><a href="#home">Úvod</a>${a.map((t,i)=>`<span>/</span>${i===a.length-1?`<b>${esc(t)}</b>`:`<a href="#home">${esc(t)}</a>`}`).join('')}</nav>`;
const specChips=(p,n=4)=>`<ul class="chips2">${p.row.slice(0,n).map(([l,v,u])=>`<li><small>${l.replace(/^motor HONDA.*$/,'výkon motoru').replace(/^motor HATZ.*$/,'výkon motoru').replace(' (š × d)','')}</small><b>${v}${u&&u!=='-'?' '+u:''}</b></li>`).join('')}</ul>`;
function pcard(p){return `<article class="pc2">${p.stock==='skladem'?'<span class="pc2-flag">Skladem</span>':''}<a class="pc2-img" href="#p/${p.id}">${logos(brandsOfP(p),'lgs-tr lgs-sm')}${p.noimg?`<span class="noimg">${icon('wrench')}</span>`:img(p.img,p.name)}</a><div class="pc2-b"><small>${p.type}</small><a href="#p/${p.id}"><b>${p.name}</b></a>${specChips(p,3)}<div class="pc2-f"><span><strong>${kc(p.price)}</strong><em>bez DPH · ${kc(vat(p.price))} s DPH</em></span><button class="btn primary sm" type="button" data-add="p:${p.id}" aria-label="Do košíku ${p.name}">${icon('cart')}</button></div></div></article>`;}

/* ---------- úvod ---------- */
let HERO=read('manek-hero','a');
/* inspirováno sekcí „Novinky" na manek.cz (akce kompresory Atlas Copco XAS, akce NORTON Clipper) – konkrétní podmínky akcí jsou ukázkové */
const RENT_MIN=Math.min(...(D.pages?.pujcovna.cats||[]).flatMap(c=>c.items.filter(i=>/^\d/.test(i[2])).map(i=>Number(i[2].split('/')[0].replace(/\D/g,'')))));
const PROMOS=[
 ['kompresory','Kompresory Atlas Copco','Akce · mobilní kompresory','Mobilní kompresory Atlas Copco XAS','Pojízdné šroubové kompresory pro bourací kladiva a pneumatické nářadí na stavbě. Spočítáme vám nabídku na míru – včetně servisu a dopravy.','Poptat kompresor','#page/kontakt','s-kompresor',''],
 ['kotouce','Akce NORTON Clipper','Akce · diamantové kotouče','Sleva na kotouče NORTON Clipper','Kotouče na dlažbu, beton, asfalt i kámen skladem. Správný kotouč vyberete za 30 sekund v konfigurátoru.','Spustit konfigurátor','#','s-rezani',' data-cfg-open'],
 ['magazin','Tištěný magazín 2027','Nové číslo · zdarma','Stavební sezóna 2027','Tištěný magazín MANEK: novinky Husqvarna a NORTON Clipper, rady techniků k výběru strojů a přehled servisních služeb. Pošleme vám ho zdarma domů nebo na stavbu.','Objednat magazín zdarma','#','s-magazin',' data-magazin'],
 ['pujcovna','Půjčovna od '+RENT_MIN+' Kč','Půjčovna · Olomouc','Stroj na víkend i na celou sezónu',`Přes 40 strojů k zapůjčení od ${RENT_MIN} Kč/den. Od 4 dnů sleva 10 %, nad 10 dnů 15 %, stálým zákazníkům bez zálohy. Po dohodě dovezeme na stavbu.`,'Ceník a kalkulačka','#page/pujcovna','s-stavba',''],
 ['servis','Servis −15 %','Servisní středisko Olomouc','Připravte stroje na sezónu','Servisní prohlídky strojového parku včetně elektrorevizí. Na stroje koupené u nás 15 % sleva na pozáruční práce, po dobu opravy náhradní stroj.','Objednat servis','#page/servis','s-servis','']];
/* nadpis akce: logo značky vždy hned za posledním slovem (poslední slovo + logo se nezalomí) */
const promoTitle=t=>{const w=t.split(' '),last=w.pop(),lg=logos(brandsIn(t),'lgs-inline lgs-white');return lg?`${w.join(' ')} <span class="h2-end">${last}${lg}</span>`:t;};
function promoHero(){return `<section class="promo2" aria-roledescription="carousel" aria-label="Akce a novinky"><div class="promo2-stage">${PROMOS.map(([id,tab,eb,t,txt,cta,href,im,attr],i)=>`<article class="promo2-s ${i?'':'on'} ${id==='magazin'?'half':''}" data-promo="${i}" aria-roledescription="slide" aria-label="${i+1} z ${PROMOS.length}: ${tab}" ${i?'aria-hidden="true"':''}><img src="./assets/m/${im}.webp?v=${AV}" alt="" ${i?'loading="lazy"':'fetchpriority="high"'}><div class="w2 promo2-c"><p class="eyebrow2">${eb}</p><h2>${promoTitle(t)}</h2><p>${txt}</p><a class="btn primary" href="${href}"${attr}>${cta} ${icon('arrow')}</a></div></article>`).join('')}
 <button class="promo2-arr prev" type="button" data-pnav="-1" aria-label="Předchozí akce">${icon('chev')}</button><button class="promo2-arr next" type="button" data-pnav="1" aria-label="Další akce">${icon('chev')}</button></div>
 <div class="promo2-tabs" role="tablist"><div class="w2 promo2-tabs-in" style="--pn:${PROMOS.length}">${PROMOS.map(([id,tab],i)=>`<button type="button" role="tab" class="${i?'':'on'}" aria-selected="${!i}" data-ptab="${i}"><span>${tab}</span><i></i></button>`).join('')}<small>Ukázkové akce</small></div></div></section>`;}
function home(){const tiles=[['vibracni-pechy','Hutnící technika','mm-pechy','Pěchy, desky, válce'],['kotouce-stolove','Diamantové kotouče','mm-kotouce','NORTON Clipper, Husqvarna'],['elektrocentraly-honda','Elektrocentrály','e-eu22it','HONDA, MEDVED'],['','Stolové pily a řezače','mm-stolove-pily','na dlažbu i obklady'],['','Kompresory a generátory','mm-kompresory','Atlas Copco'],['','Zpracování betonu','mm-vibratory','vibrátory, lišty'],['','Topení a sušení','mm-topidla','MASTER'],['','Bourání a zemní práce','mm-hydr-naradi','hydraulika, protlaky']];
 const top=['lt6005-11','eu22it','lt5005','sp3h-avr','eu10i','lt8005','ec3000-avr','ec6000','lx90','lt6005-9','ec4000','sp3h'].map(getProduct).filter(Boolean);
 return `${HERO==='b'?promoHero():''}<section class="hero2" ${HERO==='b'?'hidden':''}><picture><img src="./assets/m/s-stavba.webp" srcset="./assets/m/s-stavba-s.webp 900w, ./assets/m/s-stavba.webp 2000w" sizes="100vw" alt="Pracovník hutní štěrk ve výkopu vibračním pěchem" fetchpriority="high"></picture><div class="w2 hero2-in">
  <div class="hero2-txt"><p class="eyebrow2">Prodej · Servis · Půjčovna</p><h1>Stroje, které na&nbsp;stavbě obstojí.</h1><p>Autorizovaný partner Husqvarna, NORTON Clipper, HONDA a Atlas Copco. Poradíme, dodáme do druhého dne a postaráme se o servis – v Olomouci i v Brně.</p>
  <div class="search-wrap hero2-search">${icon('search')}<input type="search" placeholder="Co hledáte? Pěch, kotouč, elektrocentrála…" aria-label="Hledat v sortimentu" data-search="#sr3"><div class="sr-box" id="sr3" hidden></div></div>
  <p class="hero2-chips">Často hledané: <a href="#c/vibracni-pechy">Vibrační pěchy</a><a href="#c/kotouce-stolove">Kotouče na dlažbu</a><a href="#c/elektrocentraly-honda">Elektrocentrály Honda</a></p></div>
  <div class="hero2-partners"><p>Autorizovaný prodej a servis</p><ul>${['husqvarna','norton','honda','atlas'].map(id=>{const b=D.brands.find(x=>x.id===id);return `<li>${brandImg(b.strip,b.name)}</li>`}).join('')}</ul></div></div></section>
 <section class="w2 sec2"><div class="head2"><h2>Sortiment</h2><a href="#" data-open-mega>Celý sortiment ${icon('arrow')}</a></div>
  <div class="tiles2">${tiles.map(([s,t,im,sub],i)=>`<a class="tile2 ${i<3?'big':''}" ${catHref(s,t)}>${img(im,'')}${logos(brandsOfImg(im),'lgs-tr')}<span><b>${t}</b><small>${sub}</small></span>${s?'':'<em>brzy</em>'}</a>`).join('')}</div></section>
 <section class="cfgband2"><div class="w2 cfgband2-in"><div class="cfgband2-img">${img('s-rezani','Řezání betonové dlažby diamantovým kotoučem')}</div><div class="cfgband2-txt"><p class="eyebrow2">Konfigurátor kotoučů</p><h2>Správný kotouč za&nbsp;30 sekund</h2>
  <ol>${['Vyberete stroj','Řeknete, co řežete','Zvolíte průměr'].map((t,i)=>`<li><span>${i+1}</span>${t}</li>`).join('')}</ol><p>Ukážeme vám jen kotouče, které na váš stroj a materiál opravdu pasují – i s cenou a dostupností.</p><button class="btn primary" type="button" data-cfg-open>${icon('sliders')} Spustit konfigurátor</button></div></div></section>
 <section class="w2 sec2"><div class="head2"><h2>Oblíbené stroje</h2><a href="#c/vibracni-pechy">Všechny stroje ${icon('arrow')}</a></div><div class="grid2" data-onerow>${top.map(pcard).join('')}</div></section>
 <section class="w2 sec2"><div class="svc2">${[['Servis','Autorizovaný záruční i pozáruční servis Husqvarna, Atlas Copco a motorů HONDA. 15 % sleva na pozáruční práce.','s-servis','servis'],['Půjčovna','Stavební mechanizace, mobilní kompresory a generátory k pronájmu.','s-stavba','pujcovna'],['Použité stroje','Předváděcí a použité stroje s prověřeným technickým stavem.','f-prodejna-1','pouzite']].map(([t,s,im,k])=>`<a class="svc2-c" href="#page/${k}">${img(im+'-s',t)}<span><b>${t}</b><small>${s}</small><em>${icon('arrow')}</em></span></a>`).join('')}</div></section>
 <section class="brands2"><div class="w2 brands2-in" aria-label="Zastupované značky">${D.brands.map(b=>`<span>${brandImg(b.strip,b.name)}</span>`).join('')}</div></section>
 ${reviews()}
 <section class="w2 sec2 stores2">${F.stores.map(s=>`<div class="store2"><p class="eyebrow2">Prodejna a servis</p><h3>${s.city}</h3><p>${s.street}, ${s.zip}</p><p class="store2-a"><a class="btn blue sm" href="tel:${s.phone.replace(/\s/g,'')}">${icon('phone')} ${s.phone}</a><a class="btn ghost sm" href="https://www.google.com/maps/search/${encodeURIComponent('MANEK '+s.street+' '+s.zip)}" target="_blank" rel="noopener">${icon('pin')} Navigovat</a></p></div>`).join('')}<div class="store2-img">${img('f-prodejna-2','Prodejna stavebních strojů')}</div></section>`;}
function reviews(){const R=F.reviews;return `<section class="rev2"><div class="w2 rev2-in"><div class="rev2-score"><p class="eyebrow2">Hodnocení zákazníků</p><div class="rev2-n"><span>${brandImg('heureka','Heureka')}<b>${R.heureka.pct} %</b><small>${R.heureka.count} hodnocení · Ověřeno zákazníky</small></span><span>${brandImg('google','Google')}<b>${R.google.pct} %</b><small>${R.google.count} hodnocení na Google</small></span></div></div>
 <ul class="rev2-list">${R.latest.map(([n,d,s])=>`<li>${stars(5)}<b>${n}</b><small>${d} · ${s}</small></li>`).join('')}</ul></div></section>`;}

/* ---------- kategorie ---------- */
function catHead(c){return `<section class="ch2"><div class="ch2-txt">${crumbs(c.crumbs)}${logos([c.brand],'lgs-head')}<h1>${c.name}</h1><p class="ch2-lead">${c.lead}</p><p>${c.intro}</p><ul class="ch2-ben">${c.benefits.slice(0,4).map(([b,t])=>`<li>${icon('check')}<span><b>${b}</b>${t}</span></li>`).join('')}</ul></div><div class="ch2-img">${img(c.hero,c.name)}</div></section>`;}
function category(slug){const c=D.categories[slug];
 if(c.template==='blades')return `<div class="w2">${catHead(c)}
  <section class="cfgcta2"><div>${icon('sliders')}<span><b>Nevíte, který kotouč vybrat?</b><small>Konfigurátor podle stroje, materiálu a průměru.</small></span></div><button class="btn primary" type="button" data-cfg-open>Spustit konfigurátor ${icon('arrow')}</button></section>
  <div class="matbar2" role="group" aria-label="Filtr podle materiálu"><button type="button" data-mat="" class="${fx.mat?'':'on'}">Vše</button>${D.configurator.materials.map(([id,t])=>`<button type="button" data-mat="${id}" class="${fx.mat===id?'on':''}">${t}</button>`).join('')}<label class="sw2"><input type="checkbox" data-silent ${fx.silent?'checked':''}><span></span>Tichý řez</label></div>
  <div class="blades2" data-blades>${bladesList()}</div>${faq(c)}</div>`;
 const groups=[...new Set(inCat(slug).map(p=>p.group))];const maxP=Math.max(...inCat(slug).map(p=>p.price));
 return `<div class="w2">${catHead(c)}<div class="cat2"><aside class="filt2" id="filt2"><div class="filt2-h"><b>Filtry</b><button type="button" class="btn link" data-reset>Zrušit</button></div>
  <fieldset><legend>Skupina</legend>${groups.map(g=>`<label class="cb2"><input type="checkbox" data-grp value="${esc(g)}" ${fx.groups.includes(g)?'checked':''}><span>${g}</span><em>${inCat(slug).filter(p=>p.group===g).length}</em></label>`).join('')}</fieldset>
  <fieldset><legend>Dostupnost</legend><label class="cb2"><input type="checkbox" data-stock ${fx.stock?'checked':''}><span>Jen skladem</span></label></fieldset>
  <fieldset><legend>Cena do</legend><input type="range" min="0" max="${maxP}" step="1000" value="${fx.max||maxP}" data-max aria-label="Maximální cena"><output data-max-out>${kc(fx.max||maxP)}</output></fieldset>
  <div class="filt2-help">${icon('phone')}<span><b>Poradí technik</b><a href="tel:776195303">776 195 303</a></span></div></aside>
  <section class="res2"><div class="res2-bar"><button class="btn ghost sm filt2-open" type="button" data-filt-open>${icon('sliders')} Filtry</button><span data-count></span><label>Řadit <select data-sort><option value="rec">Doporučené</option><option value="asc">Od nejlevnějšího</option><option value="desc">Od nejdražšího</option></select></label>
  <div class="vt2" role="group" aria-label="Zobrazení"><button type="button" data-view="rows" class="${fx.view==='rows'?'on':''}" aria-label="Řádky">≡</button><button type="button" data-view="grid" class="${fx.view==='grid'?'on':''}" aria-label="Mřížka">▦</button></div></div>
  <div data-list></div></section></div>
  <section class="svcband2">${icon('wrench')}<p><b>Autorizovaný servis.</b> ${c.service}</p></section>${faq(c)}</div>`;}
function listHtml(slug){const c=D.categories[slug];let ps=inCat(slug).filter(p=>(!fx.groups.length||fx.groups.includes(p.group))&&(!fx.stock||p.stock==='skladem')&&(!fx.max||p.price<=fx.max));
 if(fx.sort==='asc')ps.sort((a,b)=>a.price-b.price);if(fx.sort==='desc')ps.sort((a,b)=>b.price-a.price);
 const cnt=$('[data-count]');if(cnt)cnt.textContent=`${ps.length} ${ps.length===1?'produkt':ps.length<5?'produkty':'produktů'}`;
 if(!ps.length)return `<div class="empty2"><b>Žádný stroj neodpovídá filtrům.</b><button class="btn ghost sm" type="button" data-reset>Zrušit filtry</button></div>`;
 if(fx.view==='grid')return `<div class="grid2">${ps.map(pcard).join('')}</div>`;
 const row=p=>`<article class="r2"><a class="r2-img" href="#p/${p.id}">${p.noimg?`<span class="noimg">${icon('wrench')}</span>`:img(p.img,p.name)}</a><div class="r2-name"><small>${p.type}</small><a href="#p/${p.id}"><b>${p.name}</b></a>${p.note?`<em>${p.note}</em>`:''}</div>
  <dl class="r2-spec">${p.row.map(([l,v,u])=>`<div><dt>${l}</dt><dd>${v}${u&&u!=='-'?' <span>'+u+'</span>':''}</dd></div>`).join('')}</dl>
  <div class="r2-buy"><span class="stock ${stockCls(p.stock)}">${p.stock}</span><strong>${kc(p.price)}</strong><small>bez DPH · ${kc(vat(p.price))} s DPH</small><span class="r2-act"><a class="btn ghost sm" href="#p/${p.id}">Detail</a><button class="btn primary sm" type="button" data-add="p:${p.id}">${icon('cart')} Koupit</button></span></div></article>`;
 if(fx.sort!=='rec')return `<div class="rows2">${ps.map(row).join('')}</div>`;
 return [...new Set(ps.map(p=>p.group))].map(g=>{const gt=(c.groupText||{})[g]||ps.find(p=>p.group===g).groupText;return `<section class="g2"><h2>${g}</h2>${gt?`<p>${gt}</p>`:''}<div class="rows2">${ps.filter(p=>p.group===g).map(row).join('')}</div></section>`}).join('');}
function bladesList(){const bl=D.blades.filter(b=>(!fx.mat||b.mat.includes(fx.mat))&&(!fx.silent||b.silent));
 if(!bl.length)return `<div class="empty2"><b>Pro tuto kombinaci nemáme kotouč.</b></div>`;
 return bl.map(b=>{const r0=b.rows.find(r=>stockCls(r[3])==='ok')||b.rows[0];return `<article class="bl2" data-blade="${b.id}"><a class="bl2-img" href="#k/${b.id}">${logos(['norton'],'lgs-tr lgs-sm')}${img(b.img,b.name)}</a><div class="bl2-main"><a href="#k/${b.id}"><h3>${b.name}</h3></a>${b.silent?'<span class="tag2">Tichý řez</span>':''}<p>${b.use}</p>
  <ul class="bl2-mat">${b.mat.map(m=>`<li>${(D.configurator.materials.find(x=>x[0]===m)||[])[1]}</li>`).join('')}</ul></div>
  <div class="bl2-buy"><p class="bl2-l">Průměr kotouče</p><div class="dia2" role="group" aria-label="Průměr">${b.rows.map(r=>`<button type="button" data-dia="${r[0]}" class="${r===r0?'on':''}">${r[0]}</button>`).join('')}</div>
  <div class="bl2-info" data-binfo>${bladeInfo(b,r0)}</div></div></article>`;}).join('');}
const bladeInfo=(b,r)=>`<p class="bl2-spec">vrtání <b>${r[1]} mm</b> · segment <b>${r[2]} mm</b></p><p class="bl2-p"><span class="stock ${stockCls(r[3])}">${r[3]}</span><strong>${kc(r[4])}</strong><small>${kc(vat(r[4]))} s DPH · sleva 10 % v ceně</small></p><button class="btn primary block" type="button" data-add="k:${b.id}:${r[0]}">${icon('cart')} Do košíku</button>`;
function faq(c){return c.faq?`<section class="faq2"><h2>Časté otázky</h2>${c.faq.map(([q,a])=>`<details><summary>${q}<i>${icon('plus')}</i></summary><p>${a}</p></details>`).join('')}</section>`:'';}

/* ---------- detail ---------- */
function product(p){const c=D.categories[p.cat];const gal=p.gallery||[p.img];const params=p.params||p.row;const brand=D.brands.find(b=>b.id===c.brand);
 const same=inCat(p.cat).filter(x=>x.group===p.group);const acc=inCat(p.cat).filter(x=>/Příslušenství/.test(x.type)&&x.id!==p.id);
 const feats=p.features||c.benefits.map(([b,t])=>`${b} – ${t}`);
 return `<div class="w2">${crumbs([...c.crumbs,p.name])}
 <section class="pd2"><div class="pd2-gal"><div class="pd2-main" data-zoom>${p.noimg?`<span class="noimg">${icon('wrench')}</span>`:img(gal[0],p.name)}</div>${gal.length>1?`<div class="pd2-th">${gal.map((g,i)=>`<button type="button" class="${i?'':'on'}" data-thumb="${g}" aria-label="Fotka ${i+1}">${img(g,'')}</button>`).join('')}</div>`:''}</div>
 <div class="pd2-buy"><div class="pd2-brand">${logos(brandsOfP(p))}<span>${p.type}</span></div><h1>${p.name}</h1>${p.note?`<p class="pd2-gift">🎁 ${p.note}</p>`:''}
  <p class="pd2-rate">${stars(5)} <a href="#rev">Obchod hodnocen ${F.reviews.heureka.pct} % na Heurece</a></p>
  <p class="pd2-lead">${p.lead||c.intro}</p>
  ${specChips(p,4)}
  <div class="pd2-price"><div><strong>${kc(p.price)}</strong><span>bez DPH</span></div><small>${kc(vat(p.price))} s DPH</small><p><span class="stock ${stockCls(p.stock)}">${p.stock}</span><span class="pd2-del">${icon('truck')} Doprava a předprodejní servis v ceně</span></p>
  <div class="pd2-act"><span class="qty"><button type="button" data-step="#q2" data-d="-1" aria-label="Méně">${icon('minus')}</button><input id="q2" value="1" inputmode="numeric" aria-label="Počet kusů"><button type="button" data-step="#q2" data-d="1" aria-label="Více">${icon('plus')}</button></span><button class="btn primary" type="button" data-add="p:${p.id}" data-qty-from="#q2">${icon('cart')} Do košíku</button></div>
  <button class="btn ghost block" type="button" data-callme>${icon('phone')} Zavolejte mi – poradí technik</button></div>
  <ul class="pd2-trust">${[['shield','Autorizovaný prodej a záruční servis'],['wrench','15 % sleva na pozáruční servis'],['truck','Doprava zdarma po ČR i SK'],['check','Splátky s odkladem ESSOX']].map(([i,t])=>`<li>${icon(i)}${t}</li>`).join('')}</ul></div></section>
 <nav class="pdnav2" aria-label="Sekce produktu">${[['par','Parametry'],['vyh','Přednosti'],p.desc?['pop','Popis']:null,same.length>1?['srv','Srovnání modelů']:null,acc.length?['pri','Příslušenství']:null,['rev','Recenze']].filter(Boolean).map(([k,t])=>`<a href="#${k}" data-jump="${k}">${t}</a>`).join('')}</nav>
 <section class="pdsec2 two" id="par"><div><h2>Technické parametry</h2><table class="par2">${params.map(([l,v,u])=>`<tr><th>${l}</th><td>${v}${u&&u!=='-'?' '+u:''}</td></tr>`).join('')}</table>${p.inbox?`<p class="note2"><b>Součást dodávky:</b> ${p.inbox}</p>`:''}</div>
  <div id="vyh"><h2>Proč právě tenhle stroj</h2><ul class="feat2">${feats.map(t=>`<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul></div></section>
 ${p.desc?`<section class="pdsec2" id="pop"><h2>Popis</h2><div class="desc2">${p.desc.map(t=>`<p>${t}</p>`).join('')}</div></section>`:''}
 ${same.length>1?`<section class="pdsec2" id="srv"><h2>Srovnání modelů</h2><div class="cmp2"><table><thead><tr><th></th>${same.map(x=>`<th class="${x.id===p.id?'cur':''}"><a href="#p/${x.id}">${img(x.img,x.name)}<b>${x.name}</b></a></th>`).join('')}</tr></thead><tbody>
  ${same[0].row.map((r,i)=>`<tr><th>${r[0]}</th>${same.map(x=>`<td class="${x.id===p.id?'cur':''}">${(x.row[i]||[])[1]||'—'} ${(x.row[i]||[])[2]||''}</td>`).join('')}</tr>`).join('')}
  <tr><th>Dostupnost</th>${same.map(x=>`<td class="${x.id===p.id?'cur':''}"><span class="stock ${stockCls(x.stock)}">${x.stock}</span></td>`).join('')}</tr>
  <tr class="cmp2-p"><th>Cena bez DPH</th>${same.map(x=>`<td class="${x.id===p.id?'cur':''}"><b>${kc(x.price)}</b>${x.id===p.id?'<small>prohlížíte</small>':`<button class="btn ghost sm" type="button" data-add="p:${x.id}">Do košíku</button>`}</td>`).join('')}</tr></tbody></table></div></section>`:''}
 ${acc.length?`<section class="pdsec2" id="pri"><h2>Příslušenství a náhradní díly</h2><div class="grid2 three">${acc.map(pcard).join('')}</div></section>`:''}
 <section class="pdsec2" id="rev">${reviewsInline()}</section></div>`;}
function reviewsInline(){const R=F.reviews;return `<h2>Co o nás říkají zákazníci</h2><div class="rvi2"><div class="rvi2-s"><span>${brandImg('heureka','Heureka')}<b>${R.heureka.pct} %</b><small>${R.heureka.count} hodnocení</small></span><span>${brandImg('google','Google')}<b>${R.google.pct} %</b><small>${R.google.count} hodnocení</small></span></div>
 <div class="rvi2-q">${[['Rychlé a ochotné jednání, stroj dorazil do tří dnů a funguje bez problémů.','Ověřený zákazník · Heureka'],['Profesionální přístup a skvělý servis. Poradili nám s výběrem pěchu do výkopu.','Zákazník · Google'],['Kotouče skladem, doprava zdarma a vše přesně podle domluvy.','Zákazník · Google']].map(([t,a])=>`<blockquote>${stars(5)}<p>${t}</p><cite>${a}</cite></blockquote>`).join('')}</div></div><p class="note2">Texty recenzí jsou v ukázce ilustrační. Hodnocení 100 % (Heureka) a 92 % (Google) je převzaté z manek.cz.</p>`;}
function blade(b){const c=D.categories['kotouce-stolove'];const r0=b.rows.find(r=>stockCls(r[3])==='ok')||b.rows[0];
 return `<div class="w2">${crumbs([...c.crumbs,b.name])}<section class="pd2"><div class="pd2-gal"><div class="pd2-main">${img(b.img,b.name)}</div></div>
 <div class="pd2-buy" data-blade="${b.id}"><div class="pd2-brand">${logos(['norton'])}<span>Diamantový kotouč pro stolové pily</span></div><h1>${b.name}</h1>${b.silent?'<span class="tag2">Tichý řez</span>':''}<p class="pd2-lead">${b.desc}</p>
 <p><b>Použití:</b> ${b.use}</p><ul class="feat2">${b.bullets.map(t=>`<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul>
 <div class="pd2-price"><p class="bl2-l">Průměr kotouče</p><div class="dia2">${b.rows.map(r=>`<button type="button" data-dia="${r[0]}" class="${r===r0?'on':''}">${r[0]} mm</button>`).join('')}</div><div data-binfo>${bladeInfo(b,r0)}</div></div></div></section>
 <section class="pdsec2"><h2>Všechny průměry</h2><div class="cmp2"><table><thead><tr><th>Průměr</th><th>Vrtání</th><th>Segment</th><th>Dostupnost</th><th>Bez DPH</th><th>S DPH</th><th></th></tr></thead><tbody>${b.rows.map(r=>`<tr><th>${r[0]} mm</th><td>${r[1]} mm</td><td>${r[2]} mm</td><td><span class="stock ${stockCls(r[3])}">${r[3]}</span></td><td><b>${kc(r[4])}</b></td><td>${kc(vat(r[4]))}</td><td><button class="btn primary sm" type="button" data-add="k:${b.id}:${r[0]}">${icon('cart')}</button></td></tr>`).join('')}</tbody></table></div></section>
 <section class="cfgcta2"><div>${icon('sliders')}<span><b>Hledáte jiný kotouč?</b><small>Konfigurátor vybere podle stroje, materiálu a průměru.</small></span></div><button class="btn primary" type="button" data-cfg-open>Spustit konfigurátor ${icon('arrow')}</button></section></div>`;}

/* ---------- košík a objednávka ---------- */
const steps=n=>`<ol class="steps2">${['Košík','Doprava, platba a údaje'].map((t,i)=>`<li class="${i+1<n?'done':i+1===n?'cur':''}"><span>${i+1<n?icon('check'):i+1}</span>${t}</li>`).join('')}<li class="${n>2?'cur':''}"><span>${icon('check')}</span>Hotovo</li></ol>`;
function sum(btn){const L=cartLines(),t=cartTotal();return `<aside class="sum2"><h2>Souhrn</h2>${L.map(l=>`<div class="sum2-l">${img(l.info.img,'')}<span>${esc(l.info.name)}<small>${l.qty} ks</small></span><b>${kc(l.info.price*l.qty)}</b></div>`).join('')}
 <div class="sum2-r"><span>Mezisoučet</span><span>${kc(t)}</span></div><div class="sum2-r"><span>Doprava</span><span class="ok">zdarma</span></div><div class="sum2-r"><span>DPH 21 %</span><span>${kc(vat(t)-t)}</span></div><div class="sum2-t"><span>Celkem s DPH</span><b>${kc(vat(t))}</b></div>${btn}<p class="sum2-trust">${icon('shield')} Bezpečný nákup · ověřeno ${F.reviews.heureka.count} zákazníky</p></aside>`;}
function cartPage(){const L=cartLines();if(!L.length)return `<div class="w2 co2-w">${steps(1)}<div class="empty2 big"><h1>Košík je prázdný</h1><p>Prohlédněte si stroje nebo nechte kotouč vybrat konfigurátorem.</p><a class="btn primary" href="#c/vibracni-pechy">Vibrační pěchy</a><button class="btn ghost" type="button" data-cfg-open>Konfigurátor kotoučů</button></div></div>`;
 const acc=['patka','manzeta'].map(getProduct).filter(p=>!cart.find(l=>l.key==='p:'+p.id));
 return `<div class="w2 co2-w">${steps(1)}<div class="co2"><section><h1>Košík <small>${cartCount()} ks</small></h1><div class="cart2">${L.map(l=>`<div class="cl2">${img(l.info.img,'')}<div><a href="${l.info.href}">${esc(l.info.name)}</a><small>${esc(l.info.sub)}</small><span class="stock ${stockCls(l.info.stock)}">${l.info.stock}</span></div><span class="qty"><button type="button" data-qty="${l.key}" data-d="-1" aria-label="Méně">${icon('minus')}</button><b>${l.qty}</b><button type="button" data-qty="${l.key}" data-d="1" aria-label="Více">${icon('plus')}</button></span><b class="cl2-p">${kc(l.info.price*l.qty)}<small>bez DPH</small></b><button class="dl-x" type="button" data-remove="${l.key}" aria-label="Odebrat">${icon('close')}</button></div>`).join('')}</div>
 ${acc.length&&cart.some(l=>/lt|lx/.test(l.key))?`<div class="upsell2"><h2>K pěchu se hodí</h2><div class="grid2 two">${acc.map(pcard).join('')}</div></div>`:''}</section>${sum(`<a class="btn primary block" href="#objednavka">Pokračovat k objednávce ${icon('arrow')}</a>`)}</div></div>`;}
function checkout(){const ship=order.ship,pay=order.pay;return `<div class="w2 co2-w">${steps(2)}<form class="co2" data-order novalidate><section class="co2-form">
 <h1>Doprava, platba a údaje</h1><p class="muted">Jedna stránka, jedno tlačítko. Údaje si pamatujeme, kdybyste odešli.</p>
 <fieldset class="box2"><legend><span>1</span>Jak k vám zboží dostaneme?</legend><div class="opts2">${SHIP.map(([id,t,s,pr])=>`<label class="opt"><input type="radio" name="ship" value="${id}" ${ship===id?'checked':''}><span><b>${t}</b><small>${s}</small></span><em>${pr}</em></label>`).join('')}</div></fieldset>
 <fieldset class="box2"><legend><span>2</span>Jak zaplatíte?</legend><div class="opts2">${PAY.map(([id,t,s,only])=>{const off=only&&!only.includes(ship);return `<label class="opt ${off?'off':''}"><input type="radio" name="pay" value="${id}" ${pay===id&&!off?'checked':''} ${off?'disabled':''}><span><b>${t}</b><small>${off?'jen při osobním odběru':s}</small></span><em>zdarma</em></label>`}).join('')}</div></fieldset>
 <fieldset class="box2"><legend><span>3</span>Kontaktní údaje</legend><div class="g2c"><label class="field">Jméno a příjmení<input name="name" required autocomplete="name" value="${ov('name')}"></label><label class="field">Telefon<input name="phone" type="tel" required autocomplete="tel" value="${ov('phone')}"></label><label class="field wide">E-mail<input name="email" type="email" required autocomplete="email" value="${ov('email')}"></label>
 ${ship==='ppl'?`<label class="field wide">Ulice a číslo<input name="street" required autocomplete="street-address" value="${ov('street')}"></label><label class="field">Město<input name="city" required value="${ov('city')}"></label><label class="field">PSČ<input name="zip" required inputmode="numeric" value="${ov('zip')}"></label>`:''}</div>
 <label class="checkline"><input type="checkbox" name="company" ${order.company?'checked':''}> Nakupuji na firmu (doplním IČO a DIČ)</label>${order.company?`<div class="g2c"><label class="field wide">Firma<input name="firm" value="${ov('firm')}"></label><label class="field">IČO<input name="ico" value="${ov('ico')}"></label><label class="field">DIČ<input name="dic" value="${ov('dic')}"></label></div>`:''}
 <label class="field">Poznámka k objednávce<textarea name="note" rows="2">${ov('note')}</textarea></label></fieldset></section>
 ${sum(`<label class="checkline"><input type="checkbox" required> Souhlasím s obchodními podmínkami</label><button class="btn primary block" type="submit">Odeslat objednávku ${icon('arrow')}</button><a class="btn link" href="#kosik">← Upravit košík</a>`)}</form></div>`;}
function done(o){return `<div class="w2 co2-w">${steps(3)}<div class="empty2 big"><span class="done2">${icon('check')}</span><h1>Hotovo, děkujeme!</h1>${o?`<p>Objednávka č. <b>${o.n}</b> za <b>${kc(vat(o.total))}</b> s DPH. Potvrzení přijde na ${esc(o.email||'váš e-mail')}.</p>`:''}<p class="muted">Ukázka – objednávka se nikam neodeslala.</p><a class="btn primary" href="#home">Zpět do obchodu</a></div></div>`;}

/* ---------- obsahové stránky ---------- */
const PAGES={servis:['Servis','Autorizovaný záruční i pozáruční servis Husqvarna, Atlas Copco, NORTON Clipper a motorů HONDA. Na stroje koupené u nás 15 % sleva na pozáruční práce.','s-servis'],pujcovna:['Půjčovna','Stavební mechanizace, mobilní kompresory a generátory k pronájmu – Olomouc a Brno.','s-stavba'],pouzite:['Použité stroje','Předváděcí a použité stroje s prověřeným technickým stavem.','f-prodejna-1'],sluzby:['Služby','Diamantové řezání a vrtání, servis, půjčovna a poradenství při výběru strojů.','s-rezani'],clanky:['Odborné články','Jak vybrat vibrační desku, pěch nebo válec? Jak vybrat diamantový kotouč? Rady od techniků MANEK.','s-rezani'],kontakt:['Prodejny a kontakt','Dvě prodejny se servisem – v Olomouci a v Brně. Poradíme osobně, telefonicky i e-mailem.','f-prodejna-1']};
function page(id){const p=PAGES[id]||[id.replace(/-/g,' '),'Obsahová stránka – v ukázce bez textu.','f-prodejna-1'];
 return `<section class="phero2"><picture><img src="./assets/m/${p[2]}.webp" alt="${p[0]}" fetchpriority="high"></picture><div class="w2"><p class="eyebrow2">MANEK stavební stroje</p><h1>${p[0]}</h1><p>${p[1]}</p></div></section>
 <div class="w2 sec2"><div class="stores2">${F.stores.map(s=>`<div class="store2"><p class="eyebrow2">Prodejna a servis</p><h3>${s.city}</h3><p>${s.street}, ${s.zip}</p><p class="store2-a"><a class="btn blue sm" href="tel:${s.phone.replace(/\s/g,'')}">${icon('phone')} ${s.phone}</a><a class="btn ghost sm" href="mailto:${F.email}">${icon('mail')} ${F.email}</a></p></div>`).join('')}
 <form class="store2 form2" data-form="demo"><h3>Napište nám</h3><label class="field">Jméno<input required></label><label class="field">Telefon nebo e-mail<input required></label><label class="field">Zpráva<textarea rows="3"></textarea></label><button class="btn primary">Odeslat</button></form></div></div>`;}
const notFound=()=>`<div class="w2"><div class="empty2 big"><h1>Tato stránka v ukázce není</h1><a class="btn primary" href="#home">Na úvod</a></div></div>`;

/* ---------- chování ---------- */
function after(R){$('#main').onclick=null;clearTimeout(promoT);heroSwitch(R);if(R.r==='home'&&HERO==='b')promoInit();
 if(R.r==='c'&&D.categories[R.id]?.template==='machines'){const slug=R.id;const L=$('[data-list]');const draw=()=>{L.innerHTML=listHtml(slug);};draw();
  $$('[data-grp]').forEach(i=>i.onchange=()=>{fx.groups=$$('[data-grp]:checked').map(x=>x.value);draw();});
  $('[data-stock]').onchange=e=>{fx.stock=e.target.checked;draw();};
  const mx=$('[data-max]');mx.oninput=()=>{fx.max=Number(mx.value);$('[data-max-out]').textContent=kc(fx.max);draw();};
  const so=$('[data-sort]');so.value=fx.sort;so.onchange=()=>{fx.sort=so.value;draw();};
  $$('[data-view]').forEach(b=>b.onclick=()=>{fx.view=b.dataset.view;$$('[data-view]').forEach(x=>x.classList.toggle('on',x===b));draw();});
  $('#main').onclick=e=>{if(e.target.closest('[data-reset]')){Object.assign(fx,{groups:[],stock:false,max:0});render(false);}if(e.target.closest('[data-filt-open]'))$('#filt2').classList.toggle('open');};}
 if(R.r==='c'&&D.categories[R.id]?.template==='blades'){const box=$('[data-blades]');const redraw=()=>box.innerHTML=bladesList();
  $$('[data-mat]').forEach(b=>b.onclick=()=>{fx.mat=b.dataset.mat;$$('[data-mat]').forEach(x=>x.classList.toggle('on',x===b));redraw();});
  $('[data-silent]').onchange=e=>{fx.silent=e.target.checked;redraw();};}
 const main=$('.pd2-main img');if(main){$$('[data-thumb]').forEach(t=>t.onclick=()=>{main.src=`./assets/m/${t.dataset.thumb}.webp?v=${AV}`;$$('[data-thumb]').forEach(x=>x.classList.toggle('on',x===t));});}
 $$('[data-jump]').forEach(a=>a.onclick=e=>{e.preventDefault();const el=$('#'+a.dataset.jump);if(el)window.scrollTo({top:el.getBoundingClientRect().top+scrollY-130,behavior:'smooth'});});
 $$('[data-callme]').forEach(b=>b.onclick=()=>toast('V ostré verzi se otevře formulář „Zavolejte mi" – technik se ozve do hodiny.'));
 $$('[data-open-mega]').forEach(a=>a.onclick=e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>$('[data-mega-btn]').click(),250);});
 $$('.nav2-in a[data-nav]').forEach(a=>a.classList.toggle('on',R.r==='page'&&a.dataset.nav===R.id));closeMega();}
// výběr průměru u kotouče (jeden posluchač pro celou stránku)
document.addEventListener('click',e=>{const d=e.target.closest('[data-dia]');if(!d||document.body.dataset.v!=='2')return;const wrap=d.closest('[data-blade]');const b=getBlade(wrap.dataset.blade);const r=b.rows.find(x=>String(x[0])===d.dataset.dia);
 $$('[data-dia]',wrap).forEach(x=>x.classList.toggle('on',x===d));$('[data-binfo]',wrap).innerHTML=bladeInfo(b,r);});
let promoT=0,promoI=0;
function promoGo(n,user){const s=$$('.promo2-s');if(!s.length)return;promoI=(n+s.length)%s.length;s.forEach((x,i)=>{x.classList.toggle('on',i===promoI);x.setAttribute('aria-hidden',String(i!==promoI));});
 $$('[data-ptab]').forEach((b,i)=>{b.classList.toggle('on',i===promoI);b.setAttribute('aria-selected',String(i===promoI));b.classList.remove('run');});
 const cur=$$('[data-ptab]')[promoI];if(cur&&!matchMedia('(prefers-reduced-motion: reduce)').matches){void cur.offsetWidth;cur.classList.add('run');}
 clearTimeout(promoT);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)promoT=setTimeout(()=>promoGo(promoI+1),6500);}
function promoInit(){clearTimeout(promoT);const p=$('.promo2');if(!p)return;promoI=0;promoGo(0);
 p.addEventListener('click',e=>{const t=e.target.closest('[data-ptab]');if(t)promoGo(Number(t.dataset.ptab),1);const a=e.target.closest('[data-pnav]');if(a)promoGo(promoI+Number(a.dataset.pnav),1);if(e.target.closest('[data-magazin]')){e.preventDefault();toast('V ostré verzi se otevře krátký formulář: jméno a adresa, kam magazín poslat.');}});
 const pause=()=>{clearTimeout(promoT);$$('[data-ptab].run').forEach(b=>b.classList.add('paused'));},resume=()=>{$$('[data-ptab]').forEach(b=>b.classList.remove('paused'));promoGo(promoI);};
 p.addEventListener('mouseenter',pause);p.addEventListener('mouseleave',resume);p.addEventListener('focusin',pause);p.addEventListener('focusout',e=>{if(!p.contains(e.relatedTarget))resume();});
 p.addEventListener('keydown',e=>{if(e.key==='ArrowRight')promoGo(promoI+1,1);if(e.key==='ArrowLeft')promoGo(promoI-1,1);});
 let x0=null;p.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});p.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)promoGo(promoI+(d<0?1:-1),1);x0=null;});}
function heroSwitch(R){let s=$('#hero-switch');if(!(R.r==='home')){if(s)s.hidden=true;return;}
 if(!s){s=document.createElement('div');s.id='hero-switch';dockAdd(s,true);s.addEventListener('click',e=>{const b=e.target.closest('[data-hero]');if(!b)return;HERO=b.dataset.hero;save('manek-hero',HERO);render(false);});}
 s.hidden=false;s.innerHTML='<span>Úvodní banner</span>'+[['a','A','fotka s hledáním'],['b','B','carousel akcí']].map(([k,t,sub])=>'<button type="button" data-hero="'+k+'" class="'+(HERO===k?'on':'')+'" aria-pressed="'+(HERO===k)+'"><b>'+t+'</b><small>'+sub+'</small></button>').join('');}
function onAdd(){openDrawer();}
return {shell,home,category,product,blade,cart:cartPage,checkout,done,page,notFound,after,onAdd};
})();
