window.SITE_DATA.then(function([PRODUCTS,PROJECTS,RECOMMENDATIONS]){
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,TOUCH=matchMedia('(hover:none)').matches;
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
PRODUCTS=PRODUCTS||[];PROJECTS=PROJECTS||[];RECOMMENDATIONS=RECOMMENDATIONS||[];

let p=0;const pc=$('#pc'),pb=$('#pb');
const t=setInterval(()=>{p=Math.min(100,p+Math.ceil(Math.random()*9));pc.textContent=p;pb.style.width=p+'%';
 if(p>=100){clearInterval(t);setTimeout(()=>{$('#pre').classList.add('done');document.body.classList.remove('loading');document.body.classList.add('ready')},250)}},RM?1:35);

const ICON='<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5l4 7 4-7M12 5l4 7 4-7M4 12l4 7 4-7M12 12l4 7 4-7"/></svg></span>';
const words=['Knitwear','Fit','Yarn','Gauge','Sampling','Approvals','Marks & Spencer','Walmart','Zara','Quality'];
$('#mq').innerHTML=[...words,...words,...words].map(w=>'<span>'+esc(w)+'</span>'+ICON).join('');

const abt=$('#abt');let red=false;
abt.innerHTML=abt.textContent.split(/(\s+)/).map(w=>{if(!w.trim())return w;const st=w.startsWith('*'),en=w.endsWith('*');if(st)red=true;const c=red;if(en)red=false;return '<span class="w'+(c?' r':'')+'">'+esc(w.replace(/\*/g,''))+'</span>'}).join('');
const ws=abt.querySelectorAll('.w');

const CATS=[
 ["mens","Men's Knitwear","Marks &amp; Spencer · Menswear","MW","Menswear","Marks &amp; Spencer","Polos, half zips, cardigans and Christmas jumpers I worked on. I managed fit, yarn and quality from development through to sealing."],
 ["kids","Kids Knitwear","Marks &amp; Spencer · Girlswear, Boyswear &amp; Schoolwear","KW","Kidswear","Marks &amp; Spencer","Fair Isle, novelty and rugby styles for kids that I worked on, balancing fun design with safety, comfort and durability."],
 ["baby","Baby Knitwear","Marks &amp; Spencer · Babywear","BW","Babywear","Marks &amp; Spencer","Soft outfits, sets and booties for newborns and babies that I worked on, with a focus on softness, safety and gentle construction."],
 ["walmart","Walmart","Epic Group · D23 Men's &amp; D26 Toddler","WM","Walmart","Epic Group · Walmart USA","Merchandising for Walmart USA's men's and toddler departments across four in-house factories."],
 ["zara","Zara","Fashion Tex Inc · Zara &amp; Pull&amp;Bear","ZR","Zara","Fashion Tex Inc · Zara &amp; Pull&amp;Bear","Product development and sourcing for Zara and Pull&amp;Bear, including outerwear and special textile products."]];

const lb=$('#lb');function openLB(src){lb.firstChild.src=src;lb.classList.add('on')}lb.onclick=()=>lb.classList.remove('on');
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');const n=e.target.querySelector('[data-n]');if(n)count(n);io.unobserve(e.target)}}),{threshold:.12});
function count(el){const to=+el.dataset.n;let v=0;const s=setInterval(()=>{v++;el.textContent=v;if(v>=to)clearInterval(s)},120)}

$('#shows').innerHTML=CATS.map((c,i)=>{const ps=PRODUCTS.filter(x=>x.cat===c[0]&&x.img);const pp=ps[0];
 let strip='';
 if(i<2&&ps.length){const loop=[];while(loop.length<12)loop.push(...ps);const all=[...loop,...loop];
  strip=`<div class="strip ${i===0?'ltr':'rtl'}"><p class="lbl">${i===0?'→ ':'← '}${c[4].toUpperCase()} I WORKED ON · HOVER TO PAUSE</p><div class="trk">${all.map(q=>`<figure data-src="${esc(q.img)}"><img loading="lazy" src="${esc(q.img)}" alt="${esc(q.name)} – ${c[4]} by Lisun Rahman"><figcaption>${esc(q.name)}</figcaption></figure>`).join('')}</div></div>`}
 return `<div class="show s${i%3+1}"><div class="rep" data-dir="${i%2?1:-1}">${('<span>'+c[4]+'</span>').repeat(4)}</div>
 <div class="tx"><div class="idx"><b>0${i+1} / WORKS DONE</b><em>(${String(ps.length).padStart(2,'0')} pieces)</em></div>
 <div class="brand">${c[5]}</div><h3>${c[4]}</h3><p>${c[6]}</p><a class="b go" href="#work" data-i="${i}"><span class="roll"><span>View all ${c[4]} →</span><span>View all ${c[4]} →</span></span></a></div>
 <div class="pic" ${pp?`data-src="${esc(pp.img)}"`:''}>${pp?`<img src="${esc(pp.img)}" alt="${esc(pp.name)} – ${c[4]} by Lisun Rahman">`:'<div class="ph0">[ PHOTOS COMING SOON ]</div>'}</div>${strip}</div>`}).join('');
$$('.go').forEach(a=>a.addEventListener('click',()=>show(+a.dataset.i)));
$$('.pic[data-src],.strip figure').forEach(f=>f.onclick=()=>openLB(f.dataset.src));

$('#plist').innerHTML=PROJECTS.map((pr,i)=>{const ph=(pr.photos||[]).filter(Boolean);
 const paras=String(pr.text||'').split(/\n\s*\n/).map(x=>'<p>'+esc(x)+'</p>').join('');
 return `<div class="prj"><div class="tx2"><div class="pn">${String(i+1).padStart(2,'0')}</div><h3>${esc(pr.title)}</h3><div class="how">DESCRIPTION</div>${paras}</div>
 <div class="pg"><div class="main">${ph.length?`<img src="${esc(ph[0])}" alt="${esc(pr.title)} by Lisun Rahman"><span class="cnt3">1 / ${ph.length}</span>`:'<div class="ph0">[ PROJECT IMAGES COMING SOON ]</div>'}</div>
 ${ph.length>1?`<div class="thumbs">${ph.map((s,k)=>`<button type="button" aria-label="Photo ${k+1}" aria-current="${k===0}" data-k="${k}"><img loading="lazy" src="${esc(s)}" alt=""></button>`).join('')}</div>`:''}</div></div>`}).join('');
$$('.prj').forEach((el,i)=>{io.observe(el);const ph=(PROJECTS[i].photos||[]).filter(Boolean);const main=el.querySelector('.main img'),cn=el.querySelector('.cnt3');
 if(main)el.querySelector('.main').onclick=()=>openLB(main.src);
 el.querySelectorAll('.thumbs button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;main.style.opacity=0;setTimeout(()=>{main.src=ph[k];main.style.opacity=1},200);cn.textContent=(k+1)+' / '+ph.length;el.querySelectorAll('.thumbs button').forEach(x=>x.setAttribute('aria-current',x===b))})});

$$('.rv,.show').forEach(el=>io.observe(el));

const HP=PRODUCTS.filter(x=>x.img);
const hx=$('#helix'),N=HP.length;$('#ht').textContent=String(N).padStart(2,'0');
hx.innerHTML=HP.map(q=>`<div class="it"><img loading="lazy" src="${esc(q.img)}" alt="${esc(q.name)}"></div>`).join('');
const its=[...hx.children];its.forEach((el,i)=>el.onclick=()=>openLB(HP[i].img));

const tabs=$('.tabs'),g=$('.grid'),pt=$('.pt');
CATS.forEach((c,i)=>{const n=PRODUCTS.filter(x=>x.cat===c[0]).length;const b=document.createElement('button');b.className='tab';b.type='button';b.setAttribute('role','tab');b.innerHTML=c[1]+(n?'<sup>'+n+'</sup>':'');b.onclick=()=>show(i);tabs.appendChild(b)});
function card(id,q){return `<div class="card" tabindex="0"><div class="ph"><span class="id">${id}</span>${q&&q.img?`<img loading="lazy" src="${esc(q.img)}" alt="${esc(q.name)} – knitwear by Lisun Rahman">`:'[ PHOTO COMING SOON ]'}<div class="nm">${q?esc(q.name):'Product name'}</div></div><div class="spec"><div class="r"><span>Gauge</span><span>${q?esc(q.gauge||'–'):'–'}</span></div><div class="r"><span>Yarn</span><span>${q?esc(q.yarn||'–'):'–'}</span></div><div class="r"><span>My role</span><span>${q?esc(q.role||'–'):'–'}</span></div></div></div>`}
function tilt(el){if(TOUCH||RM)return;el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`});el.addEventListener('mouseleave',()=>el.style.transform='')}
function show(i){const c=CATS[i];pt.innerHTML='<b>'+c[1]+'</b> · '+c[2];[...tabs.children].forEach((x,k)=>x.setAttribute('aria-selected',k===i));
 const list=PRODUCTS.filter(x=>x.cat===c[0]);let h='';if(!list.length)for(let n=1;n<=3;n++)h+=card(c[3]+'-0'+n,null);
 list.forEach((q,n)=>h+=card(c[3]+'-'+String(n+1).padStart(2,'0'),q));g.innerHTML=h;
 g.querySelectorAll('.card').forEach((el,k)=>{el.style.transitionDelay=(k%4)*.08+'s';io.observe(el);tilt(el)});
 g.querySelectorAll('img').forEach(im=>im.onclick=()=>openLB(im.src));hoverables()}

const tg=$('#tgrid');
tg.innerHTML=RECOMMENDATIONS.map(r=>{const ini=String(r.name||'').split(' ').map(x=>x[0]||'').join('').slice(0,2).toUpperCase();
 return `<div class="tc">${r.photo?`<img class="av" src="${esc(r.photo)}" alt="${esc(r.name)}">`:`<div class="av">${esc(ini)}</div>`}<q>${esc(r.text)}</q><div class="ft"><div><b>${esc(r.name)}</b><small>${esc(r.role)}</small></div><div class="co">${esc(r.company)}</div></div></div>`}).join('');
tg.querySelectorAll('.tc').forEach((el,k)=>{el.style.transitionDelay=k*.12+'s';io.observe(el)});

const c1=$('#c1'),c2=$('#c2');let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;c1.style.transform=`translate(${mx-4}px,${my-4}px)`});
function hoverables(){$$('img').forEach(el=>{if(el.closest('.me')||el.closest('.thumbs'))return;el.onmouseenter=()=>{c2.classList.add('big');c2.textContent='VIEW'};el.onmouseleave=()=>{c2.classList.remove('big');c2.textContent=''}})}
if(!TOUCH)$$('a.b').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.35}px`});
 b.addEventListener('mouseenter',()=>c2.style.opacity=0);b.addEventListener('mouseleave',()=>{b.style.translate='';c2.style.opacity=1})});

const par=$$('[data-sp]'),jobs=$$('.job'),mq=$('#mq'),prog=$('#prog'),spw=$('#spw'),hc=$('#hc'),vw=$$('.vis .wd'),showEls=$$('.show');
let mqx=0,lastY=scrollY,vel=0;const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function loop(){
 cx+=(mx-cx)*.15;cy+=(my-cy)*.15;c2.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`;
 const y=scrollY,H=innerHeight,h=document.documentElement.scrollHeight-H;prog.style.width=(y/h*100)+'%';
 vel+=((y-lastY)-vel)*.1;lastY=y;
 if(!RM){
  par.forEach(el=>{const s=+el.dataset.sp,x=+(el.dataset.x||0);el.style.transform=`translate(${y*x}px,${y*s}px)`});
  mqx-=.8+Math.abs(vel)*.3;const w=mq.scrollWidth/3;if(-mqx>w)mqx+=w;mq.style.transform=`translateX(${mqx}px)`;
  jobs.forEach((j,i)=>{const nx=jobs[i+1];if(!nx)return;const r=nx.getBoundingClientRect(),d=clamp(1-(r.top-H*.2)/(H*.7),0,1);j.style.transform=`scale(${1-d*.06})`;j.style.filter=`brightness(${1-d*.45})`});
  const sr=spw.getBoundingClientRect(),pr=clamp(-sr.top/(sr.height-H),0,1);
  const W=its[0]?its[0].offsetWidth:150,Rr=Math.max(W*1.9,Math.min(innerWidth*.34,460)),step=45,gap=W*.42;
  its.forEach((el,i)=>{const a=i*step-pr*(N-1)*step,yy=(i-pr*(N-1))*gap,f=(Math.cos(a*Math.PI/180)+1)/2;
   el.style.transform=`rotateY(${a}deg) translateZ(${Rr}px) translateY(${yy}px)`;el.style.opacity=clamp(1-Math.abs(yy)/(H*.55),0,1)*(.25+.75*f);el.style.filter=`brightness(${.35+.65*f})`;el.style.zIndex=Math.round(f*100)});
  hx.style.transform='rotateX(-8deg)';hc.textContent=String(Math.round(pr*Math.max(N-1,0))+1).padStart(2,'0');
  showEls.forEach(s=>{const r=s.getBoundingClientRect();if(r.bottom<0||r.top>H)return;const q=(r.top+r.height/2-H/2)/H;
   const rep=s.querySelector('.rep');rep.style.transform=`translate(${q*40*rep.dataset.dir-20}vw,-50%)`;
   const im=s.querySelector('.pic img');if(im)im.style.transform=`translateY(${-10+q*16}%)`});
 }
 const ar=abt.getBoundingClientRect(),pr2=clamp((H*.85-ar.top)/(ar.height+H*.3),0,1),on=Math.floor(pr2*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<on||RM));
 vw.forEach(w=>{const r=w.getBoundingClientRect();w.classList.toggle('on',RM||(r.top<H*.7&&r.bottom>H*.15))});
 requestAnimationFrame(loop)}
show(0);hoverables();loop();
});
