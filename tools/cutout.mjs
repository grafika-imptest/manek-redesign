// Odstraní bílé pozadí produktových fotek (flood fill od okrajů → průhlednost) a ořízne je na obsah.
// Bílé části samotného produktu zůstanou, protože se nedotýkají okraje přes bílou plochu.
//   node tools/cutout.mjs            (zpracuje dist/assets/m kromě s-* fotek, originály zálohuje do raw/m-orig)
import {createRequire} from 'node:module';
import {readdirSync,mkdirSync,copyFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const require=createRequire(new URL('../package.json',import.meta.url));
let sharp;try{sharp=require('sharp')}catch{sharp=createRequire('C:/Users/Omen/Documents/claude/braveshop-redesign/package.json')('sharp')}
const DIR=fileURLToPath(new URL('../dist/assets/m/',import.meta.url)),BAK=fileURLToPath(new URL('../raw/m-orig/',import.meta.url));
mkdirSync(BAK,{recursive:true});
const HARD=238,SOFT=212; // jas: nad HARD = pozadí, mezi SOFT a HARD = měkký okraj
let n=0,skip=0;
for(const f of readdirSync(DIR).filter(f=>f.endsWith('.webp')&&!f.startsWith('s-')&&!f.startsWith('f-'))){
 const src=DIR+f,bak=BAK+f;if(!existsSync(bak))copyFileSync(src,bak);
 const {data,info}=await sharp(bak).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const W=info.width,H=info.height,px=W*H;const lum=new Uint8Array(px);
 for(let i=0;i<px;i++){const r=data[i*4],g=data[i*4+1],b=data[i*4+2];lum[i]=Math.min(r,g,b);} // nejtmavší kanál – barevné pixely nejsou „bílé"
 const bg=new Uint8Array(px);const st=[];
 const push=i=>{if(!bg[i]&&lum[i]>=SOFT){bg[i]=1;st.push(i);}};
 for(let x=0;x<W;x++){push(x);push((H-1)*W+x);}for(let y=0;y<H;y++){push(y*W);push(y*W+W-1);}
 while(st.length){const i=st.pop();if(lum[i]<HARD)continue; // přes měkký okraj se dál nešíří
  const x=i%W,y=(i/W)|0;if(x>0)push(i-1);if(x<W-1)push(i+1);if(y>0)push(i-W);if(y<H-1)push(i+W);}
 let edge=0;for(let i=0;i<px;i++)if(bg[i])edge++;
 if(edge<px*0.04){skip++;continue;} // fotka bez bílého pozadí – necháme
 for(let i=0;i<px;i++)if(bg[i]){const a=lum[i]>=HARD?0:Math.round(255*(HARD-lum[i])/(HARD-SOFT));data[i*4+3]=Math.min(data[i*4+3],a);}
 await sharp(data,{raw:{width:W,height:H,channels:4}}).trim({threshold:1}).webp({quality:84,alphaQuality:90}).toFile(src+'.tmp');
 const {renameSync}=await import('node:fs');renameSync(src+'.tmp',src);n++;}
console.log('zpracováno',n,'beze změny',skip);
