/* =====================================================================
   MANEK – podstránky podle skutečného obsahu manek.cz (servis, půjčovna,
   použité stroje, služby, odborné články, kontakt, O nás) pro obě verze.
   Data: pages.js. Kalkulačka půjčovny je společná.
   ===================================================================== */
(()=>{
const PG=D.pages;
const num=s=>Number(String(s).split('/')[0].replace(/[^\d]/g,''))||0;
const isPriced=it=>/^\d/.test(it[2]);
const rimg=(n,alt='',cls='')=>n?`<img src="./assets/pujcovna/${n}.webp?v=${AV}" alt="${esc(alt)}" ${cls?`class="${cls}"`:''} loading="lazy" decoding="async">`:'';
const rentAll=()=>PG.pujcovna.cats.flatMap(c=>c.items.filter(isPriced).map(it=>({cat:c.name,name:it[0],rate:num(it[2]),dep:num(it[3]),img:it[4]||null,note:/\//.test(it[2])?'bez stojanu / se stojanem':''})));
const disc=d=>d>10?.15:d>=4?.10:0;
const tel=t=>`<a href="tel:${t.replace(/\s/g,'')}">${t}</a>`;
const mapUrl=a=>'https://www.google.com/maps/search/'+encodeURIComponent('MANEK stavební stroje '+a);

/* ---------- kalkulačka půjčovny (obě verze) ---------- */
function calcHtml(cls){const all=rentAll();return `<form class="rc ${cls}" data-rc onsubmit="return false"><figure class="rc-photo" data-rc-photo><img alt=""><figcaption></figcaption></figure><h3>Spočítejte si zápůjčku</h3>
 <label class="field">Stroj<select data-rc-m>${PG.pujcovna.cats.map(c=>`<optgroup label="${c.name}">${c.items.filter(isPriced).map(it=>`<option value="${esc(it[0])}">${esc(it[0])} – ${num(it[2])} Kč/den</option>`).join('')}</optgroup>`).join('')}</select></label>
 <label class="field">Počet dní <output data-rc-dout>3</output><input type="range" min="1" max="30" value="3" data-rc-d aria-label="Počet dní"></label>
 <div class="rc-out" data-rc-out></div>
 <p class="rc-note">Ceny bez DPH. U víkendové zápůjčky se účtuje 1,5násobek denního nájmu. Stálým zákazníkům půjčujeme bez zálohy.</p>
 <a class="btn primary block" href="#rez" data-rc-book>Nezávazně rezervovat ${icon('arrow')}</a></form>`;}
function calcDraw(f){const all=rentAll();const m=all.find(x=>x.name===$('[data-rc-m]',f).value)||all[0];f.dataset.sel=m.name;rcPhoto(f,m.img,m.name,false);const d=Number($('[data-rc-d]',f).value);$('[data-rc-dout]',f).textContent=d+' '+(d===1?'den':d<5?'dny':'dní');
 const p=disc(d),base=m.rate*d,tot=Math.round(base*(1-p));
 $('[data-rc-out]',f).innerHTML=`<div><span>Denní nájem</span><b>${kc(m.rate)}</b></div>${m.note?`<div class="muted"><span>${m.note}</span><span></span></div>`:''}<div><span>${d} × ${kc(m.rate)}</span><span>${kc(base)}</span></div>${p?`<div class="ok"><span>Sleva ${p*100} %${d>10?' (nad 10 dní)':' (4–10 dní)'}</span><span>−${kc(base-tot)}</span></div>`:`<div class="muted"><span>Od 4 dnů sleva 10 %, nad 10 dnů 15 %</span><span></span></div>`}
 <div class="rc-tot"><span>Celkem bez DPH</span><b>${kc(tot)}</b></div><div class="muted"><span>s DPH</span><span>${kc(vat(tot))}</span></div><div><span>Vratná záloha</span><span>${m.dep?kc(m.dep):'—'}</span></div>`;
 const r=$('[data-rez-m]');if(r)r.value=m.name;const rd=$('[data-rez-d]');if(rd)rd.value=d+' '+(d===1?'den':d<5?'dny':'dní');}
/* fotka v kalkulačce: vybraný stroj, při najetí na řádek ceníku náhled toho stroje */
function rcPhoto(f,img_,name,preview){const fig=$('[data-rc-photo]',f);if(!fig)return;const im=$('img',fig);if(img_){const src=`./assets/pujcovna/${img_}.webp?v=${AV}`;if(!im.src.endsWith(src.slice(1)))im.src=src;im.alt=name;}fig.hidden=!img_;$('figcaption',fig).textContent=preview?'Náhled: '+name:name;fig.classList.toggle('preview',!!preview);}
const rcHoverOK=()=>matchMedia('(hover:hover) and (pointer:fine)').matches;
document.addEventListener('mouseover',e=>{const r=e.target.closest('tr[data-rimg]');const f=$('[data-rc]');if(!r||!f||!rcHoverOK())return;rcPhoto(f,r.dataset.rimg,r.dataset.rname,r.dataset.rname!==f.dataset.sel);});
document.addEventListener('mouseout',e=>{const r=e.target.closest('tr[data-rimg]');if(!r||(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('tr[data-rimg]')))return;const f=$('[data-rc]');if(!f)return;const m=rentAll().find(x=>x.name===f.dataset.sel);if(m)rcPhoto(f,m.img,m.name,false);});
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
/* kompaktní banner půjčovny: nadpis + krátký úvod + výhody jako štítky s ikonou (dřív samostatné karty pod bannerem) */
const rentHero=(min,extra)=>{const R=PG.pujcovna;return `<section class="phero2 rhero"><picture><img src="./assets/m/s-stavba.webp?v=${AV}" alt="" fetchpriority="high"></picture><div class="w2"><p class="eyebrow2">Půjčovna Olomouc · již 30 let</p><h1>Půjčovna stavebních strojů</h1><p>Nové a pravidelně servisované stroje renomovaných značek. ${R.hours} · ${R.phones.map(tel).join(', ')}</p>`+
 `<ul class="rhero-usp">${[['star',`od <b>${min} Kč</b>/den`],['check','<b>−10 %</b> od 4 dnů · <b>−15 %</b> nad 10 dnů'],['shield','<b>nové a servisované</b> stroje'],['truck','<b>doprava</b> na stavbu po dohodě'],...(extra||[])].map(([i,t])=>`<li>${icon(i)}<span>${t}</span></li>`).join('')}</ul></div></section>`;};
const hero2=(img_,eb,t,lead,chips)=>`<section class="phero2"><picture><img src="./assets/m/${img_}.webp?v=${AV}" alt="" fetchpriority="high"></picture><div class="w2"><p class="eyebrow2">${eb}</p><h1>${t}</h1><p>${lead}</p>${chips?`<ul class="phero2-chips">${chips.map(c=>`<li>${c}</li>`).join('')}</ul>`:''}</div></section>`;
const crumb2=t=>`<nav class="crumbs2 w2" aria-label="Drobečková navigace"><a href="#home">Úvod</a><span>/</span><b>${t}</b></nav>`;
const P2={
 servis(){const S=PG.servis;return `${hero2('s-servis','Servisní středisko Olomouc','Servis stavebních strojů',S.lead,['Autorizovaný servis','15 % sleva na pozáruční práce','Doprava do servisu'])}${crumb2('Servis')}
 <section class="w2 sec2 pg2"><div class="pg2-head"><h2>Servisujeme stroje značek</h2>${logos(S.brands.flatMap(brandsIn),'lgs-big')}<ul class="tags2">${S.brands.filter(b=>!brandsIn(b).length).map(b=>`<li>${b}</li>`).join('')}</ul><p class="muted">${S.center}</p></div>
 <div class="cards2">${S.points.map(([t,s],i)=>`<article class="card2">${icon(['check','truck','pin','shield','wrench','star'][i])}<h3>${t}</h3><p>${s}</p></article>`).join('')}</div></section>
 <section class="w2 sec2 pg2-split"><div class="box2c"><p class="eyebrow2">Objednání servisu</p><h2>Servisní středisko Olomouc</h2><p>${S.address}</p><ul class="phones2">${S.contact.map(([l,v])=>`<li><span>${l}</span>${l==='E-mail'?`<a href="mailto:${v}">${v}</a>`:tel(v)}</li>`).join('')}</ul><p class="muted">${PG.contacts.hours}</p><a class="btn ghost" href="${mapUrl(S.address)}" target="_blank" rel="noopener">${icon('pin')} Navigovat</a></div>
 ${contactForm('form2b',['Oprava stroje','Pravidelná servisní prohlídka','Elektrorevize','Náhradní díly','Doprava stroje do servisu'])}</section>`;},
 pujcovna(){const R=PG.pujcovna;const all=rentAll();const min=Math.min(...all.map(x=>x.rate));return `${rentHero(min)}${crumb2('Půjčovna')}
 <section class="w2 sec2 rent2"><div class="rent2-main"><div class="rent2-bar"><h2>Ceník půjčovny</h2><span class="muted">Ceny bez DPH · aktualizace ${R.updated}</span></div>
  <div class="rent2-tools"><div class="pills2" role="group" aria-label="Kategorie"><button type="button" class="on" data-rcat="">Vše</button>${R.cats.map(c=>`<button type="button" data-rcat="${c.id}">${c.name}</button>`).join('')}</div><label class="rent2-search">${icon('search')}<input type="search" placeholder="Hledat stroj…" data-rsearch aria-label="Hledat v ceníku"></label></div>
  ${R.cats.map(c=>`<section class="rg2" data-rgroup="${c.id}"><header>${c.img?img(c.img,''):''}<div><h3>${c.name}</h3><small>${c.full}</small></div>${logos(c.items.flatMap(it=>brandsIn(it[0]+' '+it[1]).slice(0,1)),'lgs-sm lgs-end')}</header>
  <div class="rt2"><table><thead><tr><th>Stroj</th><th>1–3 dny</th><th>4–10 dní <em>−10 %</em></th><th>nad 10 dní <em>−15 %</em></th><th>Záloha</th><th></th></tr></thead><tbody>
  ${c.items.map(it=>{const p=isPriced(it),r=num(it[2]);return `<tr data-ritem="${esc(it[0]+' '+it[1])}" ${it[4]?`data-rimg="${it[4]}" data-rname="${esc(it[0])}"`:''}><td><div class="rt2-m"><span class="rt2-th">${rimg(it[4],it[0])}</span><div>${logos(brandsIn(it[0]+' '+it[1]).slice(0,1),'lgs-sm lgs-row')}<b>${it[0]}</b><small>${it[1]}</small></div></div></td>${p?`<td><strong>${kc(r)}</strong><small>za den${/\//.test(it[2])?' · se stojanem '+kc(num(it[2].split('/')[1])):''}</small></td><td>${kc(Math.round(r*.9))}</td><td>${kc(Math.round(r*.85))}</td><td>${it[3]?kc(num(it[3])):'—'}</td><td><button class="btn ghost sm" type="button" data-rc-pick="${esc(it[0])}">Spočítat</button></td>`:`<td colspan="5" class="muted">${it[2]}</td>`}</tr>`}).join('')}</tbody></table></div></section>`).join('')}</div>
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
 ${c.items.map(it=>{const p=isPriced(it),r=num(it[2]);return `<tr ${it[4]?`data-rimg="${it[4]}" data-rname="${esc(it[0])}"`:''}><td class="wr"><div class="rt1-m"><span class="rt1-th">${rimg(it[4],it[0])}</span><div>${logos(brandsIn(it[0]+' '+it[1]).slice(0,1),'lgs-sm lgs-row')}<b>${it[0]}</b><small>${it[1]}</small></div></div></td>${p?`<td><b>${it[2]} Kč</b></td><td>${kc(Math.round(r*.9))}</td><td>${kc(Math.round(r*.85))}</td><td>${it[3]?it[3]+' Kč':'—'}</td><td><button class="btn ghost sm" type="button" data-rc-pick="${esc(it[0])}">Spočítat</button></td>`:`<td colspan="5" class="muted wr">${it[2]}</td>`}</tr>`}).join('')}</tbody></table></div></section>`).join('')}</div></div>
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


/* =================== PŮJČOVNA – VARIANTA B (jen verze 2): katalog strojů + detail s kalendářem a rezervací, styl dek.cz =================== */
const RENTV=()=>read('manek-rent','a');
const RITEMS=()=>PG.pujcovna.cats.flatMap(c=>c.items.map(it=>({id:it[4]||bnorm(it[0]).slice(0,48),cat:c,name:it[0],desc:it[1],priced:isPriced(it),rate:num(it[2]),rate2:/\//.test(it[2])?num(it[2].split('/')[1]):0,raw:it[2],dep:num(it[3]),img:it[4]||null,brands:brandsIn(it[0]+' '+it[1]).slice(0,1)})));
const RF={cat:'',brand:'',q:'',sort:''};
const rcard=m=>`<article class="rcard"><a class="rcard-img" href="#page/stroj-${m.id}">${rimg(m.img,m.name)}${logos(m.brands,'lgs-tr lgs-sm')}</a><div class="rcard-b"><small>${m.cat.name}</small><h3><a href="#page/stroj-${m.id}">${m.name}</a></h3><p>${m.desc}</p>
 <div class="rcard-f">${m.priced?`<span><em>od</em> <strong>${kc(Math.round(m.rate*.85))}</strong><em>/ den</em><small>1–3 dny ${kc(m.rate)} · bez DPH</small></span>`:`<span><small>${m.raw}</small></span>`}<a class="btn primary sm" href="#page/stroj-${m.id}">Rezervovat</a></div></div></article>`;
function rentList(){let L=RITEMS().filter(m=>(!RF.cat||m.cat.id===RF.cat)&&(!RF.brand||m.brands.includes(RF.brand))&&(!RF.q||norm(m.name+' '+m.desc).includes(norm(RF.q))));
 if(RF.sort==='asc')L=L.sort((a,b)=>(a.priced?a.rate:1e9)-(b.priced?b.rate:1e9));if(RF.sort==='desc')L=L.sort((a,b)=>b.rate-a.rate);return L;}
const rentGrid=()=>{const L=rentList();return L.length?L.map(rcard).join(''):`<div class="empty2"><b>Žádný stroj neodpovídá filtru</b><button class="btn ghost sm" type="button" data-rf-reset>Zrušit filtry</button></div>`;};
function rentCatalog(){const R=PG.pujcovna;const all=RITEMS();const brands=[...new Set(all.flatMap(m=>m.brands))];
 return `${rentHero(Math.min(...all.filter(m=>m.priced).map(m=>m.rate)),[['arrow','<b>rezervace online</b> s kalendářem']])}${crumb2('Půjčovna')}
 <section class="w2 sec2 rcat"><aside class="rcat-f" aria-label="Filtry"><h2>Kategorie</h2><ul class="rcat-cats"><li><button type="button" data-rf-cat="" class="${RF.cat?'':'on'}">Všechny stroje <small>${all.length}</small></button></li>${R.cats.map(c=>`<li><button type="button" data-rf-cat="${c.id}" class="${RF.cat===c.id?'on':''}">${c.img?img(c.img,''):''}<span>${c.name}</span><small>${c.items.length}</small></button></li>`).join('')}</ul>
  <h2>Značka</h2><div class="rcat-brands">${brands.map(b=>`<button type="button" data-rf-brand="${b}" class="${RF.brand===b?'on':''}" aria-pressed="${RF.brand===b}">${logos([b],'lgs-sm')}</button>`).join('')}</div>
  <div class="box2c rcat-help"><h3>Poradíme s výběrem</h3><p>${R.phones.map(tel).join('<br>')}</p><p class="muted">${R.hours}</p></div></aside>
 <div class="rcat-main"><div class="rcat-bar"><label class="rent2-search">${icon('search')}<input type="search" placeholder="Hledat stroj…" value="${esc(RF.q)}" data-rf-q aria-label="Hledat stroj"></label><span class="muted" data-rf-count>${rentList().length} strojů</span><label class="rcat-sort">Řadit <select data-rf-sort><option value="">doporučené</option><option value="asc" ${RF.sort==='asc'?'selected':''}>od nejlevnějšího</option><option value="desc" ${RF.sort==='desc'?'selected':''}>od nejdražšího</option></select></label></div>
  <div class="rgrid" data-rgrid>${rentGrid()}</div>
  <div class="note2b">${icon('star')} ${R.regulars} Ceny jsou bez DPH, aktualizace ${R.updated}.</div></div></section>`;}
const rentRefresh=()=>{const g=$('[data-rgrid]');if(!g)return;g.innerHTML=rentGrid();const c=$('[data-rf-count]');if(c)c.textContent=rentList().length+' strojů';
 $$('[data-rf-cat]').forEach(b=>b.classList.toggle('on',b.dataset.rfCat===RF.cat));$$('[data-rf-brand]').forEach(b=>{b.classList.toggle('on',b.dataset.rfBrand===RF.brand);b.setAttribute('aria-pressed',b.dataset.rfBrand===RF.brand);});};
document.addEventListener('click',e=>{const c=e.target.closest('[data-rf-cat]');if(c){RF.cat=c.dataset.rfCat;rentRefresh();return;}
 const b=e.target.closest('[data-rf-brand]');if(b){RF.brand=RF.brand===b.dataset.rfBrand?'':b.dataset.rfBrand;rentRefresh();return;}
 if(e.target.closest('[data-rf-reset]')){Object.assign(RF,{cat:'',brand:'',q:''});const q=$('[data-rf-q]');if(q)q.value='';rentRefresh();}});
document.addEventListener('input',e=>{if(e.target.matches('[data-rf-q]')){RF.q=e.target.value;rentRefresh();}});
document.addEventListener('change',e=>{if(e.target.matches('[data-rf-sort]')){RF.sort=e.target.value;rentRefresh();}});

/* ---- detail stroje s kalendářem ---- */
const RB={id:'',from:null,to:null,mo:null,step:1,delivery:false};
const d0=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x;};
const dkey=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const dfmt=d=>d.toLocaleDateString('cs-CZ',{weekday:'short',day:'numeric',month:'numeric'});
const isWork=d=>d.getDay()>0&&d.getDay()<6;
const MONTHS=['leden','únor','březen','duben','květen','červen','červenec','srpen','září','říjen','listopad','prosinec'];
function calMonth(y,m){const first=new Date(y,m,1),today=d0(new Date());const off=(first.getDay()+6)%7;const n=new Date(y,m+1,0).getDate();let h='';
 for(let i=0;i<off;i++)h+='<span></span>';
 for(let d=1;d<=n;d++){const dt=new Date(y,m,d),past=dt<today,work=isWork(dt);const f=RB.from&&+dt===+RB.from,t=RB.to&&+dt===+RB.to,inR=RB.from&&RB.to&&dt>RB.from&&dt<RB.to;
  h+=`<button type="button" data-day="${dkey(dt)}" class="${f?'from':''} ${t?'to':''} ${inR?'in':''} ${work?'':'we'}" ${past||(!work&&!(RB.from&&!RB.to&&dt>RB.from))?'disabled':''} aria-label="${dt.toLocaleDateString('cs-CZ')}${work?'':' (víkend)'}" aria-pressed="${f||t}">${d}</button>`;}
 return `<div class="cal-m"><b>${MONTHS[m]} ${y}</b><div class="cal-w">${['Po','Út','St','Čt','Pá','So','Ne'].map(x=>`<span>${x}</span>`).join('')}</div><div class="cal-d">${h}</div></div>`;}
const rbDays=()=>RB.from&&RB.to?Math.round((RB.to-RB.from)/864e5)+1:0;
function rbBox(m){const today=d0(new Date());if(!RB.mo)RB.mo=new Date(today.getFullYear(),today.getMonth(),1);const y=RB.mo.getFullYear(),mo=RB.mo.getMonth();const n=rbDays(),p=disc(n),base=m.rate*n,tot=Math.round(base*(1-p));
 if(RB.step===3)return `<div class="rb-done">${icon('check')}<h3>Rezervace odeslána</h3><p><b>${m.name}</b><br>${dfmt(RB.from)} – ${dfmt(RB.to)} · ${n} ${n<5?'dny':'dní'}</p><p class="muted">V ukázce se rezervace nikam neodesílá. V ostré verzi přijde potvrzení e-mailem a půjčovna termín potvrdí telefonicky.</p><button class="btn ghost sm" type="button" data-rb-reset>Nová rezervace</button></div>`;
 if(RB.step===2)return `<form class="rb-form" data-rb-form><button type="button" class="text2 rb-back" data-rb-step="1">${icon('chev')} Zpět na termín</button><h3>Kontaktní údaje</h3><p class="rb-sum-mini"><b>${m.name}</b><br>${dfmt(RB.from)} – ${dfmt(RB.to)} · ${n} ${n<5?'dny':'dní'} · <b>${kc(tot)}</b> bez DPH</p>
  <label class="field">Jméno a příjmení<input required autocomplete="name"></label><label class="field">Telefon<input required type="tel" autocomplete="tel"></label><label class="field">E-mail<input required type="email" autocomplete="email"></label><label class="field">Firma / IČO (nepovinné)<input></label>${RB.delivery?'<label class="field">Adresa stavby pro dopravu<input required></label>':''}<label class="field">Poznámka<textarea rows="2"></textarea></label>
  <label class="checkline"><input type="checkbox" required> Souhlasím s podmínkami zápůjčky</label><button class="btn primary block">Odeslat rezervaci ${icon('arrow')}</button></form>`;
 return `<div class="rb-cal"><div class="rb-cal-h"><button type="button" data-cal-nav="-1" aria-label="Předchozí měsíc" ${y===today.getFullYear()&&mo===today.getMonth()?'disabled':''}>${icon('chev')}</button><span>${RB.from&&!RB.to?'Vyberte den vrácení':RB.from&&RB.to?'Termín vybrán · kliknutím změníte':'Vyberte den vyzvednutí'}</span><button type="button" data-cal-nav="1" aria-label="Další měsíc">${icon('chev')}</button></div>
  <div class="rb-months">${calMonth(y,mo)}${calMonth(mo===11?y+1:y,(mo+1)%12)}</div><p class="rb-hint">${icon('check')} Vyzvednutí a vrácení v pracovní dny ${PG.pujcovna.hours.replace('Po–Pá ','')} · ${PG.pujcovna.address}</p></div>
 <div class="rb-sum">${n?`<div><span>Termín</span><b>${dfmt(RB.from)} – ${dfmt(RB.to)}</b></div><div><span>${n} ${n<5?'dny':'dní'} × ${kc(m.rate)}</span><span>${kc(base)}</span></div>${p?`<div class="ok"><span>Sleva ${p*100} %</span><span>−${kc(base-tot)}</span></div>`:`<div class="muted"><span>Od 4 dnů sleva 10 %, nad 10 dnů 15 %</span><span></span></div>`}<div class="rb-tot"><span>Celkem bez DPH</span><b>${kc(tot)}</b></div><div class="muted"><span>s DPH</span><span>${kc(vat(tot))}</span></div>`:`<div class="muted rb-empty"><span>Vyberte v kalendáři termín vyzvednutí a vrácení.</span></div>`}
  <div><span>Vratná záloha</span><span>${m.dep?kc(m.dep):'—'}</span></div><label class="checkline"><input type="checkbox" data-rb-delivery ${RB.delivery?'checked':''}> Doprava na stavbu (cena po dohodě)</label>
  <button class="btn primary block" type="button" data-rb-step="2" ${n?'':'disabled'}>Pokračovat k rezervaci ${icon('arrow')}</button><p class="rb-note">Dostupnost termínu vám potvrdíme telefonicky nebo e-mailem. Stálým zákazníkům půjčujeme bez zálohy.</p></div>`;}
function rentDetail(id){const m=RITEMS().find(x=>x.id===id);if(!m)return P2.pujcovna();if(RB.id!==id)Object.assign(RB,{id,from:null,to:null,mo:null,step:1,delivery:false});
 const same=RITEMS().filter(x=>x.cat===m.cat&&x.id!==id).slice(0,4);
 return `<div class="w2">${`<nav class="crumbs2" aria-label="Drobečková navigace"><a href="#home">Úvod</a><span>/</span><a href="#page/pujcovna">Půjčovna</a><span>/</span><a href="#page/pujcovna" data-rf-go="${m.cat.id}">${m.cat.name}</a><span>/</span><b>${esc(m.name)}</b></nav>`}
 <section class="rdet"><div class="rdet-l"><div class="rdet-img">${rimg(m.img,m.name)}<span class="rdet-flag">K zapůjčení · Olomouc</span></div>
  <div class="rdet-info">${logos(m.brands)}<h1>${m.name}</h1><p class="rdet-desc">${m.desc}</p>
  ${m.priced?`<table class="rdet-price"><thead><tr><th>1–3 dny</th><th>4–10 dní <em>−10 %</em></th><th>nad 10 dní <em>−15 %</em></th><th>Záloha</th></tr></thead><tbody><tr><td><b>${kc(m.rate)}</b></td><td><b>${kc(Math.round(m.rate*.9))}</b></td><td><b>${kc(Math.round(m.rate*.85))}</b></td><td>${m.dep?kc(m.dep):'—'}</td></tr></tbody></table><p class="muted rdet-small">Cena za den bez DPH.${m.rate2?' Se stojanem '+kc(m.rate2)+' za den.':''} Víkendová zápůjčka 1,5násobek denního nájmu.</p>`:`<p class="note2b">${m.raw}</p>`}
  <h2>Podmínky zápůjčky</h2><ul class="feat2">${PG.pujcovna.rules.slice(1).map(t=>`<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul></div></div>
  <aside class="rdet-book" id="rb-box" data-rb="${m.id}">${m.priced?rbBox(m):`<div class="rb-sum"><h3>Zápůjčka na dotaz</h3><p>${m.raw}</p><a class="btn primary block" href="tel:${PG.pujcovna.phones[0].replace(/\s/g,'')}">${icon('phone')} ${PG.pujcovna.phones[0]}</a></div>`}</aside></section>
 ${same.length?`<section class="sec2"><h2 class="h2b">Další stroje v kategorii ${m.cat.name}</h2><div class="rgrid four">${same.map(rcard).join('')}</div></section>`:''}</div>`;}
const rbDraw=()=>{const box=$('#rb-box');if(!box)return;const m=RITEMS().find(x=>x.id===box.dataset.rb);if(m&&m.priced)box.innerHTML=rbBox(m);};
const parseKey=k=>{const [y,mo,d]=k.split('-').map(Number);return new Date(y,mo-1,d);};
document.addEventListener('click',e=>{if(!$('#rb-box'))return;
 const d=e.target.closest('[data-day]');if(d){const dt=parseKey(d.dataset.day);if(!RB.from||RB.to||dt<RB.from){if(!isWork(dt))return;RB.from=dt;RB.to=null;}else{if(!isWork(dt))return;RB.to=dt;}rbDraw();return;}
 const n=e.target.closest('[data-cal-nav]');if(n){RB.mo=new Date(RB.mo.getFullYear(),RB.mo.getMonth()+Number(n.dataset.calNav),1);rbDraw();return;}
 const s=e.target.closest('[data-rb-step]');if(s){RB.step=Number(s.dataset.rbStep);rbDraw();$('#rb-box').scrollIntoView({behavior:'smooth',block:'nearest'});return;}
 if(e.target.closest('[data-rb-reset]')){Object.assign(RB,{from:null,to:null,step:1});rbDraw();}});
document.addEventListener('click',e=>{const g=e.target.closest('[data-rf-go]');if(g)RF.cat=g.dataset.rfGo;});
document.addEventListener('change',e=>{if(e.target.matches('[data-rb-delivery]')){RB.delivery=e.target.checked;}});
document.addEventListener('submit',e=>{if(!e.target.matches('[data-rb-form]'))return;e.preventDefault();if(!e.target.checkValidity()){e.target.reportValidity();return;}RB.step=3;rbDraw();},true);

/* přepínač variant půjčovny (vlevo dole, jen verze 2 na stránkách půjčovny) */
function rentSwitch(R,on){let s=$('#rent-switch');const show=on&&R.r==='page'&&(R.id==='pujcovna'||String(R.id).startsWith('stroj-'));if(!show){if(s)s.hidden=true;return;}
 if(!s){s=document.createElement('div');s.id='rent-switch';document.body.appendChild(s);s.addEventListener('click',e=>{const b=e.target.closest('[data-rentv]');if(!b)return;save('manek-rent',b.dataset.rentv);if(b.dataset.rentv==='a'&&location.hash.startsWith('#page/stroj-'))location.hash='#page/pujcovna';else render(false);});}
 const v=RENTV();s.hidden=false;s.innerHTML='<span>Půjčovna</span>'+[['a','A','ceník s kalkulačkou'],['b','B','katalog s rezervací']].map(([k,t,sub])=>`<button type="button" data-rentv="${k}" class="${v===k?'on':''}" aria-pressed="${v===k}"><b>${t}</b><small>${sub}</small></button>`).join('');}
P2.pujcovnaA=P2.pujcovna;P2.pujcovna=()=>RENTV()==='b'?rentCatalog():P2.pujcovnaA();

/* napojení do obou verzí */
const wrap=(V,P,v2)=>{const base=V.page,baseAfter=V.after;V.page=id=>id.startsWith('clanek-')?P.clanek(id.slice(7)):id.startsWith('stroj-')?(v2?rentDetail(id.slice(6)):P.pujcovna()):P[id]?P[id]():base(id);V.after=R=>{baseAfter&&baseAfter(R);afterPages();rentSwitch(R,v2);};};
wrap(VIEWS['1'],P1,false);wrap(VIEWS['2'],P2,true);
})();
