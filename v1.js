/* =====================================================================
   VERZE 1 – opatrný návrh podle kick-offu (11. 9.):
   hlavička a levé menu zůstávají, výpis zůstává řádkový se všemi údaji,
   moderní detail, konfigurátor jako pop-up, košík ve 2 krocích, chatbot.
   ===================================================================== */
VIEWS['1']=(()=>{
const F=D.firm;
const demoLink=(t,cls='')=>`<a href="#" class="${cls}" data-demo="${esc(t)}">${esc(t)}</a>`;
const catLink=(slug,t,cls='')=>slug?`<a href="#c/${slug}" class="${cls}" data-cat="${slug}">${esc(t)}</a>`:demoLink(t,cls);
document.addEventListener('click',e=>{const d=e.target.closest('[data-demo]');if(d&&document.body.dataset.v==='1'){e.preventDefault();toast(`„${esc(d.dataset.demo)}" není v ukázce připravené. Klikněte na Vibrační pěchy, Diamantové kotouče pro stolové pily nebo Elektrocentrály Honda.`);}});

function shell(){
 $('#app').innerHTML=`<a class="skip" href="#main">Přejít na obsah</a>
 <header class="h1"><div class="wrap h1-in">
  <a class="h1-logo" href="#home" aria-label="MANEK stavební stroje – úvod">${brandImg('logo','MANEK stavební stroje spol. s r.o.')}</a>
  <p class="h1-exp">Máme ${F.years} let zkušeností</p>
  <div class="search-wrap h1-search"><input type="search" placeholder="Hledat" aria-label="Hledat" data-search="#sr1"><button type="button" aria-label="Hledat">${icon('search')}</button><div class="sr-box" id="sr1" hidden></div></div>
  ${F.stores.map(s=>`<div class="h1-store"><p>${icon('pin')} ${s.street}, ${s.zip}</p><p>${icon('phone')} <a href="tel:${s.phone.replace(/\s/g,'')}">${s.phone}</a> ${icon('mail')} <a href="mailto:${F.email}">${F.email}</a></p></div>`).join('')}
  <button class="h1-cart" type="button" data-open-cart>${icon('cart')} košík <span class="badge" data-cart-count hidden></span></button>
 </div></header>
 <nav class="n1" aria-label="Hlavní menu"><div class="wrap n1-in">${D.nav.map(([k,t])=>`<div class="n1-item ${k==='prodej'?'has-mega':''}"><a href="${k==='prodej'?'#home':'#page/'+k}" data-nav="${k}">${brandImg('nav-'+k,'')}<span>${t}</span></a>${k==='prodej'?mega():''}</div>`).join('')}
  <a class="n1-stores" href="#page/kontakt">Naše prodejny</a></div></nav>
 <a class="v1-verified" href="#page/kontakt" aria-label="Ověřeno zákazníky – hodnocení 100 %">${brandImg('heureka','')}<span>Ověřeno zákazníky</span></a>
 <div class="wrap w1"><aside class="side" aria-label="Kategorie podle značek">${side()}</aside><main id="main" class="content" tabindex="-1"></main></div>
 ${footer()}`;}

function mega(){return `<div class="mega" role="region" aria-label="Prodej – kategorie"><div class="wrap mega-in">${D.mega.map(([g,items])=>`<section><h3>${g}</h3>${items.map(([slug,t,im,sub])=>`<a class="mega-card" href="${slug?'#c/'+slug:'#'}" ${slug?'':`data-demo="${esc(t)}"`}>${img(im,'')}<span><b>${t}</b>${sub?sub.map(s=>`<small>${s}</small>`).join(''):''}</span></a>`).join('')}</section>`).join('')}</div></div>`;}

function side(){return D.brands.map(b=>`<section class="side-b"><h2>${b.name}${brandImg(b.logo,'')}</h2><ul>${b.items.map(([slug,t,sub])=>`<li>${catLink(slug,t,'s1')}${sub?`<ul>${sub.map(([s2,t2])=>`<li>${catLink(s2,t2,'s2')}</li>`).join('')}</ul>`:''}</li>`).join('')}</ul></section>`).join('');}

function reviewsBand(){const R=F.reviews;return `<section class="rv1"><div class="wrap rv1-in">
 <div class="rv1-box">${brandImg('heureka','Ověřeno zákazníky Heureka')}<div><small>Hodnocení obchodu · Heureka</small><b>${R.heureka.pct} % ${stars(5)}</b><span>Obchod Manek.cz hodnotilo ${R.heureka.count} zákazníků</span></div></div>
 <div class="rv1-box">${brandImg('google','Google')}<div><small>Hodnocení obchodu · Google</small><b>${R.google.pct} % ${stars(5)}</b><span>Obchod Manek.cz hodnotilo ${R.google.count} zákazníků</span></div></div>
 <ul class="rv1-latest">${R.latest.map(([n,d,s])=>`<li><b>${n}</b><small>${d} · ${s}</small>${stars(5)}</li>`).join('')}</ul>
 <p class="rv1-essox"><small>Nákup na splátky s odkladem</small>${brandImg('essox','ESSOX')}</p></div></section>`;}

function footer(){return `<section class="brands1"><div class="wrap brands1-in">${[1,2,3,4,6,7,9].map(n=>brandImg('strip-'+n,'')).join('')}</div></section>
 ${reviewsBand()}
 ${delivBand('deliv1').replace('class="deliv1-in"','class="wrap deliv1-in"')}
 <footer class="f1"><div class="wrap f1-in">
  <div><h3>Kontakt</h3>${F.stores.map(s=>`<p>${s.street}, ${s.zip}<br><a href="tel:${s.phone.replace(/\s/g,'')}">${s.phone}</a> · <a href="mailto:${F.email}">${F.email}</a></p>`).join('')}</div>
  <div class="f1-logo">${brandImg('logo','MANEK')}<h3>Sociální sítě</h3>${socials('soc1')}</div>
  <div><h3>Užitečné odkazy</h3><p><a href="#page/obchodni-podminky">Obchodní podmínky</a><br><a href="#page/ochrana-udaju">Ochrana osobních údajů</a><br><a href="#page/doprava">Doprava a platba</a><br><a href="#page/splatky">Nákup na splátky s odkladem ESSOX</a><br><a href="#page/slovnik">Slovník pojmů</a></p>${payLogos('pay1')}</div>
  <div><h3>Máme ${F.years} let zkušeností</h3><p>Autorizovaný prodej a servis stavebních strojů a mechanizace již ${F.years} let. Zastupujeme značky NORTON Clipper, Husqvarna, Atlas Copco, HONDA, MEDVED, MASTER, TERMA. Půjčovna stavební mechanizace a pronájem mobilních kompresorů a generátorů.</p></div>
 </div><p class="f1-copy">Copyright © 2026 MANEK stavební stroje spol. s r.o. · Návrh IMPnet – ukázka, objednávky se neodesílají</p></footer>`;}

const crumbs=a=>`<nav class="crumbs" aria-label="Drobečková navigace"><a href="#home" aria-label="Úvod">⌂</a>${a.map((t,i)=>`<span>›</span>${i===a.length-1?`<b>${esc(t)}</b>`:`<a href="#home">${esc(t)}</a>`}`).join('')}</nav>`;

/* ---------- úvod ---------- */
function home(){const quick=D.mega.flatMap(([,it])=>it).slice(0,15);
 return `<div class="panel">
 <section class="home1-top"><h1>Prodej, servis a půjčovna <span>stavebních strojů</span></h1>
  <div class="centers">${[['Stavební centrum','wrench'],['Husqvarna Construction','shield'],['Servisní centrum','wrench']].map(([t,ic])=>`<div>${icon(ic)}<b>${t}</b></div>`).join('')}</div></section>
 <section class="box1"><h2 class="bar1">Rychlé menu</h2><div class="quick1">${quick.map(([slug,t,im])=>`<a class="q1" href="${slug?'#c/'+slug:'#'}" ${slug?'':`data-demo="${esc(t)}"`}>${logos(brandsOfImg(im),'lgs-tr lgs-sm')}${img(im,'')}<span>${t}</span></a>`).join('')}</div></section>
 <section class="cfg1-cta"><div><h2>Konfigurátor diamantových kotoučů</h2><p>Nevíte si rady s výběrem kotouče? Tři otázky a doporučíme vám ten správný.</p></div><button class="btn primary" type="button" data-cfg-open>${icon('sliders')} Spustit konfigurátor</button></section>
 <section class="trust1">${[['30 let na trhu','Autorizovaný prodej a servis'],['Ověřeno zákazníky','Heureka 100 %, Google 92 %'],['Doprava zdarma','u strojů a diamantových kotoučů'],['Dvě prodejny','Olomouc a Brno']].map(([t,s])=>`<div>${icon('check')}<b>${t}</b><span>${s}</span></div>`).join('')}</section>
 <section class="about1"><h2>O společnosti MANEK stavební stroje</h2><p>Svým klientům nabízíme autorizovaný prodej, servis a půjčovnu stavebních strojů. V rámci prodeje nabízíme diamantové kotouče a stroje pro diamantové řezání NORTON Clipper, vibrační techniku Husqvarna, elektrocentrály a motorová čerpadla HONDA, české elektrocentrály a záložní zdroje MEDVED, kompresory a generátory Atlas Copco, topidla MASTER a protlačovací rakety TERMA.</p></section></div>`;}

/* ---------- kategorie ---------- */
function intro(c){return `<section class="intro1"><div class="intro1-txt">${logos([c.brand],'lgs-head')}<h1>${c.name}</h1><p class="lead">${c.lead}</p><p class="more" data-more hidden>${c.intro}</p><button class="pill-btn" type="button" data-more-btn>Více informací ${icon('down')}</button>
 <h3>Hlavní přednosti</h3><ul class="ticks">${c.benefits.map(([b,t])=>`<li>${icon('check')}<span><b>${b}</b> – ${t}</span></li>`).join('')}</ul></div>${img(c.hero,c.name,'intro1-img')}</section>
 <div class="tools1">${[['pen','Článek: Jak vybrat?'],['help','Potřebujete poradit? Nejčastější otázky'],['book','Katalog (PDF)'],['play','Video']].map(([i,t])=>`<a href="#" data-demo="${t}">${t}</a>`).join('')}</div>`;}
function rowSpecs(p){const half=Math.ceil(p.row.length/2);const col=a=>`<dl>${a.map(([l,v,u])=>`<div><dt>${l}</dt><dd><b>${v}</b> ${u}</dd></div>`).join('')}</dl>`;return `<div class="specs1">${col(p.row.slice(0,half))}${col(p.row.slice(half))}</div>`;}
function machines(slug,c){const groups=[...new Set(inCat(slug).map(p=>p.group))];
 return `${intro(c)}<p class="jump1">Přejít na: ${groups.map((g,i)=>`<a href="#g${i}" data-jump="g${i}">${g.replace(/ Husqvarna| HONDA.*$/,'')} (${inCat(slug).filter(p=>p.group===g).length}) ${icon('down')}</a>`).join('')}</p>
 ${groups.map((g,i)=>{const ps=inCat(slug).filter(p=>p.group===g);const gt=(c.groupText||{})[g]||ps[0].groupText;return `<section class="grp1" id="g${i}"><h2 class="bar1">${g}</h2>${gt?`<p class="grp1-t">${gt}</p>`:''}
  <div class="rows1"><div class="rows1-h"><span>Typ a model</span><span>Technická data</span><span>Cena bez DPH</span></div>
  ${ps.map(p=>`<a class="row1" href="#p/${p.id}">${p.noimg?`<span class="row1-noimg">${icon('wrench')}</span>`:img(p.img,p.name)}<span class="row1-name">${logos(brandsOfP(p),'lgs-sm')}<small>${p.type}</small><b>${p.name}</b>${p.note?`<em>${p.note}</em>`:''}</span>${rowSpecs(p)}<span class="row1-price"><b>${kcOld(p.price)}</b><span class="stock ${stockCls(p.stock)}">${p.stock}</span></span><span class="row1-go">${icon('chev')}</span></a>`).join('')}</div></section>`;}).join('')}
 ${serviceBox(c)}${faq(c)}`;}
function bladeBlock(b,full=false){return `<article class="blade1" id="${b.id}"><div class="blade1-top">${img(b.img,b.name,'blade1-img')}<div><h3>${full?b.name:`<a href="#k/${b.id}">${b.name}</a>`}${b.silent?'<span class="tag-silent">tichý řez</span>':''}</h3><p><b>Použití:</b> ${b.use}</p><p>${b.desc}</p><ul class="ticks">${b.bullets.map(t=>`<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul></div></div>
 <div class="tbl1"><table><thead><tr><th>Průměr<small>mm</small></th><th>Vrtání<small>mm</small></th><th>Segment<small>mm</small></th><th>Dostupnost</th><th>Cena bez DPH<small class="disc">−10 %</small></th><th>Cena s DPH</th><th>Objednat</th></tr></thead><tbody>
 ${b.rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td><span class="stock ${stockCls(r[3])}">${r[3]}</span></td><td><b>${kcOld(r[4])}</b></td><td>${kcOld(vat(r[4]))}</td><td><button class="btn primary sm" type="button" data-add="k:${b.id}:${r[0]}" aria-label="Přidat ${b.name} ${r[0]} mm do košíku">${icon('cart')}</button></td></tr>`).join('')}</tbody></table></div></article>`;}
function blades(slug,c){return `${intro(c)}
 <section class="cfg1-box"><div><h2>Konfigurátor diamantových kotoučů – snadný výběr</h2><p>Přejete si poradit s výběrem kotouče? Odpovězte na tři otázky.</p></div><button class="btn primary" type="button" data-cfg-open>Spustit konfigurátor ${icon('chev')}</button></section>
 ${Object.entries(c.groups).map(([g,t])=>`<section class="grp1"><h2 class="bar1">${t}</h2>${D.blades.filter(b=>b.grp===g).map(b=>bladeBlock(b)).join('')}</section>`).join('')}${serviceBox(c)}${faq(c)}`;}
function serviceBox(c){return `<section class="svc1"><div><h2>Autorizovaný prodej a servis</h2><p>${c.service}</p></div><ul class="ticks">${[['Doprava a předprodejní servis','jsou zahrnuty v uvedených cenách'],['Autorizovaný záruční a pozáruční servis','s rychlou dodávkou náhradních dílů'],['Servis motorů HONDA','provádíme autorizovaný servis'],['15 % sleva','na pozáruční servisní práce u strojů, které jsme prodali']].map(([b,t])=>`<li>${icon('check')}<span><b>${b}</b><br>${t}</span></li>`).join('')}</ul></section>`;}
function faq(c){return c.faq?`<section class="faq1"><h2>Často kladené otázky</h2>${c.faq.map(([q,a])=>`<details><summary>${q}${icon('down')}</summary><p>${a}</p></details>`).join('')}</section>`:'';}
function category(slug){const c=D.categories[slug];return `<div class="panel">${crumbs(c.crumbs)}${c.template==='blades'?blades(slug,c):machines(slug,c)}</div>`;}

/* ---------- detail ---------- */
function product(p){const c=D.categories[p.cat];const gal=p.gallery||[p.img];const params=p.params||p.row;const tiles=p.row.slice(0,4);
 const rel=inCat(p.cat).filter(x=>x.id!==p.id&&x.group===p.group).slice(0,3);
 return `<div class="panel">${crumbs([...c.crumbs,p.name])}
 <section class="pd1"><div class="pd1-gal"><div class="pd1-main">${img(gal[0],p.name,'',)}</div>${gal.length>1?`<div class="pd1-thumbs"><button type="button" data-gal="-1" aria-label="Předchozí">‹</button><div>${gal.map((g,i)=>`<button type="button" class="${i?'':'on'}" data-thumb="${g}">${img(g,'')}</button>`).join('')}</div><button type="button" data-gal="1" aria-label="Další">›</button></div>`:''}</div>
 <div class="pd1-info">${logos(brandsOfP(p))}<p class="pd1-type">${p.type} ${c.brand==='husqvarna'?'Husqvarna':c.brand==='honda'?'HONDA':''}</p><h1>${p.name}</h1>${p.note?`<p class="pd1-note">${p.note}</p>`:''}<p>${p.lead||c.intro}</p>
  <div class="pd1-tiles">${tiles.map(([l,v,u])=>`<div><small>${l}</small><b>${v} ${u}</b></div>`).join('')}</div>
  <div class="buy1"><small>Cena</small><p class="buy1-price"><b>${kcOld(p.price)}</b> <span>bez DPH</span></p><p class="buy1-vat">${kcOld(vat(p.price))} s DPH</p>
   <p class="buy1-meta"><span class="stock ${stockCls(p.stock)}">${p.stock}</span><span class="free">${icon('truck')} Doprava zdarma</span></p>
   <div class="buy1-act"><span class="qty"><button type="button" data-step="#q1" data-d="-1" aria-label="Méně">${icon('minus')}</button><input id="q1" value="1" inputmode="numeric" aria-label="Počet kusů"><button type="button" data-step="#q1" data-d="1" aria-label="Více">${icon('plus')}</button></span><button class="btn primary" type="button" data-add="p:${p.id}" data-qty-from="#q1">${icon('cart')} Objednat</button><button class="btn ghost" type="button" data-callme>${icon('phone')} Zavolejte mi</button></div>
   <p class="buy1-pay"><small>Visa · Mastercard · převod · splátky ESSOX</small></p></div>
  <div class="pd1-links"><a href="#" data-demo="Potřebujete poradit?">Potřebujete poradit?</a><a href="#" data-demo="Katalog (PDF)">Katalog (PDF)</a></div></div></section>
 ${serviceBox(c)}
 <section class="pd1-two"><div><h2 class="bar1">Technické parametry</h2><table class="par1">${params.map(([l,v,u])=>`<tr><td>${l}</td><td><b>${v}</b> ${u||''}</td></tr>`).join('')}</table>${p.inbox?`<p class="small"><b>Součást dodávky:</b> ${p.inbox}</p>`:''}</div>
 ${p.features?`<div><h2 class="bar1">Charakteristika a přednosti</h2><ul class="ticks">${p.features.map(t=>`<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul></div>`:`<div><h2 class="bar1">Charakteristika a přednosti</h2><ul class="ticks">${c.benefits.map(([b,t])=>`<li>${icon('check')}<span><b>${b}</b> – ${t}</span></li>`).join('')}</ul></div>`}</section>
 ${p.desc?`<section class="desc1"><h2 class="bar1">Popis produktu</h2>${p.desc.map(t=>`<p>${t}</p>`).join('')}</section>`:''}
 ${rel.length?`<section class="rel1"><h2>Další modely</h2><div class="rows1">${rel.map(x=>`<a class="row1" href="#p/${x.id}">${img(x.img,x.name)}<span class="row1-name">${logos(brandsOfP(x),'lgs-sm')}<small>${x.type}</small><b>${x.name}</b></span>${rowSpecs(x)}<span class="row1-price"><b>${kcOld(x.price)}</b><span class="stock ${stockCls(x.stock)}">${x.stock}</span></span><span class="row1-go">${icon('chev')}</span></a>`).join('')}</div></section>`:''}
 ${reviewsBox()}</div>`;}
function reviewsBox(){const R=F.reviews;return `<section class="rvbox1"><h2 class="bar1">Co o nás říkají zákazníci</h2><div class="rvbox1-top">
 <div>${brandImg('heureka','')}<span><small>Heureka</small><b>${R.heureka.pct} %</b> ${stars(5)}<br><small>hodnotilo ${R.heureka.count} zákazníků</small></span></div>
 <div>${brandImg('google','')}<span><small>Google</small><b>${R.google.pct} %</b> ${stars(5)}<br><small>hodnotilo ${R.google.count} zákazníků</small></span></div></div>
 <div class="rvbox1-q">${[['Rychlé a ochotné jednání, stroj dorazil do tří dnů a funguje bez problémů.','Ověřený zákazník','Heureka'],['Profesionální přístup a skvělý servis. Pěch jsme hned vyzkoušeli na stavbě.','Zákazník','Google'],['Nákup proběhl bez komplikací, doprava zdarma a vše přesně podle domluvy.','Zákazník','Google']].map(([t,a,s])=>`<blockquote>${stars(5)}<p>„${t}"</p><cite>${a} · ${s}</cite></blockquote>`).join('')}</div><p class="small muted">Texty recenzí jsou v ukázce ilustrační, hodnocení 100 % a 92 % je z manek.cz.</p></section>`;}
function blade(b){const c=D.categories['kotouce-stolove'];return `<div class="panel">${crumbs([...c.crumbs,b.name])}${bladeBlock(b,true)}<section class="cfg1-box"><div><h2>Není to ten pravý kotouč?</h2><p>Konfigurátor vám pomůže vybrat podle stroje, materiálu a průměru.</p></div><button class="btn primary" type="button" data-cfg-open>Spustit konfigurátor ${icon('chev')}</button></section>${serviceBox(c)}</div>`;}

/* ---------- košík a objednávka (2 kroky) ---------- */
const steps=n=>`<ol class="steps1">${['Košík','Doprava, platba a údaje'].map((t,i)=>`<li class="${i+1<n?'done':i+1===n?'cur':''}"><span>${i+1<n?icon('check'):i+1}</span>${t}</li>`).join('')}</ol>`;
function sumBox(btn){const L=cartLines(),t=cartTotal();return `<aside class="sum1"><h2>Souhrn objednávky</h2>${L.map(l=>`<div class="sum1-l"><span>${l.qty}× ${esc(l.info.name)}</span><b>${kc(l.info.price*l.qty)}</b></div>`).join('')}<div class="sum1-l"><span>Doprava</span><b class="ok">zdarma</b></div><div class="sum1-t"><span>Celkem bez DPH</span><b>${kc(t)}</b></div><div class="sum1-l muted"><span>Celkem s DPH</span><span>${kc(vat(t))}</span></div>${btn}</aside>`;}
function cartPage(){const L=cartLines();if(!L.length)return `<div class="panel">${steps(1)}<div class="empty1"><h1>Košík je prázdný</h1><p>Vyberte si z naší nabídky.</p><a class="btn primary" href="#c/vibracni-pechy">Vibrační pěchy</a> <a class="btn ghost" href="#c/kotouce-stolove">Diamantové kotouče</a></div></div>`;
 return `<div class="panel">${steps(1)}<div class="co1"><section><h1>Košík</h1><div class="cart1">${L.map(l=>`<div class="cl1">${img(l.info.img,'')}<div><a href="${l.info.href}"><b>${esc(l.info.name)}</b></a><small>${esc(l.info.sub)}</small><span class="stock ${stockCls(l.info.stock)}">${l.info.stock}</span></div><span class="qty"><button type="button" data-qty="${l.key}" data-d="-1" aria-label="Méně">${icon('minus')}</button><b>${l.qty}</b><button type="button" data-qty="${l.key}" data-d="1" aria-label="Více">${icon('plus')}</button></span><b class="cl1-p">${kc(l.info.price*l.qty)}</b><button class="dl-x" type="button" data-remove="${l.key}" aria-label="Odebrat">${icon('close')}</button></div>`).join('')}</div>
 <p class="small muted">${icon('truck')} V cenách strojů je zahrnuta doprava a předprodejní servis.</p></section>${sumBox(`<a class="btn primary block" href="#objednavka">Pokračovat ${icon('arrow')}</a>`)}</div></div>`;}
function checkout(){const ship=order.ship,pay=order.pay;return `<div class="panel">${steps(2)}<form class="co1" data-order novalidate><section>
 <h1>Doprava, platba a údaje</h1><p class="muted">Vše na jedné stránce – objednávku dokončíte jedním kliknutím.</p>
 <h2 class="h2s">1. Kontaktní údaje</h2><div class="g2"><label class="field">Jméno a příjmení<input name="name" required autocomplete="name" value="${ov('name')}"></label><label class="field">Telefon<input name="phone" type="tel" required autocomplete="tel" value="${ov('phone')}"></label><label class="field">E-mail<input name="email" type="email" required autocomplete="email" value="${ov('email')}"></label><label class="field">Ulice a číslo<input name="street" ${ship==='ppl'?'required':''} autocomplete="street-address" value="${ov('street')}"></label><label class="field">Město<input name="city" ${ship==='ppl'?'required':''} value="${ov('city')}"></label><label class="field">PSČ<input name="zip" ${ship==='ppl'?'required':''} inputmode="numeric" value="${ov('zip')}"></label></div>
 <label class="checkline"><input type="checkbox" name="company" ${order.company?'checked':''}> Nakupuji na firmu</label>${order.company?`<div class="g2"><label class="field">Firma<input name="firm" value="${ov('firm')}"></label><label class="field">IČO<input name="ico" value="${ov('ico')}"></label><label class="field">DIČ<input name="dic" value="${ov('dic')}"></label></div>`:''}
 <h2 class="h2s">2. Doprava</h2><div class="opts">${SHIP.map(([id,t,s,pr])=>`<label class="opt"><input type="radio" name="ship" value="${id}" ${ship===id?'checked':''}><span><b>${t}</b><small>${s}</small></span><em>${pr}</em></label>`).join('')}</div>
 <h2 class="h2s">3. Platba</h2><div class="opts">${PAY.map(([id,t,s,only])=>{const off=only&&!only.includes(ship);return `<label class="opt ${off?'off':''}"><input type="radio" name="pay" value="${id}" ${pay===id&&!off?'checked':''} ${off?'disabled':''}><span><b>${t}</b><small>${off?'jen při osobním odběru':s}</small></span><em>zdarma</em></label>`}).join('')}</div>
 <label class="field">Poznámka<textarea name="note" rows="3">${ov('note')}</textarea></label></section>
 ${sumBox(`<label class="checkline"><input type="checkbox" required> Souhlasím s obchodními podmínkami</label><button class="btn primary block" type="submit">Odeslat objednávku ${icon('arrow')}</button><a class="btn link" href="#kosik">← zpět do košíku</a>`)}</form></div>`;}
function done(o){return `<div class="panel"><div class="empty1"><span class="done-ic">${icon('check')}</span><h1>Děkujeme, objednávka je přijatá</h1>${o?`<p>Číslo objednávky <b>${o.n}</b>. Potvrzení jsme (v ukázce jako) poslali na ${esc(o.email||'váš e-mail')}.</p>`:''}<p class="muted">Jde o ukázku – objednávka se nikam neodeslala.</p><a class="btn primary" href="#home">Zpět na úvod</a></div></div>`;}

/* ---------- obsahové stránky ---------- */
const PAGES={servis:['Servis stavebních strojů','Autorizovaný záruční i pozáruční servis Husqvarna, Atlas Copco, NORTON Clipper a motorů HONDA v Olomouci a Brně. Na stroje koupené u nás 15 % sleva na pozáruční servisní práce.','s-servis'],pujcovna:['Půjčovna stavebních strojů','Půjčovna stavební mechanizace a pronájem mobilních kompresorů a generátorů.','s-stavba'],pouzite:['Použité stroje','Nabídka použitých a předváděcích strojů s prověřeným technickým stavem.','f-prodejna-1'],sluzby:['Služby','Diamantové řezání a vrtání, servis, půjčovna a poradenství při výběru strojů.','s-rezani'],clanky:['Odborné články','Jak vybrat vibrační desku, pěch nebo válec? Jak vybrat diamantový kotouč? Rady od techniků MANEK.','s-rezani'],kontakt:['Kontakt a prodejny','Prodejny v Olomouci a v Brně. Rádi vám poradíme osobně, telefonicky i e-mailem.','f-prodejna-1']};
function page(id){const p=PAGES[id]||[id.replace(/-/g,' '),'Obsahová stránka – v ukázce bez textu.','f-prodejna-1'];
 return `<div class="panel">${crumbs([p[0]])}<section class="page1"><h1>${p[0]}</h1><p class="lead">${p[1]}</p>${img(p[2],p[0],'page1-img')}
 <div class="stores1">${F.stores.map(s=>`<div><h3>${s.city}</h3><p>${s.street}<br>${s.zip}</p><p><a href="tel:${s.phone.replace(/\s/g,'')}">${icon('phone')} ${s.phone}</a><br><a href="mailto:${F.email}">${icon('mail')} ${F.email}</a></p></div>`).join('')}</div>
 <form class="form1" data-form="demo"><h2>Napište nám</h2><div class="g2"><label class="field">Jméno<input required></label><label class="field">Telefon<input type="tel" required></label></div><label class="field">Zpráva<textarea rows="3"></textarea></label><button class="btn primary">Odeslat</button></form></section></div>`;}
const notFound=()=>`<div class="panel"><div class="empty1"><h1>Stránka v ukázce není</h1><a class="btn primary" href="#home">Na úvod</a></div></div>`;

/* ---------- chování ---------- */
function after(R){
 $$('[data-more-btn]').forEach(b=>b.onclick=()=>{const m=$('[data-more]');m.hidden=!m.hidden;b.classList.toggle('open',!m.hidden);});
 $$('[data-jump]').forEach(a=>a.onclick=e=>{e.preventDefault();$('#'+a.dataset.jump)?.scrollIntoView({behavior:'smooth',block:'start'})});
 const main=$('.pd1-main img');if(main){const th=$$('[data-thumb]');let i=0;const show=k=>{i=(k+th.length)%th.length;main.src=`./assets/m/${th[i].dataset.thumb}.webp?v=${AV}`;th.forEach((t,j)=>t.classList.toggle('on',j===i));};
  th.forEach((t,j)=>t.onclick=()=>show(j));$$('[data-gal]').forEach(b=>b.onclick=()=>show(i+Number(b.dataset.gal)));}
 $$('[data-callme]').forEach(b=>b.onclick=()=>toast('V ostré verzi se otevře formulář „Zavolejte mi" – technik se ozve do hodiny.'));
 $$('.side a.on').forEach(a=>a.classList.remove('on'));if(R.r==='c'||R.r==='p'||R.r==='k'){const slug=R.r==='c'?R.id:R.r==='p'?getProduct(R.id)?.cat:'kotouce-stolove';$$(`.side [data-cat="${slug}"]`).forEach(a=>a.classList.add('on'));}
 $$('.n1-item a').forEach(a=>a.classList.toggle('on',(R.r==='page'&&a.dataset.nav===R.id)||(R.r!=='page'&&a.dataset.nav==='prodej')));}
function onAdd(i,qty){toast(`${icon('check')} Přidáno do košíku: <b>${esc(i.name)}</b> <a href="#kosik" style="color:#ffc04d;margin-left:8px">Zobrazit košík</a>`);}
return {shell,home,category,product,blade,cart:cartPage,checkout,done,page,notFound,after,onAdd};
})();
