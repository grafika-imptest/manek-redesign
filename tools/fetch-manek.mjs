// Stáhne obrázky z manek.cz do dist/assets/m (WebP) a dist/assets/brand (PNG beze změny).
//   node tools/fetch-manek.mjs
import {createRequire} from 'node:module';
import {mkdirSync,writeFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const require=createRequire(new URL('../package.json',import.meta.url));
let sharp;try{sharp=require('sharp')}catch{sharp=createRequire('C:/Users/Omen/Documents/claude/braveshop-redesign/package.json')('sharp')}
const U='https://www.manek.cz/www/';
const OUT=new URL('../dist/assets/',import.meta.url);
mkdirSync(new URL('m/',OUT),{recursive:true});mkdirSync(new URL('brand/',OUT),{recursive:true});

// název → cesta na manek.cz
const photos={
 // megamenu Prodej
 'mm-kotouce':'upload/menuitems/images/medium/20250623095726810.jpg',
 'mm-korunky':'upload/menuitems/images/medium/2025062309591848.jpg',
 'mm-pily-obklady':'upload/menuitems/images/medium/20250616122800195.jpg',
 'mm-stolove-pily':'upload/menuitems/images/medium/20250616123838386.jpg',
 'mm-stolove-husqvarna':'upload/menuitems/images/medium/20250616124114115.jpg',
 'mm-rezace-norton':'upload/menuitems/images/medium/20250616124634334.jpg',
 'mm-rezace-husqvarna':'upload/menuitems/images/medium/20260424094304637.jpg',
 'mm-rozbrusovaci':'upload/menuitems/images/medium/20250616125916386.jpg',
 'mm-jadrove':'upload/menuitems/images/medium/20250616010143509.jpg',
 'mm-pechy':'upload/menuitems/images/medium/2025061601095655.jpg',
 'mm-valce':'upload/menuitems/images/medium/20250616012404783.jpg',
 'mm-vibratory':'upload/menuitems/images/medium/20250616013020507.jpg',
 'mm-listy':'upload/menuitems/images/medium/20250616013259844.jpg',
 'mm-kompresory':'upload/menuitems/images/medium/202506160136540.jpg',
 'mm-generatory':'upload/menuitems/images/medium/20250616013906799.jpg',
 'mm-hydr-naradi':'upload/menuitems/images/medium/202506160143499.jpg',
 'mm-agregaty':'upload/menuitems/images/medium/20250616015005607.jpg',
 'mm-odvlhcovace':'upload/menuitems/images/medium/20250616015648668.jpg',
 'mm-desky':'upload/menuitems/images/medium/20260216010408231.jpg',
 'mm-topidla':'upload/menuitems/images/medium/20250616024936257.jpg',
 'mm-rakety':'upload/menuitems/images/medium/20250616015850590.jpg',
 // vibrační pěchy
 'p-lt5005':'upload/products/frontimages/20200109103648762.jpg',
 'p-lt6005-9':'upload/products/frontimages/20200401075353722.webp',
 'p-lt6005-11':'upload/products/frontimages/20200109103707135.webp',
 'p-lt8005':'upload/products/frontimages/20200109103717730.webp',
 'p-lx90':'upload/products/frontimages/20200109103725593.webp',
 'p-patka':'upload/products/frontimages/202407121009185.webp',
 // galerie LT 5005i
 ...Object.fromEntries(['20200109103649849','20200109103650961','20200109103651915','20200109103652849','20200109103653513','20200109103654861','2020010910365618','20200109103656355'].map((n,i)=>['g-lt5005-'+(i+1),'upload/products/images/'+n+'.jpg'])),
 // diamantové kotouče
 'k-pro-universal-laser':'upload/categories/frontimages/20220729123039139.jpg',
 'k-extreme-universal-laser':'upload/categories/frontimages/20180514024755983.jpg',
 'k-pro-universal-silencio':'upload/categories/frontimages/20190108083030652.png',
 'k-extreme-silencio':'upload/categories/frontimages/20180514024755876.jpg',
 'k-extreme-universal-turbo':'upload/categories/frontimages/20180514024756256.jpg',
 'k-extreme-granite':'upload/categories/frontimages/20230913025212369.jpg',
 'k-pro-granite-turbo':'upload/categories/frontimages/20180514024756515.jpg',
 'k-pro-marmo':'upload/categories/frontimages/20180514024756762.jpg',
 // elektrocentrály Honda
 'e-sp3h':'upload/products/frontimages/20261029082335131.jpg',
 'e-sp3h-avr':'upload/products/frontimages/20261029082503120.jpg',
 'e-ec3000':'upload/products/frontimages/20220421124010243.png',
 'e-ec3000-avr':'upload/products/frontimages/20220421124434785.png',
 'e-ec4000':'upload/products/frontimages/2022042102343356.png',
 'e-ec6000':'upload/products/frontimages/20220421034108616.png',
 'e-eu10i':'upload/products/frontimages/2020010910262793.jpg',
 'e-eu22it':'upload/products/frontimages/20200109102630298.jpg',
 'e-eu32i':'upload/products/frontimages/20221216024541121.jpg',
};
const brand={
 'logo':'frontend/images/logo.png',
 'b-norton':'upload/categories/images/20180612034800381.png',
 'b-husqvarna':'upload/categories/images/20180612035223369.png',
 'b-honda':'upload/categories/images/20190718054326490.png',
 'b-medved':'upload/categories/images/20180612035117542.png',
 'b-atlas':'upload/categories/images/20190114120953181.png',
 'b-master':'upload/categories/images/20180612035327483.png',
 'b-terma':'upload/categories/images/20191223123257872.png',
 'heureka':'frontend/images/heureka/logo.png',
 'google':'frontend/images/hodnoceni/google.png',
 'essox':'frontend/images/essox.png',
 ...Object.fromEntries([1,2,3,4,6,7,9].map(n=>['strip-'+n,'frontend/images/logs/logotest'+n+'.png'])),
 'nav-prodej':'upload/menuitems/images/20230215030718518.png',
 'nav-servis':'upload/menuitems/images/20230215030749650.png',
 'nav-pujcovna':'upload/menuitems/images/20230215030759810.png',
 'nav-pouzite':'upload/menuitems/images/20230215030813749.png',
 'nav-sluzby':'upload/menuitems/images/20230215030831869.png',
 'nav-clanky':'upload/menuitems/images/20230215030844149.png',
 'nav-kontakt':'upload/menuitems/images/2023021503085824.png',
 'map':'frontend/images/footer/map.png',
 'map-hover':'frontend/images/footer/map-hover.png',
 ...Object.fromEntries([1,2,3,4,5].map(n=>['card-'+n,'frontend/images/footer/card'+n+'.png'])),
 'fb':'frontend/images/footer/facebook.svg',
 'yt':'frontend/images/footer/youtube.svg',
 'pay-cards':'frontend/images/footer/card1.png',
 'overeno':'frontend/images/heureka/starFull.png',
};
async function get(p){const r=await fetch(U+p,{headers:{'User-Agent':'Mozilla/5.0 (prototyp)'}});if(!r.ok)throw new Error(r.status+' '+p);return Buffer.from(await r.arrayBuffer());}
let ok=0,bad=[];
for(const [n,p] of Object.entries(photos)){const f=new URL('m/'+n+'.webp',OUT);if(existsSync(f)){ok++;continue}
 try{const b=await get(p);await sharp(b).resize({width:1200,height:1200,fit:'inside',withoutEnlargement:true}).flatten({background:'#ffffff'}).webp({quality:82}).toFile(fileURLToPath(f));ok++}catch(e){bad.push(n+': '+e.message)}}
for(const [n,p] of Object.entries(brand)){const ext=p.split('.').pop();const f=new URL('brand/'+n+'.'+ext,OUT);if(existsSync(f)){ok++;continue}
 try{writeFileSync(f,await get(p));ok++}catch(e){bad.push(n+': '+e.message)}}
console.log('ok',ok,'chyby',bad.length);bad.forEach(b=>console.log(' ',b));
