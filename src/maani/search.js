
// ===== الوضع الليلي =====
{const H=document.documentElement,mq=matchMedia('(prefers-color-scheme:dark)');
const set=d=>{H.classList.toggle('dk',d);$('tc').content=d?'#10201F':'#FBF6EA';$('thl').textContent=d?'نهاري':'ليلي';$('thm').setAttribute('aria-label',d?'الوضع النهاري':'الوضع الليلي')};
set(H.classList.contains('dk'));
$('thm').onclick=()=>{const d=!H.classList.contains('dk');set(d);try{localStorage.setItem('maani-theme',d?'dark':'light')}catch(x){}hit(d?'layli':'nahari')};
mq.addEventListener&&mq.addEventListener('change',e=>{let t;try{t=localStorage.getItem('maani-theme')}catch(x){}if(!t)set(e.matches)})}
// ===== البحث: النتائج من نص البطاقات المعتمد فقط =====
const nz=t=>t.replace(/<br>/g,' ').replace(/<[^>]+>/g,'').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064A\s]/g,' ').replace(/\s+/g,' ').trim();
// كلمات يكتبها الناس ولا ترد بلفظها في البطاقة، للوصول إليها فقط ولا تُعرض
const AKA={takbir:'تكبيره الاحرام اكبر تكبيرات',istiftah:'استفتاح افتتاح بدايه الصلاه ثناء جد',fatiha:'فاتحه سوره الحمد ام الكتاب بسمله امين',ruku:'ركوع راكع اركع تسبيح',raf:'اعتدال رفع ربنا لك الحمد القيام من الركوع',sujud:'سجود ساجد اسجد سجده تسبيح',jalsa:'جلسه جلوس بين السجدتين استغفار مغفره',tashahhud:'تشهد تحيات شهاده تحيه',salah:'صلاه ابراهيميه الصلاه علي النبي محمد ابراهيم',dua:'دعاء استعاذه تعوذ قبر دجال جهنم نار اربع',salam:'تسليم سلام تسليمه خاتمه الصلاه'};
const STOP=new Set('ما معني معاني ماذا في من عن علي الي هو هي هل وش ايش يعني كيف نقول اقول تقول قول تفسير شرح كلمه لماذا متي او ثم'.split(' '));
const root=w=>{let x=w;if(x.length>4)x=x.replace(/^[وفبلك](?=ال)/,'');if(x.length>3&&x.startsWith('لل'))x=x.slice(2);if(x.length>4&&x.startsWith('ال'))x=x.slice(2);return x};
const UN=[];C.forEach((c,i)=>{
 c.m.forEach((m,j)=>{const p=m[0]||c.say.filter((x,k,a)=>a.indexOf(x)===k).join('<br>');UN.push({i,j,p,x:m[1],P:nz(p),X:nz(m[1]),T:nz(c.n+' '+c.t),A:j?'':AKA[c.id]||''})});
 // أسطر الذكر التي لا ترد في سطور المعاني (مثل «ومن عذاب القبر»)
 {const PP=c.m.map(m=>nz(m[0]||c.say.join(' '))).join(' | ');[...new Set(c.say)].forEach(l=>{if(!PP.includes(nz(l)))UN.push({i,j:'say',p:l,x:'',P:nz(l),X:'',T:'',A:''})})}
 if(c.amin)UN.push({i,j:'am',p:c.amin[0],x:c.amin[1],P:nz(c.amin[0]),X:nz(c.amin[1]),T:'',A:''});
 if(c.nt)UN.push({i,j:'nt',p:'',x:c.nt,P:'',X:nz(c.nt),T:'',A:''})});
function find(q){const full=nz(q);let W=full.split(' ').filter(w=>w.length>1&&!STOP.has(w));if(!W.length)W=full.split(' ').filter(w=>w.length>1);if(!W.length)return[];
 const has=(s,w)=>{const k=root(w);return s.split(' ').some(t=>{const u=root(t),v=u.replace(/^[وف](?=.{3})/,'');return u.startsWith(k)||v.startsWith(k)||(k.length>3&&u.includes(k))})};
 return UN.map(u=>{let s=0,n=0;for(const w of W){const a=has(u.P,w)?6:has(u.T,w)?4:has(u.A,w)?3:has(u.X,w)?2:0;if(a)n++;s+=a}if(full.length>4&&u.P.includes(full))s+=9;return{u,s,n}}).filter(r=>r.n===W.length||(W.length>2&&r.n>=W.length-1)).filter((r,k,L)=>r.u.j!=='say'||!L.some(o=>o.u.i===r.u.i&&o.u.j!=='say'&&o.n>=r.n)).sort((a,b)=>b.n-a.n||b.s-a.s||a.u.i-b.u.i).slice(0,8)}
