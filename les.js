const el=id=>document.getElementById(id),set=(id,s)=>el(id).textContent=s;
const key='mg-nederlands-5-'+les.id+'-'+JSON.stringify(les.vragen).split('').reduce((a,c)=>(31*a+c.charCodeAt(0))|0,0);
let state={answers:{},exit:''};
try{const saved=JSON.parse(localStorage.getItem(key));if(saved?.answers)state=saved}catch{}
document.title=les.titel+' · Nederlands';set('title',les.titel);set('meta',les.jaar+'e jaar · Semester '+les.semester+' · '+les.vak+' · '+les.minuten+' min');set('goal',les.doel);set('intro',les.kop);set('theory',les.theorie);set('prompt',les.exit);el('art').innerHTML=illustratie(les.art);el('back').href='../index.html#'+les.jaar+'-'+les.semester;
function update(){
 const done=Object.keys(state.answers).length,score=les.vragen.filter((v,i)=>state.answers[i]===v.juist).length,n=les.vragen.length;
 el('bar').max=n+1;el('bar').value=done+Number(!!state.exit.trim());set('progress',el('bar').value+' van '+(n+1)+' onderdelen afgerond');set('score','Score '+score+' / '+n);set('reflection',state.exit);
 try{localStorage.setItem(key,JSON.stringify(state));set('info','Je antwoorden worden bewaard in deze browser.')}catch{set('info','Gebruik de afdrukknop om je antwoorden te bewaren.')}
}
function render(){
 el('questions').replaceChildren();el('exit').value=state.exit;
 les.vragen.forEach((v,i)=>{
 let form=document.createElement('form');form.className='panel';form.innerHTML='<div class="label">Vraag '+(i+1)+'</div><h2></h2><div class="options" role="radiogroup" aria-labelledby="vraag'+i+'"></div><button class="btn primary noprint">Controleer</button><div hidden role="status" class="msg"></div>';form.querySelector('h2').textContent=v.vraag;form.querySelector('h2').id='vraag'+i;
 v.keuzes.forEach((k,j)=>{const lab=document.createElement('label');lab.className='option';const inp=document.createElement('input');inp.type='radio';inp.name='keuze';inp.value=j+1;inp.required=true;lab.append(inp,document.createTextNode(k));form.querySelector('.options').append(lab)});
 function show(){const a=state.answers[i],ok=a===v.juist,feedback=form.querySelector('.msg');form.querySelectorAll('input').forEach(x=>{x.checked=Number(x.value)===a;x.disabled=true;if(Number(x.value)===v.juist)x.parentElement.classList.add('good');else if(x.checked)x.parentElement.classList.add('bad')});form.querySelector('button').hidden=true;feedback.hidden=false;feedback.classList.add(ok?'good':'bad');feedback.textContent=(ok?'Juist! ':'Het juiste antwoord is “'+v.keuzes[v.juist-1]+'”. ')+v.uitleg}
 form.onsubmit=e=>{e.preventDefault();state.answers[i]=Number(new FormData(form).get('keuze'));show();update()};if(state.answers[i])show();el('questions').append(form)
 });update()
}
el('exit').oninput=e=>{state.exit=e.target.value;update()};el('print').onclick=()=>window.print();el('reset').onclick=()=>{if(confirm('Je antwoorden voor deze les wissen en opnieuw beginnen?')){state={answers:{},exit:''};render();scrollTo(0,0)}};render();
