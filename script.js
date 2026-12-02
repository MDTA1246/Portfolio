// XEROX JERRY — portfolio motion and navigation
const nav = document.getElementById('nav');
document.getElementById('menuBtn')?.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const typed=document.getElementById('typed');
const words=['SOFTWARE DEVELOPER','WEB DEVELOPER','FUTURE BUILDER'];
let wi=0,ci=0,erase=false;
function typeLoop(){
 if(!typed)return;
 const word=words[wi];
 typed.textContent=word.slice(0,ci);
 if(!erase&&ci<word.length){ci++;setTimeout(typeLoop,78)}
 else if(!erase){erase=true;setTimeout(typeLoop,1400)}
 else if(ci>0){ci--;setTimeout(typeLoop,34)}
 else{erase=false;wi=(wi+1)%words.length;setTimeout(typeLoop,320)}
}
typeLoop();

const observer=new IntersectionObserver((entries,obs)=>{
 entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target)}});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const progress=document.getElementById('progress');
const topBtn=document.getElementById('toTop');
window.addEventListener('scroll',()=>{
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.width=(max>0?scrollY/max*100:0)+'%';
 topBtn.classList.toggle('show',scrollY>550);
},{passive:true});
topBtn?.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

const spotlight=document.querySelector('.spotlight');
if(spotlight&&matchMedia('(pointer:fine)').matches){
 addEventListener('pointermove',e=>{spotlight.style.left=e.clientX+'px';spotlight.style.top=e.clientY+'px'},{passive:true});
}
if(window.lucide)lucide.createIcons();