function mk(html,W){return html.split(/(<br>|\s+)/).map(t=>{if(t==='<br>'||!t.trim())return t;const u=root(nz(t)),v=u.replace(/^[وف](?=.{3})/,'');return u&&W.some(w=>u.startsWith(w)||v.startsWith(w)||(w.length>3&&u.includes(w)))?`<mark>${t}</mark>`:t}).join('')}
const cl=t=>t.replace(/[﴿﴾]/g,''),SUG=['وتعالى جدك','التحيات','سمع الله لمن حمده','حميد مجيد','فتنة المحيا','رب اغفر لي'];
const sug=()=>`<div class="sxq">${SUG.map(x=>`<button type="button" data-sg="${x}">${x}</button>`).join('')}</div>`;
let R0=[],aft=null,tm;
function draw(){const q=$('sxi').value.trim(),B=$('sxr');if(!q){B.innerHTML='<p class="sxh">اكتب كلمة أو جزءا من ذكر<br>أو اختر من هذه</p>'+sug();return}
 R0=find(q);clearTimeout(tm);
 if(!R0.length){B.innerHTML='<p class="sxh">لم أجد هذه الكلمة في البطاقات<br>جرّب كلمة مما تقوله في صلاتك</p>'+sug()+'<a class="sxl" href="'+(TRIAL?'/arihna/tajriba-jadid/':'/arihna/')+'">تبحث عن حكم؟ ابحث في «أرحنا بها»</a>';tm=setTimeout(()=>hit('bahth-la-natija'),1500);return}
 const W=nz(q).split(' ').filter(w=>w.length>1&&!STOP.has(w)).map(root);
 B.innerHTML=R0.map(({u},k)=>`<button type="button" class="sxc" data-rs="${k}" style="--k:${k}"><em>${C[u.i].n}</em>${u.p?`<i>${mk(cl(u.p),W)}</i>`:''}${u.x?`<span>${mk(u.x,W)}</span>`:''}<u>افتح البطاقة${aL}</u></button>`).join('');tm=setTimeout(()=>hit('bahth'),1500)}
function openS(){if(!$('sx').hidden)return;$('sx').hidden=false;$('sxo').setAttribute('aria-expanded','true');document.body.style.overflow='hidden';draw();$('sxi').focus();try{history.pushState({sx:1},'')}catch(x){}}
function hideS(){if($('sx').hidden)return;$('sx').hidden=true;$('sxo').setAttribute('aria-expanded','false');document.body.style.overflow='';$('sxi').blur();if(aft){const f=aft;aft=null;f()}else $('sxo').focus({preventScroll:true})}
const closeS=()=>{if(history.state&&history.state.sx)history.back();else hideS()};
addEventListener('popstate',hideS);addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('sx').hidden)closeS()});
$('sxo').onclick=openS;$('sxx').onclick=closeS;$('sxi').addEventListener('input',draw);$('sxi').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});
$('sxr').addEventListener('click',e=>{let b;if(b=e.target.closest('[data-sg]')){$('sxi').value=b.dataset.sg;draw();$('sx').scrollTop=0;return}
 if(b=e.target.closest('[data-rs]')){const u=R0[+b.dataset.rs].u;aft=()=>setTimeout(()=>{show(u.i);try{history.replaceState(null,'','#'+C[u.i].id)}catch(x){}const el=u.j==='am'?document.querySelector('.am'):u.j==='nt'?document.querySelector('.nt'):u.j==='say'?null:document.querySelectorAll('.in .m')[u.j];goRow();if(el){const r=el.getBoundingClientRect();if(r.bottom>innerHeight-20)scrollTo({top:r.top+scrollY-innerHeight*.35});el.classList.add('hitm')}hit('bahth-fath')},90);closeS()}});
