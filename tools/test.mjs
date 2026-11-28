// Funkční test obou verzí prototypu (Edge přes playwright-core).
//   npm start   (v jiném terminálu)   →   npm test
import {createRequire} from 'node:module';
const require=createRequire(new URL('../package.json',import.meta.url));
let pwRequire=require;try{require.resolve('playwright-core')}catch{pwRequire=createRequire('C:/Users/Omen/Documents/claude/braveshop-redesign/package.json')}
const {chromium}=pwRequire('playwright-core');
const B=process.env.B||'http://127.0.0.1:5380/';
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||'msedge',headless:true});
let ok=0,bad=0;const errs=[];
async function run(name,fn,mobile=false){const ctx=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:900},isMobile:mobile,hasTouch:mobile});const p=await ctx.newPage();
 p.on('pageerror',e=>errs.push(name+': '+e.message));try{await fn(p);ok++;console.log('✓',name)}catch(e){bad++;console.log('✗',name,'—',e.message.split('\n')[0])}await ctx.close();}
const check=(c,m)=>{if(!c)throw new Error(m)};
const go=async(p,v,h='#home')=>{await p.goto(`${B}?v=${v}${h}`);await p.waitForTimeout(400);};
for(const v of ['1','2']){
 await run(`v${v}: výpis vibračních pěchů`,async p=>{await go(p,v,'#c/vibracni-pechy');check(await p.locator(v==='1'?'.row1':'.r2').count()===7,'počet řádků')});
 await run(`v${v}: detail a košík`,async p=>{await go(p,v,'#p/lt5005');check((await p.textContent('h1')).includes('LT 5005i'),'h1');await p.click('[data-add="p:lt5005"]');await p.waitForTimeout(300);check(await p.evaluate(()=>cartCount())===1,'košík')});
 await run(`v${v}: konfigurátor kotoučů`,async p=>{await go(p,v,'#c/kotouce-stolove');await p.click('[data-cfg-open] >> nth=0');await p.click('[data-cfg="machine"][data-val="stolova"]');await p.waitForTimeout(350);await p.click('[data-cfg="material"][data-val="zula"]');await p.waitForTimeout(350);await p.click('[data-cfg="diameter"][data-val="350"]');await p.waitForTimeout(450);
  const n=await p.locator('.cfg-res').count();check(n>0,'žádné výsledky');await p.click('.cfg-res [data-add]');await p.waitForTimeout(200);check(await p.evaluate(()=>cartCount())===1,'do košíku z konfigurátoru')});
 await run(`v${v}: objednávka ve 2 krocích`,async p=>{await go(p,v,'#p/eu22it');await p.click('[data-add="p:eu22it"]');await p.goto(`${B}?v=${v}#objednavka`);await p.waitForTimeout(400);
  await p.check('input[name=ship][value=brno]');await p.waitForTimeout(300);await p.fill('[name=name]','Jan Test');await p.fill('[name=phone]','777111222');await p.fill('[name=email]','jan@example.com');
  await p.check('form[data-order] input[type=checkbox][required]');await p.click('form[data-order] button[type=submit]');await p.waitForTimeout(400);check(p.url().includes('#hotovo'),'nedokončeno')});
 await run(`v${v}: hledání`,async p=>{await go(p,v);await p.fill('[data-search] >> nth=0','pěch');await p.waitForTimeout(200);check(await p.locator('.sr-item').count()>0,'našeptávač')});
 await run(`v${v}: mobil bez přetečení`,async p=>{for(const h of ['#home','#c/vibracni-pechy','#c/kotouce-stolove','#p/lt5005','#kosik']){await go(p,v,h);const w=await p.evaluate(()=>document.documentElement.scrollWidth);check(w<=390,h+' šířka '+w)}},true);}
