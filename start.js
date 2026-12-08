const $=id=>document.getElementById(id);
const esc=t=>String(t??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
let lessen=[],jaar=5,semester=1,bewaard=false,filter='',timer;
const read=(key,d)=>{try{return JSON.parse(localStorage.getItem('mg-ned-5-'+key))??d}catch{return d}};
const write=(key,v)=>{try{localStorage.setItem('mg-ned-5-'+key,JSON.stringify(v))}catch{$('storeinfo').textContent='Bewaren kan hier alleen zolang de pagina openblijft.'}};
const saved=new Set(read('favorieten',[]));let rows=read('weergave',false);
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
$('heroArt').innerHTML=heroArt;
function pressed(el,b){el.setAttribute('aria-pressed',String(b))}
function toast(t){clearTimeout(timer);$('toast').textContent=t;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,2000)}
function route(){
 const m=/^#([56])-([12])(-bewaard)?$/.exec(location.hash);
 if(m){jaar=5;semester=+m[2];bewaard=!!m[3]}else{jaar=5;semester=1;bewaard=false}
 filter='';render()
}
function goto(y,s,b=false){let hash='#'+y+'-'+s+(b?'-bewaard':'');if(location.hash!==hash)location.hash=hash;else route()}
const context=l=>l.jaar+'e jaar · Semester '+l.semester;
function link(l,txt,cls=''){return l.url?'<a class="'+cls+'" href="'+esc(l.url)+'">'+txt+'</a>':'<button class="'+cls+'" data-mini="'+esc(l.id)+'">'+txt+'</button>'}
function bookmark(l){let on=saved.has(l.id);return '<button class="save" aria-pressed="'+on+'" aria-label="'+esc((on?'Verwijder uit bewaard: ':'Bewaar: ')+l.titel)+'" data-save="'+esc(l.id)+'">'+icon('bookmark',20,on?'currentColor':'none')+'</button>'}
function card(l){return '<article class="card"><div class="poster" style="background:'+(/^#[0-9a-f]{6}$/i.test(l.kleur)?l.kleur:'#e6e9ff')+'">'+illustratie(l.art)+'</div><div class="copy">'+(bewaard?'<div class="meta">'+context(l)+'</div>':'')+'<div class="tags"><span class="subject">'+esc(l.vak)+'</span><span class="mini">'+(l.url?'Interactieve les':'Korte oefening')+'</span></div><h3>'+link(l,esc(l.titel),'open')+'</h3><p>'+esc(l.tekst)+'</p></div>'+bookmark(l)+'</article>'}
function render(){
 pressed($('home'),!bewaard);pressed($('saved'),bewaard);$('bar').hidden=bewaard;
 document.querySelectorAll('[data-s]').forEach(e=>pressed(e,+e.dataset.s===semester));
 let aantal=lessen.filter(l=>saved.has(l.id)).length;
 $('count').hidden=!aantal;$('count').textContent=aantal;
 $('title').textContent=bewaard?'Bewaard':'Lessen';
 const all=lessen.filter(l=>bewaard?saved.has(l.id):l.jaar===jaar&&l.semester===semester);
 const options=[...new Set(all.map(l=>l.vak))].sort((a,b)=>a.localeCompare(b,'nl'));
 if(!options.includes(filter))filter='';
 $('domain').innerHTML='<option value="">Alle domeinen</option>'+options.map(v=>'<option>'+esc(v)+'</option>').join('');
 $('domain').value=filter;$('filtertext').textContent=filter||'Alle domeinen';
 const result=all.filter(l=>!filter||filter===l.vak);$('total').textContent=result.length;
 $('cards').classList.toggle('rows',rows);pressed($('grid'),!rows);pressed($('list'),rows);
 $('cards').innerHTML=result.length?result.map(card).join(''):'<div class="empty">'+icon(bewaard?'bookmark':'book',32)+'<h3>'+(bewaard?'Je hebt nog geen lessen bewaard':'Nog geen lessen in dit semester')+'</h3><p>'+(bewaard?'Klik op het bladwijzertje bij een les om ze hier terug te vinden.':'Bekijk de lessen van het andere semester.')+'</p><button class="primary" id="back">'+(bewaard?'Bekijk de lessen':'Naar semester '+(3-semester))+'</button></div>';
 if($('back'))$('back').onclick=()=>goto(jaar,bewaard?semester:3-semester)
}
function mini(l){
 $('miniheader').textContent=context(l)+' · Korte oefening';
 $('question').innerHTML='<h2 id="lessonname">'+esc(l.titel)+'</h2><p>'+esc(l.vraag)+'</p>'+l.keuzes.map((c,i)=>'<button class="choice"><b>'+String.fromCharCode(65+i)+'</b>'+esc(c)+'</button>').join('')+'<div role="status" id="feedback"></div><button hidden class="primary" id="done">Terug naar de lessen</button>';
 const buttons=[...document.querySelectorAll('.choice')];
 buttons.forEach((b,i)=>b.onclick=()=>{
  const ok=i===l.juist-1;buttons.forEach(e=>e.disabled=true);buttons[l.juist-1].classList.add('good');if(!ok)b.classList.add('bad');
  $('feedback').classList.toggle('good',ok);$('feedback').innerHTML='<b>'+(ok?'Juist! ':'Het juiste antwoord is '+String.fromCharCode(64+l.juist)+'. ')+'</b>'+esc(l.uitleg);$('done').hidden=false;$('done').focus({preventScroll:true});$('feedback').scrollIntoView({block:'nearest'})
 });$('done').onclick=()=>$('exercise').close();$('exercise').showModal()
}
function matches(){
 const q=$('query').value.toLowerCase().trim().split(/\s+/);
 const found=lessen.filter(l=>q.every(w=>[l.titel,l.vak,l.tekst,context(l)].join(' ').toLowerCase().includes(w)));
 $('matches').innerHTML=found.map(l=>link(l,esc(l.titel)+'<small>'+context(l)+' · '+esc(l.vak)+'</small>')).join('')||'<p class="muted">Geen les gevonden. Probeer een andere zoekterm.</p>';
 $('matches').scrollTop=0
}
function bind(){
 window.addEventListener('hashchange',route);$('home').onclick=()=>goto(jaar,semester);$('saved').onclick=()=>goto(jaar,semester,true);
 
 document.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>goto(jaar,+e.dataset.s));
 $('domain').onchange=e=>{filter=e.target.value;render()};
 for(let id of ['grid','list'])$(id).onclick=()=>{rows=id==='list';write('weergave',rows);render()};
 $('search').onclick=()=>{$('query').value='';matches();$('finder').showModal();$('query').focus()};
 $('query').oninput=matches;
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')){e.preventDefault();$('search').click()}});
 document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.x').onclick=()=>d.close();d.onclick=e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}});
 document.addEventListener('click',e=>{
 const target=e.target.closest('button');if(!target)return;
 let id=target.dataset.save;
 if(id){if(saved.has(id))saved.delete(id);else saved.add(id);write('favorieten',[...saved]);render();toast(saved.has(id)?'Les bewaard':'Les verwijderd uit Bewaard');([...document.querySelectorAll('[data-save]')].find(x=>x.dataset.save===id)||$('saved')).focus({preventScroll:true})}
 if(target.dataset.mini){$('finder').close();mini(lessen.find(l=>l.id===target.dataset.mini))}
 })
}
function init(ls){
 if(!Array.isArray(ls))throw Error();ls=ls.filter(l=>l?.jaar===5);checkLessons(ls);
 lessen=ls.filter(l=>l.jaar===5);bind();route()
}
async function start(){
 try{const r=await fetch('./lesson.json',{cache:'no-cache'});if(!r.ok)throw Error('Lezen mislukt');init(await r.json())}
 catch{
 $('cards').innerHTML='<div class="empty"><h3>Open je lesoverzicht</h3><p id="notice">'+(location.protocol==='file:'?'Selecteer het bestand lesson.json uit dezelfde map om de lessen lokaal te bekijken.':'Het bestand lesson.json kon niet worden ingelezen. Controleer de inhoud of kies een lokaal bestand.')+'</p><br><input type="file" id="file" accept=".json" aria-label="Selecteer lesson.json"></div>';
 $('file').onchange=async e=>{try{init(JSON.parse(await e.target.files[0].text()))}catch{$('notice').textContent='Controleer of lesson.json geldig is en elke les een eigen code heeft.'}}
 }}
start();
