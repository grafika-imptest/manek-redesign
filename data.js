/* =====================================================================
   MANEK – data prototypu. Produkty, ceny a parametry převzaté z manek.cz
   (listopad 2026). Ceny jsou bez DPH, DPH 21 %.
   ===================================================================== */
window.MANEK=(()=>{
const firm={name:'MANEK stavební stroje spol. s r.o.',years:33,email:'info@manek.cz',
 social:[['Facebook','https://www.facebook.com/Manek-stavebn%C3%AD-stroje-154607178413819/','fb'],['YouTube','https://www.youtube.com/user/manekstavebnistroje/','yt']],
 carriers:[['card-1','PPL'],['card-2','TOPTRANS'],['card-3','Visa'],['card-4','Mastercard'],['card-5','Komerční banka']],
 stores:[{city:'Olomouc',street:'Přerovská 68',zip:'779 00 Olomouc',phone:'776 195 303',phone2:'585 316 220'},
         {city:'Brno',street:'Hviezdoslavova 41',zip:'627 00 Brno',phone:'774 404 112'}],
 reviews:{heureka:{pct:100,count:80},google:{pct:92,count:35},
  latest:[['Jaroslav Podsedník','22. 8. 2026','Google'],['Jakub Škrha','6. 8. 2026','Google'],['Ověřený zákazník','11. 9. 2026','Heureka'],['Petr Josefi','20. 12. 2025','Google'],['Ověřený zákazník','10. 4. 2026','Heureka']]}};

const nav=[['prodej','Prodej'],['servis','Servis'],['pujcovna','Půjčovna'],['pouzite','Použité stroje'],['sluzby','Služby'],['clanky','Odborné články'],['o-nas','O nás'],['kontakt','Kontakt']];

/* levé menu podle značek (jako na manek.cz) */
const brands=[
 {id:'norton',strip:'strip-9',name:'Norton Clipper',logo:'b-norton',items:[['kotouce-stolove','Diamantové kotouče',[['kotouce-stolove','Pro stolové pily'],['','Pro ruční pily a brusky'],['','Pro obkladače'],['','Pro blokové pily'],['','Pro řezače spár']]],['','Diamantové korunky'],['','Pily pro obkladače'],['','Stolové pily'],['','Řezače spár']]},
 {id:'husqvarna',strip:'strip-7',name:'Husqvarna',logo:'b-husqvarna',items:[['vibracni-pechy','Hutnící technika',[['vibracni-pechy','Vibrační pěchy'],['','Vibrační desky jednosměrné'],['','Vibrační desky reverzní'],['','Vibrační válce']]],['','Zpracování betonu',[['','Ponorné vibrátory'],['','Vibrační lišty']]],['','Stroje pro řezání a vrtání',[['','Rozbrušovací pily'],['','Jádrové vrtání'],['','Řezače spár']]]]},
 {id:'honda',strip:'strip-4',name:'Honda',logo:'b-honda',items:[['elektrocentraly-honda','Elektrocentrály jednofázové'],['','Elektrocentrály třífázové'],['','Motorová kalová čerpadla'],['','Motory Honda']]},
 {id:'medved',strip:'strip-3',name:'Medved',logo:'b-medved',items:[['','Elektrocentrály jednofázové'],['','Elektrocentrály třífázové'],['','Elektrocentrály se svářečkou'],['','Automatické záložní zdroje ATS']]},
 {id:'atlas',strip:'strip-6',name:'Atlas Copco',logo:'b-atlas',items:[['','Mobilní kompresory'],['','Mobilní generátory'],['','Bourací a demoliční technika']]},
 {id:'master',strip:'strip-1',name:'Master',logo:'b-master',items:[['','Odvlhčovače vzduchu'],['','Topidla']]},
 {id:'terma',strip:'strip-2',name:'Terma',logo:'b-terma',items:[['','Zemní protlačovací rakety']]}];

/* megamenu Prodej (struktura z kolegova návrhu, fotky z manek.cz) */
const mega=[
 ['Diamantové nástroje a vrtání',[['kotouce-stolove','Diamantové kotouče','mm-kotouce',['Pro ruční pily a brusky','Pro obkladače','Pro stolové pily']],['','Diamantové korunky','mm-korunky'],['','Jádrové vrtání','mm-jadrove']]],
 ['Stolové pily a řezače',[['','Pily na obklady','mm-pily-obklady'],['','Stolové pily na dlažbu','mm-stolove-pily'],['','Řezače spár','mm-rezace-norton'],['','Rozbrušovací pily','mm-rozbrusovaci']]],
 ['Hutnící technika',[['vibracni-pechy','Vibrační pěchy','mm-pechy'],['','Vibrační desky','mm-desky',['Jednosměrné','Asfaltové','Reverzní']],['','Vibrační válce','mm-valce']]],
 ['Elektrocentrály a kompresory',[['elektrocentraly-honda','Elektrocentrály Honda','e-eu22it'],['','Mobilní kompresory','mm-kompresory'],['','Mobilní generátory','mm-generatory'],['','Hydraulické agregáty','mm-agregaty']]],
 ['Zpracování betonu',[['','Ponorné vibrátory','mm-vibratory'],['','Vibrační lišty','mm-listy']]],
 ['Topení a sušení',[['','Odvlhčovače vzduchu','mm-odvlhcovace'],['','Topidla','mm-topidla']]],
 ['Bourání a zemní práce',[['','Hydraulické ruční nářadí','mm-hydr-naradi'],['','Zemní protlačovací rakety','mm-rakety']]]];

/* produkty – stroje (řádkový výpis) */
const P=(o)=>o;
const products=[
 P({id:'lt5005',cat:'vibracni-pechy',group:'Vibrační pěchy Husqvarna',type:'Vibrační pěch',name:'LT 5005i 9" indicator',img:'p-lt5005',price:69215,stock:'do 3 dnů',
  row:[['hmotnost','62','kg'],['motor HONDA GXR 120','2,7','kW'],['hutnící síla','13','kN'],['pracovní rychlost','15–18','m/min'],['rozměry hutnící desky (š × d)','230×330','mm']],
  gallery:['p-lt5005','g-lt5005-1','g-lt5005-2','g-lt5005-3','g-lt5005-4','g-lt5005-5','g-lt5005-6'],
  lead:'S šířkou hutnící patky 230 mm a speciálním benzinovým motorem Honda GXR120 zkonstruovaným přímo pro vibrační pěchy. Vybaven ukazatelem znečištění filtru vzduchu a počítadlem motohodin.',
  params:[['hmotnost','62','kg'],['motor HONDA GXR 120','2,7','kW'],['palivo','benzín',''],['hutnící síla','13','kN'],['frekvence','12','Hz'],['amplituda','50–60','mm'],['pracovní rychlost','15–18','m/min'],['rozměry hutnící desky (š × d)','230×330','mm'],['vibrace H/A','6,4','m/s²'],['hladina akustického výkonu/tlaku','106/92','dB'],['rozměry stroje (d × š × v)','726×345×1025','mm']],
  inbox:'Počítadlo motohodin a indikátor zanešení vzduchového filtru.',
  features:['Výkonný motor HONDA GXR 120 – 2,7 kW','Vysoký účinek zhutnění a trakce','Filtr vzduchu v horní části stroje pro omezení prašnosti','Horní ochranný kryt snižuje znečištění vzduchového filtru','Úzká krátká rukojeť zjednodušuje manipulaci ve výkopu','4taktní motor s jednoduchou údržbou a snadným startováním','Motory HONDA GXR vyvinuté pro vibrační pěchy – odolné proti rázům','Nejnižší hodnoty vibrací v zápěstí a rameni ve své třídě','Kontrolka nízké hladiny oleje','Ochranný rám motoru brání jeho mechanickému poškození','Snadná manipulace a nakládání díky úchytům a rolně','Indikátor zanesení vzduchového filtru a počítadlo motohodin'],
  desc:['Vibrační pěch Husqvarna LT 5005 9" indicator s šířkou hutnící patky 230 mm je vybaven speciálním benzinovým motorem Honda GXR120, zkonstruovaným konkrétně pro vibrační pěchy, aby poskytoval potřebnou sílu spolu s vynikajícím ovládáním, nízkou hlučností a nízkými emisemi. Startování jde vždycky snadno, i pokud vibrační pěch nepoužíváte příliš často.','Vibrační pěchy Husqvarna LT jsou ideální pro výkopové práce a liniové stavby, dále v zahradnictví a krajinářství či při zhutňování příkopů, struh, zavážek a základů. Přes svou nízkou hmotnost zajišťují hluboké zhutnění díky kombinaci vysoké odstředivé síly a frekvence. Pomocí masivní rolny a zvedací rukojeti na noze se snadno nakládají a přemisťují.']}),
 P({id:'lt6005-9',cat:'vibracni-pechy',group:'Vibrační pěchy Husqvarna',type:'Vibrační pěch',name:'LT 6005i 9" indicator',img:'p-lt6005-9',price:67269,stock:'do 3 dnů',row:[['hmotnost','69','kg'],['motor HONDA GXR 120','2,7','kW'],['hutnící síla','15','kN'],['pracovní rychlost','15–18','m/min'],['rozměry hutnící desky (š × d)','230×330','mm']]}),
 P({id:'lt6005-11',cat:'vibracni-pechy',group:'Vibrační pěchy Husqvarna',type:'Vibrační pěch',name:'LT 6005i 11" indicator',img:'p-lt6005-11',price:67269,stock:'skladem',row:[['hmotnost','70','kg'],['motor HONDA GXR 120','2,7','kW'],['hutnící síla','15','kN'],['pracovní rychlost','15–18','m/min'],['rozměry hutnící desky (š × d)','280×330','mm']]}),
 P({id:'lt8005',cat:'vibracni-pechy',group:'Vibrační pěchy Husqvarna',type:'Vibrační pěch',name:'LT 8005 13" diesel',img:'p-lt8005',price:99630,stock:'do 3 dnů',row:[['hmotnost','97','kg'],['motor HATZ 1B20','3,0','kW'],['hutnící síla','21,4','kN'],['pracovní rychlost','11,5','m/min'],['rozměry hutnící desky (š × d)','280×330','mm']]}),
 P({id:'lx90',cat:'vibracni-pechy',group:'Kruhová vibrační deska – pěch Husqvarna',groupText:'Kombinace vibračního pěchu a desky kruhového tvaru přináší kromě snazší manipulace i řadu výhod. Stroj má mnohostranné využití ve stavebnictví i zahradnických úpravách.',type:'Kruhová vibrační deska',name:'LX 90',img:'p-lx90',price:67900,stock:'do týdne',row:[['hmotnost','96','kg'],['motor HONDA GX 160','3,6','kW'],['hutnící síla','16,0','kN'],['pracovní rychlost','22','m/min'],['průměr kruhové hutnící desky','450','mm']]}),
 P({id:'patka',cat:'vibracni-pechy',group:'Příslušenství a náhradní díly pro vibrační pěchy Husqvarna',type:'Příslušenství pro vibrační pěch',name:'spodní deska/patka LT 6005i',note:'včetně pevnostních šroubů',img:'p-patka',price:7285,stock:'skladem',row:[['rozměry hutnící desky (š × d)','280×330','mm'],['hmotnost','4,2','kg']]}),
 P({id:'manzeta',cat:'vibracni-pechy',group:'Příslušenství a náhradní díly pro vibrační pěchy Husqvarna',type:'Příslušenství pro vibrační pěch',name:'manžeta/vlnovec LT 6005i',img:'p-patka',noimg:true,price:4090,stock:'skladem',row:[['hmotnost','0,5','kg']]}),
 // elektrocentrály Honda
 ...[['sp3h','SP 3 H','e-sp3h','3,0 / 2,5','13,0','kapacitní','GX 200','4,1 / 5,5','37',19826,'skladem'],['sp3h-avr','SP 3 H AVR','e-sp3h-avr','3,0 / 2,5','13,0','AVR','GX 200','4,1 / 5,5','37',23545,'skladem'],['ec3000','EC3000G','e-ec3000','3,0 / 2,5','10,9','kapacitní','GX 200','4,1 / 5,5','41',22306,'skladem'],['ec3000-avr','EC3000G AVR','e-ec3000-avr','3,0 / 2,5','10,9','AVR','GX 200','4,1 / 5,5','41',26851,'skladem'],['ec4000','EC4000G','e-ec4000','4,2 / 3,6','15,7','kapacitní','GX 270','6,0 / 8,0','63',33050,'do 3 dnů'],['ec6000','EC6000G','e-ec6000','6,0 / 5,5','23,9','kapacitní','GX 390','8,2 / 11,0','79',39661,'do 3 dnů']]
  .map(([id,name,img,pw,a,reg,mot,kw,kg,price,stock])=>P({id,cat:'elektrocentraly-honda',group:'Výkonné jednofázové elektrocentrály HONDA / Generga',type:'Jednofázová elektrocentrála',name,note:'+ zimní bunda HONDA',img,price,stock,row:[['výkon maximální / provozní',pw,'kVA'],['jmenovitý proud',a,'A'],['regulace napětí',reg,''],['motor HONDA '+mot,kw,'kW / HP'],['hmotnost',kg,'kg']]})),
 ...[['eu10i','EU 10i','e-eu10i','1,0 / 0,9','3,9','GXH 50','13',24785,''],['eu22it','EU 22iT','e-eu22it','2,2 / 1,8','7,8','GXR 120','21',33050,'+ zimní bunda HONDA']]
  .map(([id,name,img,pw,a,mot,kg,price,note])=>P({id,cat:'elektrocentraly-honda',group:'Jednofázové elektrocentrály HONDA s elektronickou regulací napětí',groupText:'Kufříkové elektrocentrály HONDA řady EU jsou přímo určeny i pro jemnou techniku s elektronikou. Elektronická regulace výstupního napětí zajišťuje kvalitní sinusovou křivku, chod je tichý.',type:'Kufříková invertorová elektrocentrála',name,note,img,price,stock:'skladem',row:[['výkon maximální / provozní',pw,'kVA'],['jmenovitý proud',a,'A'],['regulace napětí','invertor',''],['motor HONDA',mot,''],['hmotnost',kg,'kg']]}))];

/* diamantové kotouče – šablona B (tabulka průměrů) */
const blades=[
 {id:'pro-universal-laser',name:'PRO UNIVERSAL LASER ST',img:'k-pro-universal-laser',grp:'zamkova',use:'Betonová zámková dlažba, vymývaná dlažba, klinker cihly, silikátové cihly, kameninové potrubí, porotherm, ytong',desc:'Diamantový kotouč určený pro rychlé řezání běžných stavebních hmot s dlouhou životností. Výrobní proces iHD přináší kompozitní segment – vyvážené a stabilní opotřebení, delší životnost a širší použitelnost.',bullets:['Laserem přivařené diamantové segmenty 12 mm','Univerzální typ diamantového kotouče','Vynikající poměr cena / užitná hodnota'],mat:['dlazba','cihly'],
  rows:[[350,'25,40','12 × 2,8','skladem',4290],[400,'25,40','12 × 3,2','skladem',5360],[450,'25,40','12 × 3,2','skladem',5700]]},
 {id:'extreme-universal-laser',name:'EXTREME UNIVERSAL LASER',img:'k-extreme-universal-laser',grp:'zamkova',use:'Vhodný zejména pro řezání zámkové dlažby – všechny typy',desc:'Nově vyvinuté 15mm vysoké segmenty s důmyslně vyvinutým pojivem dosahují nejlepšího řezného výkonu, dlouhé životnosti a vynikajícího útlumu hluku.',bullets:['Laserem přivařené diamantové segmenty 10–15 mm','Technologie i-HD – o 30 % rychlejší řez'],mat:['dlazba'],
  rows:[[300,'25,4/30','15 × 2,8','do týdne',5750],[350,'25,4/30','15 × 2,8','skladem',5870],[400,'25,40','10 × 3,2','skladem',5990],[450,'25,40','10 × 3,2','do týdne',6460],[500,'25,40','7 × 3,8','do týdne',10570]]},
 {id:'pro-universal-silencio',name:'PRO UNIVERSAL SILENCIO',img:'k-pro-universal-silencio',grp:'zamkova',silent:true,use:'TICHÝ ŘEZ – beton, betonová zámková dlažba',desc:'Snižuje hluk až osmkrát (−9 dB(A)) v porovnání s klasickými kotouči při použití ve stolových pilách. Dosahuje velmi rychlého a efektivního řezu.',bullets:['Laserem přivařené diamantové segmenty 12 mm','Patentovaný segment – o 20 % rychlejší řez','Tichý řez – snížení hluku o 9 dB(A)'],mat:['beton','dlazba'],
  rows:[[350,'25,40','12 × 3,1','skladem',5470]]},
 {id:'extreme-silencio',name:'EXTREME SILENCIO UNI ST',img:'k-extreme-silencio',grp:'zamkova',silent:true,use:'TICHÝ ŘEZ – beton a široké spektrum stavebních materiálů, zámková dlažba, šamot, žula, vápenec, čedič (za mokra)',desc:'15 mm vysoké segmenty s technologií i-HD dosahují nejlepšího řezného výkonu, dlouhé životnosti a vynikajícího útlumu hluku.',bullets:['Laserem přivařené diamantové segmenty 15 mm','Patentovaný segment – o 40 % rychlejší řez','Tichý řez – snížení hluku o 15 dB(A)'],mat:['beton','dlazba','zula'],
  rows:[[300,'25,40','15 × 3,1','do týdne',8140],[350,'25,40','15 × 3,1','skladem',9200],[400,'25,40','15 × 3,1','skladem',10000],[450,'25,40','15 × 3,1','do týdne',12460],[500,'25,40','15 × 3,2','do týdne',14290]]},
 {id:'extreme-universal-turbo',name:'EXTREME UNIVERSAL TURBO',img:'k-extreme-universal-turbo',grp:'zamkova',use:'Středně tvrdé a tvrdé materiály, zámková dlažba, žula, mramor, přírodní kámen, střešní krytiny, tvrdé obklady, terrazzo',desc:'Diamantový kotouč pro rychlý řez s dlouhou životností. Vložený šípový segment zlepšuje přesnost řezání. Pro suchý i mokrý řez.',bullets:['Celoobvodový sintrovaný diamantový segment 12 mm','Univerzální typ kotouče s vysokou životností'],mat:['dlazba','zula','mramor','keramika'],
  rows:[[300,'25,40','12 × 2,8','do týdne',7850],[350,'25,40','12 × 3,2','do týdne',9100]]},
 {id:'extreme-granite',name:'EXTREME GRANITE ST',img:'k-extreme-granite',grp:'kamen',use:'Žula, přírodní kámen, betonové překlady a bloky, tvrdá zámková dlažba',desc:'Laserem svařovaný 15 mm vysoký segment s technologií i-HD dosahuje vynikající rychlosti řezání a nízkých vibrací. Pojivo je zaměřené na tvrdé materiály.',bullets:['Laserem přivařené diamantové segmenty 15 mm','Dynamic segment – o 30 % rychlejší řez','Extrémně vysoká životnost'],mat:['zula','beton','dlazba'],
  rows:[[350,'25,40','15 × 2,8','skladem',5980],[500,'25,40','15 × 3,2','do týdne',13180]]},
 {id:'pro-granite-turbo',name:'PRO GRANITE TURBO',img:'k-pro-granite-turbo',grp:'kamen',use:'Žula, břidlice, tvrdé cihly, betonová dlažba, tvrdá zámková dlažba',desc:'Laserem svařovaný kotouč vyrobený technologií i-HD je výkonný zejména při řezání žuly a tvrdého kamene. Pro suchý i mokrý řez.',bullets:['Laserem přivařené turbo segmenty 12 mm','Šikmé drážky zvyšují rychlost řezu'],mat:['zula','cihly','dlazba'],
  rows:[[300,'25,40','12 × 3,2','do týdne',4050],[350,'25,40','12 × 3,2','do týdne',5080],[400,'25,40','12 × 3,2','do týdne',5820]]}];

const categories={
 'vibracni-pechy':{name:'Vibrační pěchy Husqvarna',brand:'husqvarna',crumbs:['Husqvarna','Hutnící technika','Vibrační pěchy'],template:'machines',hero:'p-lt5005',
  lead:'Jednoduché, výkonné a účinné. Takové jsou nové vibrační pěchy Husqvarna.',
  intro:'Vysoká odstředivá síla. Optimální frekvence vibrací. Spolehlivost v náročných podmínkách. Vibrační pěchy Husqvarna jsou precizními nástroji k hlubokému a efektivnímu hutnění kohezní zeminy či štěrků. Díky úzké rukojeti je můžete použít i ve stísněných prostorách a úzkých výkopech.',
  benefits:[['Maximální pohodlí','nejnižší hodnoty vibrací v zápěstí a rameni ve své třídě'],['Účinné hutnění','vysoký účinek zhutnění a trakce'],['Spolehlivost','i v náročných stavebních podmínkách'],['Snadná manipulace','dobré vyvážení, snadné nakládání'],['Motory Honda GXR','vyvinuté pro pěchy, odolné proti rázům'],['Práce v prašném prostředí','filtr vzduchu umístěný nad motorem'],['Ochranný rám','chrání motor a prodlužuje životnost']],
  groupText:{'Vibrační pěchy Husqvarna':'Jednotlivé typy se liší celkovou hmotností stroje, výkonem motoru a šířkou spodní hutnící desky. Pěchy s označením „indicator" mají motohodiny a indikátor zanešení vzduchového filtru.'},
  faq:[['K čemu slouží vibrační pěch a v čem se liší od vibrační desky?','Pěch hutní do hloubky úzkými údery, hodí se do výkopů a rýh a na soudržné zeminy. Deska hutní plošně a rychleji, hodí se na štěrky, písky a dlažbu.'],['Jaký typ půdy nebo zásypu je vhodný pro vibrační pěch?','Soudržné a smíšené zeminy, jíly, hlíny a zásypy kolem potrubí a základů, kde deska nedosáhne nebo nemá účinek.'],['Kdy je lepší zvolit vibrační pěch místo desky?','V úzkých výkopech, u základů, kolem šachet a sloupků a všude, kde potřebujete hluboké zhutnění soudržné zeminy.']],
  service:'Na námi prodávané vibrační pěchy Husqvarna / Atlas Copco provádíme autorizovaný servis s nabídkou náhradních dílů. Na prodané pěchy nabízíme slevu 15 % na pozáruční servisní práce.'},
 'kotouce-stolove':{name:'Diamantové kotouče NORTON Clipper pro stolové pily',brand:'norton',crumbs:['Norton Clipper','Diamantové kotouče','Pro stolové pily'],template:'blades',hero:'k-extreme-universal-laser',
  lead:'Kotouče na řezání dlažby, betonu, kamene a keramiky.',
  intro:'Značka NORTON Clipper patří již 125 let mezi vedoucí výrobce diamantových kotoučů. Nabízí technologicky pokročilé kotouče pro stolové pily na zámkovou dlažbu, velkoplošnou betonovou dlažbu i velmi tvrdé materiály. Pro práci v interiéru kotouče se sníženou hlučností SILENCIO.',
  benefits:[['Cena / výkon','vynikající poměr ceny a výkonu v řezu'],['Technologie i-HD','extrémní životnost a vyšší rychlost řezu'],['Doprava zdarma','skladové kotouče dodáme na druhý den']],
  groups:{zamkova:'Diamantové kotouče na zámkovou dlažbu a běžné stavební materiály',kamen:'Diamantové kotouče na kámen a tvrdé materiály'},
  faq:[['Jak vybrat správný diamantový kotouč?','Rozhoduje stroj, materiál a průměr. Nejrychleji vám poradí konfigurátor, nebo zavolejte – kotouče řežeme denně.'],['Mohu kotouč používat za sucha?','Laserem přivařené kotouče ano. Pro dlouhou životnost a čistý řez doporučujeme řezat za mokra.'],['Co znamená SILENCIO?','Kotouč s tlumeným tělem, který snižuje hluk o 9–15 dB(A). Hodí se do interiéru a obytných zón.']],
  service:'Doprava diamantových kotoučů je zdarma. Skladové kotouče dodáváme na druhý den.'},
 'elektrocentraly-honda':{name:'Jednofázové elektrocentrály HONDA – 230 V',brand:'honda',crumbs:['Honda','Elektrocentrály jednofázové'],template:'machines',hero:'e-eu22it',
  lead:'Autorizovaný prodej a servis elektrocentrál HONDA již 35 let.',
  intro:'Jednofázové elektrocentrály HONDA o výkonu 1,0–10,0 kVA jsou poháněny profesionálními benzinovými čtyřtaktními motory s dlouhou životností, vysokou spolehlivostí a snadným startováním.',
  benefits:[['Prodloužená záruka','5 let na elektrocentrály HONDA'],['Spolehlivé motory','profesionální čtyřtaktní motory Honda'],['Rychlý servis','autorizovaný servis v Olomouci a Brně']],
  groupText:{'Výkonné jednofázové elektrocentrály HONDA / Generga':'Výkonnější řada jednofázových elektrocentrál s výkonem 3,0–10,0 kVA.'},
  faq:[['Jak vybrat elektrocentrálu?','Sečtěte příkon spotřebičů, které poběží současně, a připočtěte rezervu na rozběh motorů. Pro elektroniku volte AVR nebo invertor.'],['Co je AVR a invertor?','AVR elektronicky hlídá napětí, invertor navíc vyrábí čistou sinusovku – vhodné pro počítače a citlivou elektroniku.']],
  service:'Prodloužená záruka na elektrocentrály HONDA 5 let. Provádíme autorizovaný servis motorů HONDA.'}};

/* konfigurátor diamantových kotoučů */
const configurator={
 machines:[['uhlova','úhlová bruska','grinder'],['rozbrus','rozbrušovací pila','cutoff'],['obklad','obkladačská pila','tile'],['stolova','stolová pila','table'],['kamen','kamenická pila','stone'],['blokova','bloková pila na zdivo','block'],['rezac','řezač spár','joint'],['jadrova','jádrová vrtačka','core'],['brouseni','ruční broušení povrchů','grind']],
 materials:[['dlazba','Zámková dlažba','betonová a vymývaná dlažba, obrubníky'],['beton','Beton','betonové bloky, překlady, prefabrikáty'],['cihly','Cihly a zdivo','klinker, silikát, porotherm, ytong'],['zula','Žula a tvrdý kámen','žula, čedič, břidlice'],['mramor','Mramor','mramor, kompaktní přírodní kámen'],['keramika','Keramika a obklady','tvrdé obklady, terrazzo, střešní krytina']],
 demoMachine:'stolova'};

return {firm,nav,brands,mega,products,blades,categories,configurator};
})();
