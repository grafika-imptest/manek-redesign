/* =====================================================================
   MANEK – podstránky podle skutečného obsahu manek.cz (servis, půjčovna,
   použité stroje, služby, odborné články, kontakt, O nás) pro obě verze.
   Data: pages.js. Kalkulačka půjčovny je společná.
   ===================================================================== */
(()=>{
const PG=D.pages;
const num=s=>Number(String(s).split('/')[0].replace(/[^\d]/g,''))||0;
const isPriced=it=>/^\d/.test(it[2]);
const rentAll=()=>PG.pujcovna.cats.flatMap(c=>c.items.filter(isPriced).map(it=>({cat:c.name,name:it[0],rate:num(it[2]),dep:num(it[3]),note:/\//.test(it[2])?'bez stojanu / se stojanem':''})));
const disc=d=>d>10?.15:d>=4?.10:0;
const tel=t=>`<a href="tel:${t.replace(/\s/g,'')}">${t}</a>`;
const mapUrl=a=>'https://www.google.com/maps/search/'+encodeURIComponent('MANEK stavební stroje '+a);

/* ---------- kalkulačka půjčovny (obě verze) ---------- */
function calcHtml(cls){const all=rentAll();return `<form class="rc ${cls}" data-rc onsubmit="return false"><h3>Spočítejte si zápůjčku</h3>
 <label class="field">Stroj<select data-rc-m>${PG.pujcovna.cats.map(c=>`<optgroup label="${c.name}">${c.items.filter(isPriced).map(it=>`<option value="${esc(it[0])}">${esc(it[0])} – ${num(it[2])} Kč/den</option>`).join('')}</optgroup>`).join('')}</select></label>
 <label class="field">Počet dní <output data-rc-dout>3</output><input type="range" min="1" max="30" value="3" data-rc-d aria-label="Počet dní"></label>
 <div class="rc-out" data-rc-out></div>
 <p class="rc-note">Ceny bez DPH. U víkendové zápůjčky se účtuje 1,5násobek denního nájmu. Stálým zákazníkům půjčujeme bez zálohy.</p>
 <a class="btn primary block" href="#rez" data-rc-book>Nezávazně rezervovat ${icon('arrow')}</a></form>`;}
function calcDraw(f){const all=rentAll();const m=all.find(x=>x.name===$('[data-rc-m]',f).value)||all[0];const d=Number($('[data-rc-d]',f).value);$('[data-rc-dout]',f).textContent=d+' '+(d===1?'den':d<5?'dny':'dní');
 const p=disc(d),base=m.rate*d,tot=Math.round(base*(1-p));
 $('[data-rc-out]',f).innerHTML=`<div><span>Denní nájem</span><b>${kc(m.rate)}</b></div>${m.note?`<div class="muted"><span>${m.note}</span><span></span></div>`:''}<div><span>${d} × ${kc(m.rate)}</span><span>${kc(base)}</span></div>${p?`<div class="ok"><span>Sleva ${p*100} %${d>10?' (nad 10 dní)':' (4–10 dní)'}</span><span>−${kc(base-tot)}</span></div>`:`<div class="muted"><span>Od 4 dnů sleva 10 %, nad 10 dnů 15 %</span><span></span></div>`}
 <div class="rc-tot"><span>Celkem bez DPH</span><b>${kc(tot)}</b></div><div class="muted"><span>s DPH</span><span>${kc(vat(tot))}</span></div><div><span>Vratná záloha</span><span>${m.dep?kc(m.dep):'—'}</span></div>`;
 const r=$('[data-rez-m]');if(r)r.value=m.name;const rd=$('[data-rez-d]');if(rd)rd.value=d+' '+(d===1?'den':d<5?'dny':'dní');}
document.addEventListener('input',e=>{const f=e.target.closest('[data-rc]');if(f)calcDraw(f);});
document.addEventListener('change',e=>{const f=e.target.closest('[data-rc]');if(f)calcDraw(f);});
document.addEventListener('click',e=>{const b=e.target.closest('[data-rc-pick]');if(b){e.preventDefault();const f=$('[data-rc]');if(!f)return;$('[data-rc-m]',f).value=b.dataset.rcPick;calcDraw(f);f.scrollIntoView({behavior:'smooth',block:'center'});f.classList.add('flash');setTimeout(()=>f.classList.remove('flash'),900);return;}
 const k=e.target.closest('[data-rc-book]');if(k){e.preventDefault();$('#rez')?.scrollIntoView({behavior:'smooth',block:'start'});return;}
 const c=e.target.closest('[data-rcat]');if(c){$$('[data-rcat]').forEach(x=>x.classList.toggle('on',x===c));$$('[data-rgroup]').forEach(g=>g.hidden=c.dataset.rcat!==''&&g.dataset.rgroup!==c.dataset.rcat);return;}
 const a=e.target.closest('[data-acat]');if(a){$$('[data-acat]').forEach(x=>x.classList.toggle('on',x===a));$$('[data-art]').forEach(g=>g.hidden=a.dataset.acat!==''&&g.dataset.art!==a.dataset.acat);}});
document.addEventListener('input',e=>{if(!e.target.matches('[data-rsearch]'))return;const q=norm(e.target.value);$$('[data-ritem]').forEach(r=>r.hidden=q&&!norm(r.dataset.ritem).includes(q));$$('[data-rgroup]').forEach(g=>{g.hidden=!$$('[data-ritem]',g).some(r=>!r.hidden);});});
const afterPages=()=>{const f=$('[data-rc]');if(f)calcDraw(f);};
const rezForm=(cls)=>`<form class="${cls}" id="rez" data-form="demo"><h2>Rezervace stroje</h2><p class="muted">Vyplňte formulář a ozveme se vám. Telefonická rezervace: ${PG.pujcovna.phones.map(tel).join(', ')}.</p>
 <div class="g2x"><label class="field">Vaše jméno<input required autocomplete="name"></label><label class="field">Město<input></label><label class="field">Telefon nebo e-mail<input required></label><label class="field">Stroj<input data-rez-m></label><label class="field">Předpokládané datum zapůjčení<input type="date"></label><label class="field">Plánovaná doba zápůjčky<input data-rez-d></label></div>
 <label class="field">Poznámka<textarea rows="3"></textarea></label><button class="btn primary">Odeslat rezervaci ${icon('arrow')}</button></form>`;
const contactForm=(cls,topics)=>`<form class="${cls}" data-form="demo"><h2>Napište nám</h2><div class="g2x"><label class="field">Jméno a příjmení<input required autocomplete="name"></label><label class="field">Telefon nebo e-mail<input required></label>${topics?`<label class="field">Téma<select>${topics.map(t=>`<option>${t}</option>`).join('')}</select></label>`:''}</div><label class="field">Zpráva<textarea rows="4" required></textarea></label><button class="btn primary">Odeslat ${icon('arrow')}</button></form>`;
const ART_IMG={'Elektrocentrály':'e-eu22it','Odvlhčovače':'mm-odvlhcovace','Topidla':'mm-topidla','Řezání a vrtání':'mm-rozbrusovaci','Protlačovací rakety':'mm-rakety'};
const brandLogo=n=>{const m={'NORTON Clipper':'strip-9','Husqvarna':'strip-7','HONDA':'strip-4','MEDVED':'strip-3','Atlas Copco':'strip-6','MASTER':'strip-1','TERMA':'strip-2'}[n];return m?brandImg(m,n):`<b>${n}</b>`;};

/* =================== VERZE 2 =================== */
const hero2=(img_,eb,t,lead,chips)=>`<section class="phero2"><picture><img src="./assets/m/${img_}.webp?v=${AV}" alt="" fetchpriority="high"></picture><div class="w2"><p class="eyebrow2">${eb}</p><h1>${t}</h1><p>${lead}</p>${chips?`<ul class="phero2-chips">${chips.map(c=>`<li>${c}</li>`).join('')}</ul>`:''}</div></section>`;
const crumb2=t=>`<nav class="crumbs2 w2" aria-label="Drobečková navigace"><a href="#home">Úvod</a><span>/</span><b>${t}</b></nav>`;
const P2={
 servis(){const S=PG.servis;return `${hero2('s-servis','Servisní středisko Olomouc','Servis stavebních strojů',S.lead,['Autorizovaný servis','15 % sleva na pozáruční práce','Doprava do servisu'])}${crumb2('Servis')}
 <section class="w2 sec2 pg2"><div class="pg2-head"><h2>Servisujeme stroje značek</h2>${logos(S.brands.flatMap(brandsIn),'lgs-big')}<ul class="tags2">${S.brands.filter(b=>!brandsIn(b).length).map(b=>`<li>${b}</li>`).join('')}</ul><p class="muted">${S.center}</p></div>
 <div class="cards2">${S.points.map(([t,s],i)=>`<article class="card2">${icon(['check','truck','pin','shield','wrench','star'][i])}<h3>${t}</h3><p>${s}</p></article>`).join('')}</div></section>
 <section class="w2 sec2 pg2-split"><div class="box2c"><p class="eyebrow2">Objednání servisu</p><h2>Servisní středisko Olomouc</h2><p>${S.address}</p><ul class="phones2">${S.contact.map(([l,v])=>`<li><span>${l}</span>${l==='E-mail'?`<a href="mailto:${v}">${v}</a>`:tel(v)}</li>`).join('')}</ul><p class="muted">${PG.contacts.hours}</p><a class="btn ghost" href="${mapUrl(S.address)}" target="_blank" rel="noopener">${icon('pin')} Navigovat</a></div>
 ${contactForm('form2b',['Oprava stroje','Pravidelná servisní prohlídka','Elektrorevize','Náhradní díly','Doprava stroje do servisu'])}</section>`;},
 pujcovna(){const R=PG.pujcovna;const all=rentAll();const min=Math.min(...all.map(x=>x.rate));return `${hero2('s-stavba','Půjčovna Olomouc · již 30 let','Půjčovna stavebních strojů',R.lead,[`Od ${min} Kč/den`,'−10 % od 4 dnů','−15 % nad 10 dnů','Doprava na stavbu'])}${crumb2('Půjčovna')}
 <section class="w2 sec2"><div class="cards2 three">${R.why.map(([t,s],i)=>`<article class="card2">${icon(['shield','star','truck'][i])}<h3>${t}</h3><p>${s}</p></article>`).join('')}</div></section>
 <section class="w2 sec2 rent2"><div class="rent2-main"><div class="rent2-bar"><h2>Ceník půjčovny</h2><span class="muted">Ceny bez DPH · aktualizace ${R.updated}</span></div>
  <div class="rent2-tools"><div class="pills2" role="group" aria-label="Kategorie"><button type="button" class="on" data-rcat="">Vše</button>${R.cats.map(c=>`<button type="button" data-rcat="${c.id}">${c.name}</button>`).join('')}</div><label class="rent2-search">${icon('search')}<input type="search" placeholder="Hledat stroj…" data-rsearch aria-label="Hledat v ceníku"></label></div>
  ${R.cats.map(c=>`<section class="rg2" data-rgroup="${c.id}"><header>${c.img?img(c.img,''):''}<div><h3>${c.name}</h3><small>${c.full}</small></div>${logos(c.items.flatMap(it=>brandsIn(it[0]+' '+it[1]).slice(0,1)),'lgs-sm lgs-end')}</header>
  <div class="rt2"><table><thead><tr><th>Stroj</th><th>1–3 dny</th><th>4–10 dní <em>−10 %</em></th><th>nad 10 dní <em>−15 %</em></th><th>Záloha</th><th></th></tr></thead><tbody>
  ${c.items.map(it=>{const p=isPriced(it),r=num(it[2]);return `<tr data-ritem="${esc(it[0]+' '+it[1])}"><td>${logos(brandsIn(it[0]+' '+it[1]).slice(0,1),'lgs-sm lgs-row')}<b>${it[0]}</b><small>${it[1]}</small></td>${p?`<td><strong>${kc(r)}</strong><small>za den${/\//.test(it[2])?' · se stojanem '+kc(num(it[2].split('/')[1])):''}</small></td><td>${kc(Math.round(r*.9))}</td><td>${kc(Math.round(r*.85))}</td><td>${it[3]?kc(num(it[3])):'—'}</td><td><button class="btn ghost sm" type="button" data-rc-pick="${esc(it[0])}">Spočítat</button></td>`:`<td colspan="5" class="muted">${it[2]}</td>`}</tr>`}).join('')}</tbody></table></div></section>`).join('')}</div>
  <aside class="rent2-side">${calcHtml('rc2')}<div class="box2c"><h3>Provozní doba</h3><p><b>${R.hours}</b></p><h3>Telefonická rezervace</h3><p>${R.phones.map(tel).join('<br>')}</p><p class="muted">${R.address}</p></div></aside></section>
 <section class="w2 sec2 pg2-split"><div><h2>Podmínky zápůjčky</h2><ul class="feat2">${R.rules.map(t=>`<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul><p class="note2b">${icon('star')} ${R.regulars}</p></div>${rezForm('form2b')}</section>`;},
 pouzite(){const B=PG.bazar;return `${hero2('s-prodejna','Bazar stavební techniky','Použité stavební stroje',B.lead,['Známá historie strojů','Servis před prodejem','Záruka 3 měsíce'])}${crumb2('Použité stroje')}
 <section class="w2 sec2"><div class="cards2 three">${B.points.map(([t,s],i)=>`<article class="card2">${icon(['shield','wrench','check'][i])}<h3>${t}</h3><p>${s}</p></article>`).join('')}</div></section>
 <section class="w2 sec2"><div class="rent2-bar"><h2>Aktuální nabídka</h2><span class="muted">${B.items.length} ${B.items.length===1?'stroj':'stroje'} · nabídka se průběžně mění</span></div>
 ${B.items.map(m=>`<article class="baz2"><div class="baz2-img">${img(m.img,m.name)}<span class="baz2-flag">Z naší půjčovny</span></div><div class="baz2-b">${logos(brandsIn(m.name))}<h3>${m.name}</h3><p>${m.note}</p><table class="par2">${m.params.map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table></div>
 <div class="baz2-buy"><span class="stock ok">k odběru v Olomouci</span><strong>${kc(m.price)}</strong><small>bez DPH · ${kc(vat(m.price))} s DPH</small><a class="btn primary" href="#page/kontakt">Mám zájem ${icon('arrow')}</a><a class="btn ghost" href="tel:776195303">${icon('phone')} 776 195 303</a></div></article>`).join('')}
 <div class="empty2" style="margin-top:20px"><b>Hledáte konkrétní stroj?</b><span class="muted">Napište nám – dáme vědět, jakmile se v bazaru objeví.</span><a class="btn ghost sm" href="#page/kontakt">Kontaktovat prodejnu</a></div></section>`;},
 sluzby(){return `${hero2('s-rezani','Co pro vás děláme','Služby',`Prodej, servis a půjčovna stavebních strojů pod jednou střechou. Zázemí rodinné firmy s více než 30letou tradicí.`)}${crumb2('Služby')}
 <section class="w2 sec2"><div class="cards2">${PG.sluzby.map(([t,s,h],i)=>`<a class="card2 link" href="${h}">${icon(['cart','wrench','digger','star','shield','check'][i])}<h3>${t}</h3><p>${s}</p><span class="card2-go">${icon('arrow')}</span></a>`).join('')}</div>
 <div class="essox2">${brandImg('essox','ESSOX')}<p><b>Nákup na splátky s odkladem.</b> Financování vašich strojů zprostředkujeme formou úvěru nebo nákupu na splátky ESSOX.</p></div></section>`;},
 clanky(){const A=PG.clanky;const cats=[...new Set(A.map(a=>a[1]))];return `${hero2('s-rezani','Rádce od techniků MANEK','Odborné články','Jak vybrat elektrocentrálu, odvlhčovač, topidlo nebo rozbrušovací pilu? Sepsali jsme rady z praxe.')}${crumb2('Odborné články')}
 <section class="w2 sec2"><div class="pills2" role="group" aria-label="Témata"><button type="button" class="on" data-acat="">Vše <small>${A.length}</small></button>${cats.map(c=>`<button type="button" data-acat="${c}">${c} <small>${A.filter(a=>a[1]===c).length}</small></button>`).join('')}</div>
 <div class="arts2">${A.map(([t,c,p])=>artCard2(t,c,p)).join('')}</div></section>`;},
 kontakt(){const C=PG.contacts;return `${hero2('f-prodejna-1','Dvě prodejny se servisem','Kontakt',`Prodejna a servis v Olomouci, prodejna v Brně. ${C.hours}.`)}${crumb2('Kontakt')}
 <section class="w2 sec2 br2">${C.branches.map(b=>{const f=({Olomouc:['f-olomouc','Prodejna, servisní středisko a půjčovna'],Brno:['f-brno','Prodejna']})[b.city];return `<article class="br2-c has-img">${f?`<div class="shop2-img br2-img">${img(f[0],'Budova prodejny MANEK '+b.city)}<span>${f[1]}</span></div>`:''}<div class="br2-b"><p class="eyebrow2">Pobočka</p><h2>${b.city}</h2><p class="br2-a">MANEK stavební stroje spol. s r.o.<br>${b.street}<br>${b.zip}</p>${b.hours?`<p class="br2-h">${icon('check')} ${b.hours}</p>`:''}
 <ul class="phones2">${b.phones.map(([l,v])=>`<li><span>${l}</span>${tel(v)}</li>`).join('')}<li><span>E-mail</span><a href="mailto:${b.email}">${b.email}</a></li></ul>
 <a class="btn ghost" href="${mapUrl(b.street+' '+b.zip)}" target="_blank" rel="noopener">${icon('pin')} Navigovat</a></div></article>`}).join('')}
 <div class="br2-c br2-f"><p class="eyebrow2">Fakturační údaje</p><h2>MANEK stavební stroje spol. s r.o.</h2><p>Přerovská 68, 779 00 Olomouc</p><ul class="phones2"><li><span>IČO</span><b>${C.ico}</b></li><li><span>DIČ</span><b>${C.dic}</b></li></ul></div></section>
 <section class="w2 sec2">${contactForm('form2b',['Prodej','Servis','Půjčovna','Použité stroje','Jiné'])}</section>`;},
 'o-nas'(){const O=PG.onas;return `${hero2('f-prodejna-2','Rodinná firma · 33 let na trhu','O nás',O.lead)}${crumb2('O nás')}
 <section class="w2 sec2"><ul class="nums2">${[['33','let na trhu'],['2','prodejny – Olomouc a Brno'],[String(O.brands.length),'zastoupených značek'],[D.firm.reviews.heureka.pct+' %','spokojených zákazníků na Heurece']].map(([n,t])=>`<li><b>${n}</b><span>${t}</span></li>`).join('')}</ul></section>
 <section class="w2 sec2 team2"><figure class="team2-img">${img('s-tym','Tým prodejny MANEK')}<figcaption>Ilustrační foto – do ostré verze skutečná fotka týmu</figcaption></figure><div class="team2-t"><p class="eyebrow2">Kdo jsme</p><h2>Poradíme vám osobně</h2><p class="team2-lead">${O.text[0]}</p><p class="muted">V prodejnách v Olomouci a Brně vám poradíme s výběrem stroje, kotouče i příslušenství.</p><a class="btn primary" href="#page/kontakt">Kontakty na prodejny ${icon('arrow')}</a></div></section>
 <section class="w2 sec2"><div class="rent2-bar"><h2>Nahlédněte do prodejny</h2><span class="muted">Stroje Husqvarna a NORTON Clipper vystavené k vyzkoušení</span></div>
 <div class="gal2"><figure class="gal2-a">${img('f-prodejna-1','Expozice strojů Husqvarna v prodejně MANEK')}</figure><figure class="gal2-b">${img('f-prodejna-2','Expozice kotoučů a strojů NORTON Clipper v prodejně MANEK')}</figure>
 <div class="gal2-t"><div><h3>Servis</h3><p>${O.text[1]}</p></div><div><h3>Půjčovna</h3><p>${O.text[2]}</p></div></div></div></section>
 <section class="w2 sec2"><h2 class="h2b">Naše prodejny</h2><div class="shops2">${[['f-olomouc','Olomouc','Přerovská 68, 779 00 Olomouc','Prodejna, servisní středisko a půjčovna',PG.contacts.hours,'776 195 303'],['f-brno','Brno','Hviezdoslavova 41, 627 00 Brno – Slatina','Prodejna','','774 404 112']].map(([im,c,a,t,h,ph])=>`<article class="shop2"><div class="shop2-img">${img(im,'Budova prodejny MANEK '+c)}<span>${t}</span></div><div class="shop2-b"><h3>${c}</h3><p>${a}</p>${h?`<p class="br2-h">${icon('check')} ${h}</p>`:''}<div class="shop2-f"><a class="btn ghost sm" href="${mapUrl(a)}" target="_blank" rel="noopener">${icon('pin')} Navigovat</a><a class="btn ghost sm" href="tel:${ph.replace(/\s/g,'')}">${icon('phone')} ${ph}</a></div></div></article>`).join('')}</div></section>
 <section class="w2 sec2"><h2 class="h2b">Co pro vás děláme</h2><div class="cards2 four">${[['Prodej','Autorizovaný prodej strojů, nářadí, náhradních dílů a příslušenství.','#home','cart'],['Servis','Záruční i pozáruční servis, prohlídky strojového parku, elektrorevize.','#page/servis','wrench'],['Půjčovna','Přes 40 strojů k zapůjčení, slevy pro stálé zákazníky.','#page/pujcovna','digger'],['Použité stroje','Prověřené stroje s historií, servisem a zárukou 3 měsíce.','#page/pouzite','shield']].map(([t,s,h,ic])=>`<a class="card2 link" href="${h}">${icon(ic)}<h3>${t}</h3><p>${s}</p><span class="card2-go">${icon('arrow')}</span></a>`).join('')}</div></section>
 <section class="w2 sec2"><h2 class="h2b">Zastupujeme značky</h2><ul class="logos2">${O.brands.map(b=>`<li>${brandLogo(b)}</li>`).join('')}</ul></section>
 <section class="w2 sec2"><div class="cfgcta2"><div>${icon('phone')}<span><b>Přijďte se podívat</b><small>Olomouc, Přerovská 68 · Brno, Hviezdoslavova 41 · ${PG.contacts.hours}</small></span></div><a class="btn primary" href="#page/kontakt">Kontakty ${icon('arrow')}</a></div></section>`;}};

/* =================== VERZE 1 =================== */
const crumb1=t=>`<nav class="crumbs" aria-label="Drobečková navigace"><a href="#home" aria-label="Úvod">⌂</a><span>›</span><b>${t}</b></nav>`;
const ticks=a=>`<ul class="ticks">${a.map(t=>`<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul>`;
const P1={
 servis(){const S=PG.servis;return `<div class="panel">${crumb1('Servis')}<section class="intro1 noimg"><div><h1>Servis stavebních strojů a mechanizace Olomouc</h1><p class="lead">${S.lead}</p><p><b>Autorizovaný servis strojů značek:</b> ${S.brands.join(', ')}. ${S.center}</p>${logos(S.brands.flatMap(brandsIn),'lgs-big')}</div></section>
 <h2 class="bar1">Co nabízíme</h2><div class="grid1">${S.points.map(([t,s])=>`<div class="tile1">${icon('check')}<b>${t}</b><span>${s}</span></div>`).join('')}</div>
 <div class="two1"><div class="svc1 col"><h2>Servisní středisko</h2><p>${S.address}</p>${S.contact.map(([l,v])=>`<p><b>${l}:</b> ${l==='E-mail'?`<a href="mailto:${v}">${v}</a>`:tel(v)}</p>`).join('')}<p><b>Provozní doba:</b> ${PG.contacts.hours}</p></div>${contactForm('form1',['Oprava stroje','Servisní prohlídka','Elektrorevize','Náhradní díly'])}</div></div>`;},
 pujcovna(){const R=PG.pujcovna;return `<div class="panel">${crumb1('Půjčovna')}<section class="intro1 noimg"><div><h1>Půjčovna a pronájem stavebních strojů Olomouc</h1><p class="lead">${R.lead}</p>${ticks(R.why.map(([a,b])=>`<b>${a}</b> – ${b}`))}<p><b>Rychlý kontakt:</b> ${R.phones.map(tel).join(', ')} · ${R.hours}</p></div></section>
 <div class="rent1">${calcHtml('rc1')}<div><div class="jump1">Kategorie: ${R.cats.map(c=>`<a href="#${c.id}" data-jump="${c.id}">${c.name}</a>`).join('')}</div>
 ${R.cats.map(c=>`<section class="grp1" id="${c.id}"><h2 class="bar1">${c.full}</h2><div class="tbl1"><table><thead><tr><th>Typ stroje</th><th>1–3 dny</th><th>4–10 dní<small class="disc">−10 %</small></th><th>Nad 10 dní<small class="disc">−15 %</small></th><th>Záloha</th><th></th></tr></thead><tbody>
 ${c.items.map(it=>{const p=isPriced(it),r=num(it[2]);return `<tr><td class="wr">${logos(brandsIn(it[0]+' '+it[1]).slice(0,1),'lgs-sm lgs-row')}<b>${it[0]}</b><small>${it[1]}</small></td>${p?`<td><b>${it[2]} Kč</b></td><td>${kc(Math.round(r*.9))}</td><td>${kc(Math.round(r*.85))}</td><td>${it[3]?it[3]+' Kč':'—'}</td><td><button class="btn ghost sm" type="button" data-rc-pick="${esc(it[0])}">Spočítat</button></td>`:`<td colspan="5" class="muted wr">${it[2]}</td>`}</tr>`}).join('')}</tbody></table></div></section>`).join('')}</div></div>
 <h2 class="bar1">Podmínky zápůjčky</h2>${ticks(R.rules)}<p class="svc1 col">${R.regulars}</p><p class="small muted">Ceny bez DPH, aktualizace ${R.updated}.</p>${rezForm('form1')}</div>`;},
 pouzite(){const B=PG.bazar;return `<div class="panel">${crumb1('Použité stroje')}<section class="intro1 noimg"><div><h1>Použité stavební stroje – bazar stavební techniky</h1><p class="lead">${B.lead}</p>${ticks(B.points.map(([a,b])=>`<b>${a}</b> – ${b}`))}</div></section>
 ${B.items.map(m=>`<div class="rows1"><a class="row1" href="#page/kontakt">${img(m.img,m.name)}<span class="row1-name">${logos(brandsIn(m.name),'lgs-sm')}<small>Použitý stroj</small><b>${m.name}</b><em>${m.note}</em></span><div class="specs1"><dl>${m.params.slice(0,4).map(([a,b])=>`<div><dt>${a}</dt><dd><b>${b}</b></dd></div>`).join('')}</dl><dl>${m.params.slice(4).map(([a,b])=>`<div><dt>${a}</dt><dd><b>${b}</b></dd></div>`).join('')}</dl></div><span class="row1-price"><b>${kcOld(m.price)}</b><span class="stock ok">bez DPH</span></span><span class="row1-go">${icon('chev')}</span></a></div>`).join('')}
 <p class="small muted" style="margin-top:14px">V případě zájmu nás kontaktujte na ${tel('776 195 303')} nebo info@manek.cz.</p></div>`;},
 sluzby(){return `<div class="panel">${crumb1('Služby')}<section class="intro1 noimg"><div><h1>Služby v oblasti stavebních strojů</h1><p class="lead">Prodej, servis a půjčovna pod jednou střechou – zázemí rodinné firmy s více než 30letou tradicí.</p></div></section>
 <div class="grid1">${PG.sluzby.map(([t,s,h])=>`<a class="tile1 link" href="${h}">${icon('check')}<b>${t}</b><span>${s}</span></a>`).join('')}</div></div>`;},
 clanky(){return `<div class="panel">${crumb1('Odborné články')}<h1>Odborné články</h1><p class="lead">Rady techniků MANEK k výběru a údržbě strojů.</p><div class="arts1">${PG.clanky.map(([t,c,p])=>`<article class="art1"><a href="${artHref(t)}">${artThumb(t,c)}</a><div><small>${c}</small>${logos(brandsIn(t+' '+p),'lgs-sm lgs-row')}<h3><a href="${artHref(t)}">${t}</a></h3><p>${p}</p><a href="${artHref(t)}">Více informací…</a></div></article>`).join('')}</div></div>`;},
 kontakt(){const C=PG.contacts;return `<div class="panel">${crumb1('Kontakt')}<h1>Kontaktujte nás</h1><div class="stores1">${C.branches.map(b=>`<div>${img(b.city==='Brno'?'f-brno':'f-olomouc','Budova prodejny MANEK '+b.city,'store1-img')}<h3>Pobočka ${b.city}</h3><p>MANEK stavební stroje spol. s r.o.<br>${b.street}, ${b.zip}</p>${b.hours?`<p><b>${b.hours}</b></p>`:''}<table class="par1">${b.phones.map(([l,v])=>`<tr><td>${l}</td><td>${tel(v)}</td></tr>`).join('')}<tr><td>E-mail</td><td><a href="mailto:${b.email}">${b.email}</a></td></tr></table><p class="small">IČO: ${C.ico} · DIČ: ${C.dic}</p></div>`).join('')}</div>${contactForm('form1',['Prodej','Servis','Půjčovna','Použité stroje','Jiné'])}</div>`;},
 'o-nas'(){const O=PG.onas;return `<div class="panel">${crumb1('O nás')}<section class="intro1"><div><h1>O společnosti MANEK stavební stroje</h1><p class="lead">${O.lead}</p>${O.text.map(t=>`<p>${t}</p>`).join('')}</div>${img('f-prodejna-1','Prodejna MANEK','intro1-img cover')}</section>
 <div class="photos1">${[['s-tym','Náš tým (ilustrační foto)'],['f-prodejna-2','Expozice v prodejně'],['f-olomouc','Prodejna a servis Olomouc, Přerovská 68'],['f-brno','Prodejna Brno, Hviezdoslavova 41']].map(([i,t])=>`<figure>${img(i,t)}<figcaption>${t}</figcaption></figure>`).join('')}</div>
 <div class="trust1">${[['33 let na trhu','autorizovaný prodej a servis'],['2 prodejny','Olomouc a Brno'],[O.brands.length+' značek','zastupujeme'],['Ověřeno zákazníky','Heureka 100 %']].map(([t,s])=>`<div>${icon('check')}<b>${t}</b><span>${s}</span></div>`).join('')}</div>
 <h2 class="bar1">Zastupujeme značky</h2><ul class="logos1">${O.brands.map(b=>`<li>${brandLogo(b)}</li>`).join('')}</ul></div>`;}};


/* =================== DETAIL ČLÁNKU (obě verze) – texty z manek.cz/blog =================== */
const BLOG=D.blog||{};
const bnorm=t=>norm(t).replace(/[^a-z0-9]/g,'');
const slugOf=title=>Object.keys(BLOG).find(k=>bnorm(BLOG[k].title)===bnorm(title))||'';
const artHref=t=>{const s=slugOf(t);return s?`#page/clanek-${s}`:'https://www.manek.cz/clanky';};
const cimg=(n,alt='',cls='')=>`<img src="./assets/clanky/${n}.webp?v=${AV}" alt="${esc(alt)}" ${cls?`class="${cls}"`:''} loading="lazy" decoding="async">`;
const artThumb=(t,c)=>{const s=slugOf(t);return s&&BLOG[s].hero?cimg(BLOG[s].hero,''):img(ART_IMG[c]||'mm-kotouce','');};
const readMin=a=>Math.max(2,Math.round(a.blocks.reduce((n,b)=>n+(b[0]==='img'?0:b[1].split(' ').length),0)/180));
/* bloky → HTML: odstraní zdvojené odstavce, sloučí odrážky do seznamu, h2 dostanou kotvy pro obsah */
function artBody(a){const out=[];let ul=null,h=0,prev='';
 for(const [t,x] of a.blocks){if(t!=='img'&&x===prev)continue;prev=x;
  if(t==='li'){(ul||(ul=[])).push(x);continue;}if(ul){out.push(`<ul>${ul.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>`);ul=null;}
  if(t==='h2')out.push(`<h2 id="art-${++h}">${esc(x)}</h2>`);else if(t==='h3')out.push(`<h3>${esc(x)}</h3>`);
  else if(t==='img')out.push(`<figure>${cimg(x,'')}</figure>`);
  else if(t==='cta'||(/^(Zobrazit|Přejít na) /.test(x)&&x.length<90))out.push(`<p class="art-cta"><a class="btn ghost" href="#home">${esc(x.replace(/nabídku nabídku/,'nabídku'))} ${icon('arrow')}</a></p>`);
  else out.push(`<p>${esc(x)}</p>`);}
 if(ul)out.push(`<ul>${ul.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>`);return out.join('');}
const artToc=a=>a.blocks.filter(b=>b[0]==='h2').filter((b,i,arr)=>arr.findIndex(x=>x[1]===b[1])===i).map((b,i)=>[`art-${i+1}`,b[1]]);
const artCat=s=>(PG.clanky.find(c=>slugOf(c[0])===s)||[])[1]||'';
const related=s=>{const c=artCat(s);const all=PG.clanky.filter(x=>slugOf(x[0])&&slugOf(x[0])!==s);return [...all.filter(x=>x[1]===c),...all.filter(x=>x[1]!==c)].slice(0,3);};
const authorBox=(a,cls)=>a.author?`<aside class="${cls}"><span class="${cls}-av">${a.author.name.split(' ').map(w=>w[0]).join('')}</span><div><small>Autor článku</small><b>${esc(a.author.name)}</b><p>${esc(a.author.bio.replace(/\s*e-mail:.*$/,''))}</p><a href="mailto:info@manek.cz">info@manek.cz</a></div></aside>`:'';

P2.clanek=s=>{const a=BLOG[s];if(!a)return VIEWS['2'].notFound?VIEWS['2'].notFound():'';const toc=artToc(a);const cat=artCat(s);
 return `<section class="arthero2"><div class="w2 arthero2-in"><div><nav class="crumbs2 light" aria-label="Drobečková navigace"><a href="#home">Úvod</a><span>/</span><a href="#page/clanky">Odborné články</a><span>/</span><b>${esc(cat)}</b></nav>
 <span class="tag2b">${esc(cat)}</span>${logos(brandsIn(a.title+' '+a.blocks.slice(0,3).map(b=>b[1]).join(' ')),'lgs-art')}<h1>${esc(a.title)}</h1><p class="arthero2-meta">${a.author?`<b>${esc(a.author.name)}</b> · `:''}${a.date} · ${readMin(a)} min čtení · ${esc(a.cat)}</p></div>
 <figure>${a.hero?cimg(a.hero,a.title):img(ART_IMG[cat]||'mm-kotouce','')}</figure></div></section>
 <section class="w2 art2d"><aside class="art2d-toc">${toc.length?`<b>Obsah článku</b><ol>${toc.map(([id,t])=>`<li><a href="#${id}" data-jump="${id}">${esc(t)}</a></li>`).join('')}</ol>`:''}<a class="text2" href="#page/clanky">${icon('chev')} Všechny články</a></aside>
 <article class="art2d-body">${artBody(a)}${authorBox(a,'auth2')}
 <div class="cfgcta2 art2d-cta"><div>${icon('phone')}<span><b>Nevíte si rady s výběrem?</b><small>Technici MANEK vám poradí: 776 195 303 · info@manek.cz</small></span></div><a class="btn primary" href="#page/kontakt">Zeptat se ${icon('arrow')}</a></div></article></section>
 <section class="w2 sec2"><h2 class="h2b">Další články</h2><div class="arts2">${related(s).map(([t,c,p])=>artCard2(t,c,p)).join('')}</div></section>`;};
const artCard2=(t,c,p)=>`<article class="art2" data-art="${c}"><a class="art2-img" href="${artHref(t)}" tabindex="-1">${artThumb(t,c)}</a><div><span class="tag2b">${c}</span>${logos(brandsIn(t+' '+p),'lgs-tr lgs-sm')}<h3><a href="${artHref(t)}">${t}</a></h3><p>${p}</p><a class="text2" href="${artHref(t)}">Číst článek ${icon('arrow')}</a></div></article>`;

P1.clanek=s=>{const a=BLOG[s];if(!a)return '';const cat=artCat(s);const toc=artToc(a);
 return `<div class="panel">${crumb1('Odborné články')}<article class="art1d"><small class="art1d-cat">${esc(cat)}</small>${logos(brandsIn(a.title+' '+a.blocks.slice(0,3).map(b=>b[1]).join(' ')),'lgs-sm')}<h1>${esc(a.title)}</h1><p class="art1d-meta">Publikováno ${a.date} | Kategorie: ${esc(a.cat)}${a.author?` | Autor: ${esc(a.author.name)}`:''}</p>
 ${a.hero?cimg(a.hero,a.title,'art1d-hero'):''}${toc.length>2?`<p class="jump1">Obsah: ${toc.map(([id,t])=>`<a href="#${id}" data-jump="${id}">${esc(t)}</a>`).join('')}</p>`:''}
 <div class="art1d-body">${artBody(a)}</div>${authorBox(a,'auth1')}</article>
 <h2 class="bar1">Další články</h2><div class="arts1">${related(s).map(([t,c,p])=>`<article class="art1"><a href="${artHref(t)}">${artThumb(t,c)}</a><div><small>${c}</small><h3>${t}</h3><p>${p}</p><a href="${artHref(t)}">Více informací…</a></div></article>`).join('')}</div></div>`;};

/* napojení do obou verzí */
const wrap=(V,P)=>{const base=V.page,baseAfter=V.after;V.page=id=>id.startsWith('clanek-')?P.clanek(id.slice(7)):P[id]?P[id]():base(id);V.after=R=>{baseAfter&&baseAfter(R);afterPages();};};
wrap(VIEWS['1'],P1);wrap(VIEWS['2'],P2);
})();
