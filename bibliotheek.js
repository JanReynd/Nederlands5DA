const tekeningen={
microfoon:'<rect x="38" y="6" width="44" height="71" rx="22" fill="#ff866e"/><path d="M38 26h14m-14 11h14m-14 11h14M82 26H68m14 11H68m14 11H68M25 49a35 35 0 0 0 70 0M60 84v19m-26 4h52" fill="none"/>',
koptelefoon:'<path d="M10 73V55a50 50 0 1 1 100 0v18H99V55a39 39 0 1 0-78 0v18Z" fill="#4057ee"/><rect x="6" y="54" width="28" height="50" rx="10" fill="#ffda53"/><rect x="86" y="54" width="28" height="50" rx="10" fill="#ffda53"/><path d="M22 55v48m76-48v48M49 72v11m11-21v32m11-22v11"/>',
krant:'<path d="M10 12h88v20h14v60q0 10-11 10H22Q10 102 10 90Z"/><path d="M98 32v60q0 10 8 9M22 25h62M22 35h62M59 52h25M59 64h25M59 76h25M22 89h62"/><path fill="#ff866e" d="M22 49h27v27H22z"/>',
loep:'<path d="M69 78l32 32q9 3 12-10L80 68" fill="#ffda53"/><circle cx="47" cy="46" r="41" fill="#4057ee"/><circle cx="47" cy="46" r="31"/><path d="M29 42q1-12 15-14" fill="none"/>',
brein:'<path fill="#ff98ab" d="M60 15Q35-6 27 21Q7 21 12 44Q-5 66 14 76Q11 96 34 96Q51 115 60 97Q78 113 89 94Q108 96 106 76Q123 62 108 44Q112 20 92 21Q82-3 60 15Z"/><path d="M60 15v82M12 44q21-4 20 16M34 96q-5-22 11-23M27 21q-1 14 15 15M92 21q1 14-15 15m31 8q-21-4-20 16M89 94q4-20-12-21M60 54q15 0 15-9M60 66q-15 0-15-11" fill="none"/>',
stapel:'<path d="M12 11h90v28H12Q-1 25 12 11Z" fill="#ffda53"/><path d="M102 19H18v12h84Z"/><path d="M25 39h82q17 14 0 29H25Z" fill="#ff866e"/><path d="M25 47h75v13H25Z"/><path d="M11 68h94v30H11Q-2 83 11 68Z" fill="#4057ee"/><path d="M105 76H20v14h85Z"/>',
vulpen:'<path fill="#ffda53" d="M60 4 15 63l23 30h44l23-30Z"/><path d="M60 4v48"/><circle cx="60" cy="58" r="8"/><path d="M32 91h56v18H32Z" fill="#4057ee"/>',
debat:'<path d="M6 10h79v52H37L17 78V62H6Z" fill="#ffda53"/><path d="M25 27h44M25 39h24"/><path d="M50 50h65v43H99v17L78 93H50Z" fill="#fff"/><path d="M64 65h36M64 78h20"/>',
brief:'<path d="M5 42 60 7l55 35v62H5Z" fill="#ffda53"/><path d="M20 60V20h80v40L60 85Z"/><path d="M34 36h51M34 48h37M5 42l55 42 55-42M5 104l41-31m69 31L74 73" fill="none"/>',
film:'<path fill="#4057ee" d="M6 41h108v62H6Z"/><path d="M6 41h108v17H6ZM6 41 3 24 109 4l3 17Z"/><path d="M23 38l12-20M52 32l12-20M81 26 93 7M22 41l14 17m16-17 14 17m16-17 14 17"/><path fill="#ffda53" d="M52 68v26l24-13Z"/>',
podium:'<path d="M5 10h110v94H5Z"/><path fill="#ff866e" d="M5 10h43Q43 54 21 63l13 41H5ZM115 10H72q5 44 27 53l-13 41h29Z"/><path d="M60 29l6 14 15 1-12 10 4 15-13-8-13 8 4-15-12-10 15-1Z" fill="#ffda53"/>',
taal:'<circle cx="60" cy="56" r="51" fill="#ace8d2"/><path fill="none" d="M9 56h102M18 26q42 19 84 0M18 86q42-19 84 0M60 5q-48 48 0 102Q108 53 60 5Z"/>',
checklist:'<rect x="16" y="10" width="88" height="98" rx="9"/><rect x="39" y="3" width="42" height="17" rx="4" fill="#ffda53"/><path d="M31 40l6 6 10-13m-16 30 6 6 10-13m-16 30 6 6 10-13" fill="none" stroke="#4057ee"/><path d="M58 40h31M58 63h31M58 86h31"/>',
tijd:'<circle cx="60" cy="62" r="46" fill="#ffda53"/><circle cx="60" cy="62" r="36"/><path d="M60 17V6M48 6h24M60 37v25l19 8M93 29l9-10" fill="none"/>'
};
const namen={praat:'Gesprek',camera:'Camera',dans:'Dans',boek:'Boek',pen:'Notities',theater:'Theater',microfoon:'Microfoon',koptelefoon:'Luisteren',krant:'Krant',loep:'Onderzoek',brein:'Brein',stapel:'Boeken',vulpen:'Vulpen',debat:'Debat',brief:'Brief',film:'Film',podium:'Podium',taal:'Taal',checklist:'Checklist',tijd:'Tijd'};
const stijl={'Spreken':['praat','#ffcba8'],'Kijken':['camera','#bde6cf'],'Schrijven':['pen','#c7dcff'],'Lezen':['boek','#bde6cf'],'Luisteren':['koptelefoon','#c7dcff'],'Literatuur & cultuur':['boek','#ffdf8a'],'Taalbeschouwing':['brein','#fbc5d2'],'Onderzoek':['loep','#dbceff'],'Interactie':['debat','#ffcba8']};
const palet=[...new Set(Object.values(stijl).map(v=>v[1]))];
const basis=picture;
function illustratie(id){
 if(!Object.hasOwn(namen,id))id='boek';
 if(!Object.hasOwn(tekeningen,id))return basis(id);
 return svg('0 0 370 174','<g transform="translate(114 19) rotate(-9 70 65) scale(1.2)" fill="#fffef7" stroke-width="3.4" style="filter:drop-shadow(3px 4px 0 #191b30)">'+tekeningen[id]+'</g>'+star(81,95,.84)+zap(267,54,18)+star(289,121,.58,'white'),3);
}
function checkLessons(a){
 const ids=new Set(),txt=x=>typeof x==='string'&&!!x.trim();
 if(!Array.isArray(a))throw Error('Kies een leslijst in JSON-formaat.');
 for(const [i,l] of a.entries()){
 const fail=s=>{throw Error('Les '+(i+1)+' · '+s)};
 if(!l||![5,6].includes(l.jaar)||![1,2].includes(l.semester)||![l.titel,l.id,l.vak,l.tekst].every(txt))fail('Controleer leerjaar, semester, titel, code, domein en beschrijving.');
 if(ids.has(l.id))fail('De code '+l.id+' bestaat al. Kies een andere code.');ids.add(l.id);
 if(l.url){if(!txt(l.url)||!(/^(?:\.\/)?(?:[\w.-]+\/)*[\w.-]+\.html?([?#][^\s]*)?$/i.test(l.url)&&!l.url.includes('..')||/^https?:\/\/[^\s]+$/i.test(l.url)&&URL.canParse(l.url)))fail('Gebruik bijvoorbeeld berckmans/index.html of een volledige internetlink. Gebruik in de mapnaam geen spaties of accenten.')}
 else if(!txt(l.vraag)||!Array.isArray(l.keuzes)||l.keuzes.length<2||!l.keuzes.every(txt)||!Number.isInteger(l.juist)||l.juist<1||l.juist>l.keuzes.length||!txt(l.uitleg))fail('Controleer de vraag, keuzes, oplossing en uitleg.');
 }return a;
}
