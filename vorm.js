const ink='#191b30',blue='#4057ee',yellow='#ffda53',pink='#ff8066',white='#fffef7';
const paths={bookmark:'M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17L6 21Z',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',close:'M5 5L19 19M5 19L19 5',tick:'m4 12 5 5L20 6',filter:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',down:'M6 9l6 6 6-6',studie:'m2 9 10-5 10 5-10 5zM6 11v5q6 5 12 0v-5M22 9v7',list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',book:'M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20',time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3.5 2'};
function icon(id,size=20,fill='none'){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+fill+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[id]+'"/></svg>'}
const star=(x,y,s,c=yellow)=>'<path transform="translate('+x+' '+y+') scale('+s+')" fill="'+c+'" d="M0 -22Q2 -2 18 0Q2 2 0 22Q-2 2 -18 0Q-2 -2 0 -22Z"/>';
const zap=(x,y,r=0)=>'<path transform="translate('+x+' '+y+') rotate('+r+')" fill="none" d="M0 0l-7 -13M9 -3l3 -20M17 -1l10 -10"/>';
function svg(box,content,w=3){return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="'+box+'" fill="none" stroke="'+ink+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+w+'">'+content+'</svg>'}
const openBook=`<g transform="rotate(-8 220 128)">
<path fill="${ink}" d="M50 76L208 105L354 84L384 188L234 224q-12 10-27 0L67 185Z"/>
<path fill="${blue}" d="M47 69L211 100L355 74L382 179L233 217q-15 10-28-1L63 178Z"/>
<path fill="#d8defa" d="M61 65L213 103L345 65L368 173L229 210Q218 216 206 208L74 173Z"/>
<path fill="${white}" d="M64 54Q145 45 208 97Q269 59 336 54L360 165Q266 169 219 207Q154 169 80 164Z"/>
<path fill="${white}" d="M76 42Q157 36 208 97Q271 41 329 38L352 156Q274 158 219 207Q153 157 90 155Z"/>
<path d="M208 97L219 207M82 171l91 24M274 192l86-20" stroke-width="2"/>
<path d="M102 70q46 1 83 31M105 82q44 2 81 31M107 95q41 2 80 30M112 119q38 3 78 29M115 132q20 2 39 11M235 97q35-27 74-35M237 109q34-27 75-35M241 135q38-27 77-34M244 148q35-25 76-34M247 161q20-15 41-22" stroke-width="2.5"/>
<path fill="${yellow}" d="M275 55q12-6 24-9l5 48-10-5-12 13Z"/>
</g>`;
const pencil=`<g transform="translate(314 146) rotate(-48)">
<path fill="${yellow}" d="M0 0L33-13H159V13H33Z"/><path fill="${white}" d="M0 0L33-13L39-6L33 0L39 6L33 13Z"/><path fill="${ink}" d="M0 0L14-5L14 5Z"/><path d="M39-6H141M39 6H141" stroke-width="2"/><path fill="${pink}" d="M150-13H170Q178-13 178-5V5Q178 13 170 13H150Z"/><path fill="${white}" d="M141-13h13v26h-13z"/></g>`;
const heroArt=svg('0 0 530 255',`<g transform="translate(28 14) scale(.97)">${openBook}${pencil}
<g transform="translate(25 13) rotate(-12 60 40)"><path fill="${ink}" d="M26 6H96Q121 6 121 31V48Q121 69 97 69H77L73 90L51 69H26Q4 69 4 48V29Q4 6 26 6Z"/>
<path fill="#ff9379" d="M22 1H92Q117 1 117 26V43Q117 64 93 64H73L69 85L47 64H22Q0 64 0 43V24Q0 1 22 1Z"/>
<g fill="${ink}" stroke="none"><circle cx="32" cy="33" r="6"/><circle cx="58" cy="33" r="6"/><circle cx="84" cy="33" r="6"/></g></g>
${star(190,26,1.08)}${star(426,143,1.12,'#fff')}${star(23,175,.68,'#fff')}${zap(239,40,16)}
<path d="M375 212q56 5 80-19c21-21-20-28-17-7s46 17 67-9M21 117q-39 12-15 28t32-9q5-18-18-12" stroke="${blue}" stroke-width="4"/>
<circle cx="60" cy="215" r="6" fill="${pink}"/><circle cx="465" cy="72" r="5" fill="${yellow}"/></g>`,3.25);
function picture(id){let content='';
if(id==='praat')content=`<g transform="translate(72 18) rotate(-10 103 65)">
<path fill="${ink}" d="M47 12H128Q162 12 162 46V67Q162 101 128 101H83L42 124L48 101Q9 101 9 65V48Q9 12 47 12Z"/>
<path fill="${white}" d="M42 6H123Q157 6 157 40V61Q157 95 123 95H78L37 118L43 95Q4 95 4 59V42Q4 6 42 6Z"/>
<path d="M34 35H115M34 49H96M34 63H78" stroke-width="4"/></g>
<g transform="rotate(9 232 100)"><path fill="${ink}" d="M200 63h61a37 37 0 0 1 0 74l6 22-37-22h-30a37 37 0 0 1 0-74Z"/>
<path fill="${blue}" d="M196 58h61a37 37 0 0 1 0 74l6 22-37-22h-30a37 37 0 0 1 0-74Z"/>
<g stroke="none" fill="white"><circle cx="201" cy="95" r="6"/><circle cx="227" cy="95" r="6"/><circle cx="253" cy="95" r="6"/></g></g>${star(53,103,.65)}${zap(256,42,25)}`;
if(id==='camera')content=`<g transform="rotate(-9 180 101)"><path d="M129 55V37q0-11 10-11h65q12 0 12 10v18" stroke-width="10"/><path fill="${ink}" d="M235 84l52-22v83l-52-24Z"/><path fill="${white}" d="M233 80l48-23v82l-48-24Z"/><path fill="${blue}" d="M271 62l10-5v82l-10-5Z"/><rect x="89" y="52" width="158" height="95" rx="16" fill="${ink}"/><rect x="83" y="46" width="158" height="95" rx="16" fill="${yellow}"/><rect x="99" y="62" width="93" height="63" rx="6" fill="${white}"/><path fill="${pink}" d="M135 76l27 17-27 17Z"/><circle cx="216" cy="73" r="8" fill="#ff634a"/><path d="M209 102h15m-15 8h15m-15 8h15"/></g>${zap(75,62,-32)}${star(306,53,.7,'#fff')}<path stroke="${ink}" d="M308 82l14 -8m-13 21 18 1m-20 12 15 8"/>`;
if(id==='dans')content=`<g transform="rotate(-13 185 85)"><ellipse cx="182" cy="89" rx="106" ry="40" stroke="white" stroke-width="4"/><ellipse cx="182" cy="89" rx="135" ry="54" stroke="white" stroke-width="2"/></g>
<g transform="translate(4 -1)"><path fill="${ink}" d="M174 38q-15 0-14-13c-6-8 6-17 13-11q16-2 18 11l5 6-5 2-1 7-8-1-2 9-12-2Z"/>
<path fill="${pink}" d="M160 47q12-6 25 0l30-1 45-26 6 8-44 37-25 4-10 25-33-8 2-19-29 15-38-5 1-11 32-2Z"/>
<path fill="${white}" d="M90 66l-12-6-15 4 12 4-11 3 26 6Zm170-46 8-11 16-3-10 9 11-1-19 14Z"/>
<path fill="${blue}" d="M154 85l34 7q33-15 50-10l42 29-12 14-39-19-44 21-45 27-40-8 3-16 30 1 24-20Q142 105 154 85Z"/>
<path d="M156 111l22-10m-18-29 8-6M121 136l13 1" stroke-width="2"/><path fill="${white}" d="M103 130l-17-7q-6 8 1 32l11 6 2-15ZM280 111l13 3 7 13-27 13q-11 1-5-15Z"/></g>${star(115,32,.75)}${star(311,85,.55)}${zap(209,141,160)}`;
if(id==='boek')content='<g transform="translate(44 4) scale(.63)">'+openBook+'</g>'+star(87,40,.76,'white')+zap(244,43,12);
if(id==='pen')content=`<g transform="rotate(-10 180 90)"><rect x="111" y="21" width="130" height="135" rx="8" fill="${ink}"/><rect x="105" y="15" width="130" height="135" rx="8" fill="${white}"/><path d="M131 16v134" stroke="${pink}"/><path d="M147 45h67m-67 17h53m-53 17h63m-63 17h42m-42 17h23"/><path d="M97 34h17M97 56h17M97 78h17M97 100h17M97 122h17" stroke-width="5"/></g><g transform="translate(-63 17) scale(.80)">${pencil}</g>${star(76,89,.74)}${star(275,119,.55,'white')}`;
if(id==='theater')content=`<g transform="rotate(-15 150 75)"><path fill="${white}" d="M93 18q55 25 111 0 4 110-56 118Q86 127 93 18Z"/><path fill="${ink}" d="M111 58q12-13 26 0-11 10-26 0Zm47 0q12-13 26 0-11 10-26 0Z"/><path d="M125 84q23 27 45 0-25 51-45 0Z" fill="${pink}"/></g><g transform="translate(100 26) rotate(15 150 75)"><path fill="${yellow}" d="M93 18q55 25 111 0 4 110-56 118Q86 127 93 18Z"/><path fill="${ink}" d="M111 61l26-9q-2 15-26 9Zm47-9 26 9q-23 7-26-9Z"/><path d="M129 100q19-36 39 0-19-13-39 0Z" fill="${ink}"/></g>${star(64,101,.7)}${zap(251,32,24)}`;
return svg('0 0 370 174',content,3.1)}