await run('v2: úvodní banner B – carousel akcí',async p=>{await go(p,'2');await p.click('[data-hero="b"]');await p.waitForTimeout(400);check(await p.locator('.promo2-s').count()===5,'snímky');await p.click('[data-ptab="1"]');await p.waitForTimeout(300);check((await p.textContent('.promo2-s.on h2')).includes('NORTON'),'záložka');await p.click('[data-pnav="1"]');await p.waitForTimeout(300);check((await p.textContent('.promo2-s.on h2')).includes('2027'),'šipka')});
await run('v2: banner B na mobilu',async p=>{await go(p,'2');await p.evaluate(()=>{localStorage.setItem('manek-hero','"b"')});await p.reload();await p.waitForTimeout(500);check(await p.locator('.promo2').count()===1,'carousel');const w=await p.evaluate(()=>document.documentElement.scrollWidth);check(w<=390,'šířka '+w)},true);
for(const v of ['1','2'])await run(`v${v}: půjčovna – ceník a kalkulačka`,async p=>{await go(p,v,'#page/pujcovna');check(await p.locator('[data-rc-pick]').count()>40,'ceník');await p.locator('[data-rc-pick]').nth(2).click();await p.waitForTimeout(300);await p.locator('[data-rc-d]').fill('12');await p.waitForTimeout(200);const t=await p.textContent('[data-rc-out]');check(t.includes('Sleva 15 %'),'sleva 15 %');check((await p.inputValue('[data-rez-d]')).includes('12'),'předvyplnění rezervace')});
await run('v2: půjčovna – filtr a hledání',async p=>{await go(p,'2','#page/pujcovna');await p.click('[data-rcat="r3"]');await p.waitForTimeout(200);check(await p.locator('[data-rgroup]:visible').count()===1,'filtr kategorie');await p.click('[data-rcat=""]');await p.fill('[data-rsearch]','honda');await p.waitForTimeout(200);const n=await p.locator('[data-ritem]:visible').count();check(n>0&&n<47,'hledání '+n)});
for(const v of ['1','2'])await run(`v${v}: O nás v menu a stránka`,async p=>{await go(p,v);await p.click('a[data-nav="o-nas"]');await p.waitForTimeout(400);check((await p.textContent('#main h1')).includes(v==='1'?'O společnosti':'O nás'),'nadpis');check(await p.locator('#main img[alt="Husqvarna"]').count()===1,'loga značek')});
for(const h of ['#page/pujcovna','#page/kontakt','#page/o-nas','#page/clanky'])await run(`v2: ${h} na mobilu`,async p=>{await go(p,'2',h);const w=await p.evaluate(()=>document.documentElement.scrollWidth);check(w<=390,'šířka '+w)},true);
for(const v of ['1','2'])await run(`v${v}: detail článku z výpisu`,async p=>{await go(p,v,'#page/clanky');await p.locator('a[href^="#page/clanek-"]').first().click();await p.waitForTimeout(500);check(p.url().includes('#page/clanek-'),'odkaz');check((await p.locator(v==='1'?'.art1d-body p':'.art2d-body p').count())>5,'text článku');check(await p.locator('a[href^="#page/clanek-"]').count()>=3,'další články')});
await run('v2: detail článku na mobilu',async p=>{await go(p,'2','#page/clanek-jak-vybrat-prumyslove-topidlo');const w=await p.evaluate(()=>document.documentElement.scrollWidth);check(w<=390,'šířka '+w)},true);
await run('patička: mapa ČR+SR a platby',async p=>{await go(p,'2');check(await p.locator('.dv-map img[src*="czsk"]').count()===2,'mapa');check(await p.locator('.pay2 img').count()===4,'platby')});
await run('přepínač verzí',async p=>{await go(p,'1');await p.click('[data-ver="2"]');await p.waitForTimeout(300);check(await p.locator('.h2').count()===1,'verze 2 se nenačetla')});
await browser.close();
if(errs.length)console.log('Chyby v konzoli:\n '+errs.join('\n '));
console.log(`\n${ok} ok, ${bad} chyb`);process.exit(bad||errs.length?1:0);
