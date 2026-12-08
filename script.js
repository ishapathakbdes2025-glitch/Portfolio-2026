// isha — portfolio interactions
{
const P=[
 {n:"01A",c:"3D / model",k:"SELF-PORTRAIT MODEL",t:"A cup full of northern lights",img:"assets/self-portrait.jpg",pos:"center",g:["assets/self-portrait.jpg","assets/self-portrait-process.jpg"],d:"A cup on an artist's palette overflowing with northern lights — my creativity, warmth and imagination, and the way my thoughts and passions flow into everything I create.",cv:'<div class="cover cv cv-cup"><span class="aur"></span><span class="pal"></span><span class="cup"></span></div>',fav:1},
 {n:"02A",c:"typography",k:"TYPOGRAPHY",t:"Dew Drop — my own typeface",img:"assets/dew-drop.jpg",pos:"center 20%",g:["assets/dew-drop.jpg"],d:"A font I designed from scratch. Its letters look like leaves holding water droplets, so I named it Dew Drop.",cv:'<div class="cover cv cv-dew"><i>Dew</i></div>'},
 {n:"03A",c:"illustration",k:"DIGITAL ART",t:"Storybook illustrations",img:"assets/storybook-6.jpg",pos:"center 92%",g:[1,2,3,4,5,6].map(n=>`assets/storybook-${n}.jpg`),d:"Drawings made in Procreate for a children's storybook — a little caterpillar's journey to becoming a butterfly.",cv:'<div class="cover cv cv-book"><span class="sun"></span><span class="hill"></span><span class="hill"></span></div>'},
 {n:"04A",c:"poster",k:"POSTER / INFOGRAPHIC",t:"La La Land infographic",img:"assets/lala-land-poster.jpg",pos:"center 8%",g:["assets/lala-land-poster.jpg"],d:"An infographic poster on the film La La Land.",cv:'<div class="cover cv cv-lala"><b>la la<br>land</b><ul><li></li><li></li><li></li><li></li></ul></div>'}
];
const cov=p=>p.img?`<div class="cover cv"><img src="${p.img}" alt="" loading="lazy" style="object-position:${p.pos}"></div>`:p.cv;
const sheet=document.getElementById('sheet'),chips=document.getElementById('chips');
sheet.innerHTML=P.map((p,i)=>`<button class="frame${p.fav?' fav':''}" data-c="${p.c}" data-i="${i}"><span class="top mono"><b>▸ ${p.n}</b><span>ROLL 02</span></span><span class="cw"><span class="bb">${cov(p)}<span class="ctv">click to view</span></span></span><span class="cat mono">${p.k}</span><span class="ttl">${p.t}</span><span class="desc">${p.d}</span></button>`).join('');
const cats=["all","3D / model","typography","illustration","poster"];
chips.innerHTML=cats.map((c,i)=>`<button class="chip" aria-pressed="${i===0}" data-c="${c}">${c}</button>`).join('');
chips.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;
 chips.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));
 sheet.querySelectorAll('.frame').forEach(f=>f.classList.toggle('hide',b.dataset.c!=="all"&&f.dataset.c!==b.dataset.c));});

const cs=document.getElementById('case');
sheet.addEventListener('click',e=>{const f=e.target.closest('.frame');if(!f)return;const p=P[f.dataset.i];
 document.getElementById('case-k').textContent=p.n+" · "+p.k;document.getElementById('case-t').textContent=p.t;document.getElementById('case-d').textContent=p.d;
 document.getElementById('case-c').innerHTML=p.g.map((s,i)=>`<img src="${s}" alt="${p.t}, image ${i+1}" loading="lazy">`).join('');document.querySelector('.case-in').scrollTop=0;
 cs.classList.add('open');document.getElementById('close').focus();});
const shut=()=>cs.classList.remove('open');
document.getElementById('close').onclick=shut;cs.addEventListener('click',e=>{if(e.target===cs)shut()});
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});

const SW=[["illustrator","Illustrator","logos, vectors, type"],["photoshop","Photoshop","posters, editing"],["procreate","Procreate","illustration"],["indesign","InDesign","layouts, editorial"],["premiere-pro","Premiere Pro","video edits"],["after-effects","After Effects","motion"]];
document.getElementById('sw').innerHTML=SW.map(([f,n,u])=>`<li><img src="assets/logos/${f}.png" alt=""><b>${n}</b><small>${u}</small></li>`).join('');

const PH=[1,2,3,4,5];
const strip=document.getElementById('strip');
strip.innerHTML=PH.map(n=>`<figure class="shot"><div class="ph"><img src="assets/photo-${n}.jpg" alt="Photo ${n}, shot on my phone" loading="lazy"></div><figcaption class="mono">▸ 0${n} · shot on my phone</figcaption></figure>`).join('');
const step=d=>strip.scrollBy({left:d*strip.querySelector('.shot').offsetWidth,behavior:'smooth'});
document.getElementById('prev').onclick=()=>step(-1);document.getElementById('next').onclick=()=>step(1);
strip.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let dn=false,dx=0,sl=0;
strip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn=true;dx=e.clientX;sl=strip.scrollLeft;strip.style.scrollSnapType='none'});
addEventListener('pointermove',e=>{if(dn)strip.scrollLeft=sl-(e.clientX-dx)});
addEventListener('pointerup',()=>{if(dn){dn=false;strip.style.scrollSnapType=''}});

const fit=()=>{const m=document.querySelector('.main'),t=m.querySelector('.title');t.style.fontSize='';const room=m.clientWidth*.94;for(const s of t.children){s.style.fontSize='';const w=s.scrollWidth;if(w>room)s.style.fontSize=parseFloat(getComputedStyle(s).fontSize)*room/w+'px'}};
(document.fonts?document.fonts.ready:Promise.resolve()).then(fit);const fro=new ResizeObserver(fit);fro.observe(document.querySelector('.main'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.id==='clap'?'snap':'in');io.unobserve(e.target)}}),{threshold:.45});
io.observe(document.getElementById('clap'));

const bg=document.getElementById('burger'),ln=document.getElementById('links');
bg.onclick=()=>{const o=ln.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.textContent=o?'close':'menu'};
ln.addEventListener('click',e=>{if(e.target.tagName==='A'){ln.classList.remove('open');bg.textContent='menu'}});
const cp=document.getElementById('copy');
cp.onclick=async()=>{try{await navigator.clipboard.writeText(document.getElementById('mail').textContent);cp.textContent='copied!'}catch(e){cp.textContent='select it ↖'}setTimeout(()=>cp.textContent='copy',1800)};
}
