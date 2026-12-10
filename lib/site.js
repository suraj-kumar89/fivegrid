// @ts-nocheck
/* Client behaviour for the Fivegrids home page: 3D hero, live demos, planner, lead form, scroll effects.
   The page markup and content are rendered on the server; this only adds behaviour. */
export function initSite(THREE){
if(document.body.dataset.fgInit)return;
document.body.dataset.fgInit='1';

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=id=>document.getElementById(id);
const I={
  inbox:'<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
  ai:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  db:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  pay:'<path d="M20 6L9 17l-5-5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'
};
const ic=(k,sw)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw||1.5}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

/* header + clock */
const hdr=$('hdr');
const tickClock=()=>{try{$('clock').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST'}catch(e){}};
tickClock();setInterval(tickClock,30000);

/* marquee */

const words=[...document.querySelectorAll('.state .w')];

/* hero 3D */
let glOk=false;
try{
  if(!THREE)throw 0;
  const canvas=$('gl');
  const R=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  R.setClearColor(0x050507,1);
  glOk=true;
  const scene=new THREE.Scene();
  scene.fog=new THREE.Fog(0x050507,14,40);
  const cam=new THREE.PerspectiveCamera(34,1,.1,100);
  const small=innerWidth<760;
  const COLS=small?26:52,ROWS=small?34:30,N=COLS*ROWS,GAP=.62;
  const geo=new THREE.BoxGeometry(.54,1,.54);
  const mat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.32,metalness:.75});
  const mesh=new THREE.InstancedMesh(geo,mat,N);scene.add(mesh);
  scene.add(new THREE.HemisphereLight(0xcfd6ff,0x050507,.35));
  const key=new THREE.DirectionalLight(0xffffff,1.1);key.position.set(-8,14,6);scene.add(key);
  const rim=new THREE.DirectionalLight(0x9aa6c8,.6);rim.position.set(6,4,-14);scene.add(rim);
  const pl=new THREE.PointLight(0xe8ecff,2.4,9,1.8);scene.add(pl);
  const opl=new THREE.PointLight(0xe0692f,4,7,1.6);scene.add(opl);
  const dummy=new THREE.Object3D(),col=new THREE.Color(),base=new THREE.Color(0x1c1d22),hi=new THREE.Color(0xd9dbe2),orc=new THREE.Color(0xe0692f);
  const OC=Math.round(COLS*(small?.64:.7)),OR=Math.round(ROWS*(small?.22:.42));
  const ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),0),hit=new THREE.Vector3(),ndc=new THREE.Vector2();
  const target=new THREE.Vector3(),cur=new THREE.Vector3();
  let moved=0,vis=true;const t0=performance.now();
  const size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,small?1.5:2));R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<760?50:32;cam.position.set(w<760?0:2,w<760?7.5:9.5,w<760?9:15);cam.lookAt(w<760?0:1.5,w<760?-3.2:0,w<760?-9:-4);cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(size);ro.observe(canvas);size();
  const hero=canvas.parentElement;
  hero.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ndc,cam);if(ray.ray.intersectPlane(plane,hit)){target.copy(hit);moved=performance.now()}});
  const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting});io.observe(hero);
  const ox=(OC-COLS/2+.5)*GAP,oz=(OR-ROWS/2+.5)*GAP-4;
  const frame=now=>{
    if(!still)requestAnimationFrame(frame);
    if(!vis&&!still)return;
    const t=(now-t0)/1000;
    if(now-moved>3000)target.set(Math.sin(t*.22)*COLS*GAP*.3,0,small?Math.cos(t*.17)*3-9:Math.cos(t*.17)*4-4);
    cur.lerp(target,.045);
    pl.position.set(cur.x,2.2,cur.z);
    const oh=2.1+Math.sin(t*1.6)*.35;
    opl.position.set(ox,oh+.6,oz);
    let i=0;
    for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
      const x=(c-COLS/2+.5)*GAP,z=(r-ROWS/2+.5)*GAP-4;
      const dx=x-cur.x,dz=z-cur.z,d2=dx*dx+dz*dz;
      const wave=(Math.sin(x*.5+t*.6)+Math.cos(z*.55+t*.45))*.16;
      const lift=1.9*Math.exp(-d2/3.2);
      let h=Math.max(.08,.32+wave+lift);
      const isO=c===OC&&r===OR;
      if(isO)h=oh;
      dummy.position.set(x,h/2-.9,z);dummy.scale.set(1,h,1);dummy.updateMatrix();
      mesh.setMatrixAt(i,dummy.matrix);
      if(isO)col.copy(orc);else col.copy(base).lerp(hi,Math.min(1,lift/1.9)*.85);
      mesh.setColorAt(i,col);i++;
    }
    mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;
    R.render(scene,cam);
  };
  requestAnimationFrame(frame);
}catch(e){glOk=false}
if(!glOk)document.documentElement.classList.add('nogl');

/* services index */

/* workflow */
const wf=[['inbox','Lead captured','0.0s'],['ai','AI qualifies','4.2s'],['db','CRM updated','6.1s'],['doc','Proposal sent','2m'],['pay','Payment received','day 3']];
$('wf').insertAdjacentHTML('beforeend',wf.map((n,i)=>`<div class="node${i===wf.length-1?' fin':''}"><b>${ic(n[0])}</b><span>${n[1]}</span><small>${n[2]}</small></div>`).join(''));
const nodes=[...document.querySelectorAll('.node')],run=$('run');
const logs=['<em>lead.created</em>  Meta form · Priya S · Pune','<em>ai.score</em>  intent 86/100 · budget ₹4 to 6L','<em>crm.update</em>  assigned to sales · stage Qualified','<em>proposal.sent</em>  PDF delivered on WhatsApp','<em>payment.paid</em>  ₹50,000 received · invoice issued'];
let ws=0;
const wfTick=()=>{nodes.forEach((n,i)=>n.classList.toggle('on',i<ws));run.style.width=ws?((ws-1)/(wf.length-1)*76)+'%':'0';$('log').innerHTML=logs.slice(0,ws).slice(-4).map(l=>`<div>${l}</div>`).join('');ws=ws>=wf.length+1?0:ws+1};
if(still){ws=wf.length;wfTick()}else{wfTick();setInterval(wfTick,1300)}

/* chat */
const convo=[['u','Hi, do you deliver to Gurgaon?'],['a','Yes. Gurgaon orders arrive in 1 to 2 days, and delivery is free above ₹999.'],['u','Can I pay cash on delivery?'],['a','You can. Shall I add the Classic Gift Box to your cart?']];
const chat=$('chat');let ci=0;
const chatStep=()=>{if(ci>=convo.length){chat.innerHTML='';ci=0}
  const [w,tx]=convo[ci];const m=document.createElement('div');m.className='msg '+w;
  if(w==='a'){m.innerHTML='<span class="dots"><i></i><i></i><i></i></span>';setTimeout(()=>{m.textContent=tx},900)}else m.textContent=tx;
  chat.appendChild(m);while(chat.children.length>4)chat.firstChild.remove();ci++};
chatStep();chatStep();if(!still)setInterval(chatStep,2400);

/* code */
const src=['<span class="k">export default function</span> <span class="c">Home</span>() {','  <span class="k">return</span> (','    &lt;<span class="c">Nav</span> /&gt;','    &lt;<span class="c">Hero</span>','      title=<span class="s">"Made to last"</span>','      subtitle=<span class="s">"Free delivery"</span>','    /&gt;','    &lt;<span class="c">Button</span>&gt;<span class="s">Shop now</span>&lt;/Button&gt;','    &lt;<span class="c">Products</span> grid={3} /&gt;','  )','}'];
const site=[...$('site').children],steps=[2,4,5,6,7,9];let li=0;
const codeTick=()=>{if(li>src.length+4)li=0;
  $('code').innerHTML=src.slice(0,Math.min(li,src.length)).join('\n')+(li<=src.length?'<span class="cur"></span>':'');
  site.forEach((p,i)=>p.classList.toggle('hide',li<(steps[i]||0)));li++};
if(still){li=src.length+1;codeTick()}else{codeTick();setInterval(codeTick,520)}

/* dashboard */
$('dash').innerHTML=`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:22px">${[['Revenue today','₹4.82L','k1'],['Orders','312','k2'],['Collected','94%','k3']].map(k=>`<div style="padding:14px 16px;border-radius:12px;box-shadow:0 0 0 1px var(--hair) inset"><div style="font:11px var(--font-mono),monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--low)">${k[0]}</div><div id="${k[2]}" style="font:300 clamp(20px,2.2vw,28px) var(--font-sora),sans-serif;letter-spacing:-.03em;margin-top:6px;font-variant-numeric:tabular-nums">${k[1]}</div></div>`).join('')}</div><div style="position:relative;height:150px"><svg id="spark" style="position:absolute;inset:0;width:100%;height:100%"></svg></div><div style="margin-top:12px;font:11px var(--font-mono),monospace;color:var(--low)">Sample dashboard · illustrative figures</div>`;
const sp=$('spark');let ph=0;
const drawSpark=()=>{const W=sp.clientWidth,H=sp.clientHeight;if(!W)return;const n=30,pts=[];for(let i=0;i<n;i++){const y=.55-.32*(i/n)+.12*Math.sin(i*.7+ph)+.05*Math.sin(i*1.9+ph*1.3);pts.push([i/(n-1)*W,Math.max(6,Math.min(H-6,y*H))])}
  const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');const l=pts[n-1];
  sp.innerHTML=`<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f2f4" stop-opacity=".18"/><stop offset="1" stop-color="#f2f2f4" stop-opacity="0"/></linearGradient></defs>${[.25,.5,.75].map(g=>`<line x1="0" x2="${W}" y1="${g*H}" y2="${g*H}" stroke="#ffffff0f"/>`).join('')}<path d="${d} L${W} ${H} L0 ${H}Z" fill="url(#ga)"/><path d="${d}" fill="none" stroke="#f2f2f4" stroke-width="1.5"/><circle cx="${l[0]-4}" cy="${l[1]}" r="4" fill="#e0692f"/><circle cx="${l[0]-4}" cy="${l[1]}" r="10" fill="#e0692f" opacity=".2"/>`};
const sro=new ResizeObserver(drawSpark);sro.observe(sp);
if(!still)setInterval(()=>{ph+=.35;drawSpark();$('k2').textContent=300+Math.round(Math.random()*24)},1800);

/* phone */
const phs=['Confirmed','Preparing','On the way','Delivered'],eta=['32 min','24 min','9 min','Delivered'];let pi=0;
const stps=[...document.querySelectorAll('.stp')];
const phTick=()=>{stps.forEach((s,i)=>s.classList.toggle('ok',i<=pi));$('pst').textContent=phs[pi];$('eta').textContent=eta[pi];$('pbar').style.width=(25+pi*25)+'%';$('pb').classList.toggle('done',pi===3);pi=(pi+1)%4};
phTick();if(!still)setInterval(phTick,1800);

/* industries */
/* problem, spec, compare, models */
const CK='<svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>',XX='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',AR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
document.querySelectorAll('[data-model]').forEach(b=>b.addEventListener('click',()=>{const m=$('fm');if(!m.value)m.value=`I am interested in the ${b.dataset.model} model. `}));

/* process */
const pss=[...document.querySelectorAll('.ps')],fill=$('fill'),procEl=$('proc');

/* planner */
const types=[['Website',[3,5],['Design','Development','SEO setup']],['Ecommerce store',[4,7],['Store design','Payments','Catalogue setup']],['Mobile app',[8,14],['UX design','iOS and Android','Store release']],['AI automation',[2,5],['Workflow mapping','Integrations','Monitoring']],['Custom software',[6,12],['Architecture','Admin panel','Cloud hosting']]];
const feats=[['AI chatbot',[1,2]],['CMS for your team',[1,1]],['Payments',[1,1]],['CRM integration',[1,2]],['Multi language',[1,2]],['Analytics dashboard',[1,2]]];
let ty=0;const on=new Set([0]);
$('types').innerHTML=types.map((t,i)=>`<button type="button" class="opt" id="ty${i}">${t[0]}</button>`).join('');
$('feats').innerHTML=feats.map((f,i)=>`<button type="button" class="opt" id="ft${i}">${f[0]}</button>`).join('');
const plan=()=>{
  const t=types[ty];let lo=t[1][0],hi=t[1][1];
  on.forEach(i=>{lo+=feats[i][1][0]*.5;hi+=feats[i][1][1]*.6});
  lo=Math.round(lo);hi=Math.max(lo+1,Math.round(hi));
  $('wk').innerHTML=`${lo} to ${hi}<small>weeks</small>`;
  const ph=[['Discover',.12],['Design',.22],['Build',.5],['Launch',.16]];
  $('tl').innerHTML=ph.map(p=>`<div><span>${p[0]}</span><s><i style="width:${Math.min(100,p[1]*190)}%"></i></s><b>${Math.max(.5,Math.round(hi*p[1]*2)/2)} wk</b></div>`).join('');
  $('inc').innerHTML=[...t[2],...[...on].map(i=>feats[i][0])].map(x=>`<span>${x}</span>`).join('');
  document.querySelectorAll('#types .opt').forEach((b,i)=>b.setAttribute('aria-pressed',i===ty));
  document.querySelectorAll('#feats .opt').forEach((b,i)=>b.setAttribute('aria-pressed',on.has(i)));
};
$('types').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;ty=+b.id.slice(2);plan()});
$('feats').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;const i=+b.id.slice(2);on.has(i)?on.delete(i):on.add(i);plan()});
plan();
$('sendplan').addEventListener('click',()=>{$('fm').value=`I want to build: ${types[ty][0]}${on.size?', with '+[...on].map(i=>feats[i][0]).join(', '):''}. Estimated timeline: ${$('wk').textContent.replace('weeks',' weeks')}.`});

/* faq */

/* form */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
/* first touch attribution */
{const q=new URLSearchParams(location.search),keys=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid'];
 if(!ss.get('fg_src')){const src={};keys.forEach(k=>{if(q.get(k))src[k]=q.get(k).slice(0,200)});src.referrer=(document.referrer||'').slice(0,300);src.landing=location.pathname;ss.set('fg_src',JSON.stringify(src))}}
const f=$('f'),fbtn=$('fsend'),ferr=$('ferr');
const fields={fn:v=>v.length>=2||'Please enter your name.',fp:v=>{const d=v.replace(/\D/g,'');return(d.length>=10&&d.length<=13)||'Please enter a valid phone or WhatsApp number.'},fm:v=>v.length>=10||'Tell us a little about what you want to build.'};
const check=id=>{const el=$(id),r=fields[id](el.value.trim());const bad=r!==true;el.setAttribute('aria-invalid',bad);el.closest('label').classList.toggle('bad',bad);return bad?r:''};
Object.keys(fields).forEach(id=>$(id).addEventListener('blur',()=>{if($(id).value)check(id)}));
const saveLead=async lead=>{
  const r=await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...lead,website:$('fw').value})});
  if(!r.ok)return false;
  const j=await r.json().catch(()=>({}));
  return j.ok===true;
};
const showThanks=nm=>{$('ty-name').textContent=nm?`Thank you, ${nm}.`:'Thank you.';$('thanks').hidden=false;document.body.classList.add('lock');$('thanks').focus()};
f.addEventListener('submit',async e=>{
  e.preventDefault();
  if($('fw').value)return;
  const errs=Object.keys(fields).map(check).filter(Boolean);
  if(errs.length){ferr.textContent=errs[0];f.querySelector('[aria-invalid=true]').focus();return}
  ferr.textContent='';fbtn.disabled=true;fbtn.dataset.t=fbtn.innerHTML;fbtn.textContent='Sending…';
  let src={};try{src=JSON.parse(ss.get('fg_src')||'{}')}catch(x){}
  const lead={name:$('fn').value.trim().slice(0,120),company:$('fc').value.trim().slice(0,160),phone:$('fp').value.trim().slice(0,30),budget:$('fb').value,message:$('fm').value.trim().slice(0,3000),source:src,page:location.pathname,submittedAt:new Date().toISOString()};
  let ok=false;try{ok=await saveLead(lead)}catch(x){ok=false}
  if(!ok){fbtn.disabled=false;fbtn.innerHTML=fbtn.dataset.t;ferr.textContent='Sorry, that did not go through. Please try again in a moment.';return}
  window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'generate_lead',form:'free_project_plan',budget:lead.budget});
  if(typeof window.fbq==='function')window.fbq('track','Lead');
  const first=lead.name.split(' ')[0];ss.set('fg_name',first);
  f.reset();fbtn.disabled=false;fbtn.innerHTML=fbtn.dataset.t;
  let left=false;addEventListener('pagehide',()=>{left=true},{once:true});
  try{location.assign('/thank-you')}catch(x){}
  setTimeout(()=>{if(!left)showThanks(first)},1200);
});
$('tyclose').addEventListener('click',()=>{$('thanks').hidden=true;document.body.classList.remove('lock')});
$('yr').textContent=new Date().getFullYear();
const mbar=$('mbar'),contact=$('contact');

/* reveal and scroll */
const rvs=[...document.querySelectorAll('.rv')];
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
rvs.forEach(el=>rio.observe(el));
setTimeout(()=>rvs.forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in')}),80);
const onScroll=()=>{
  const vh=innerHeight;hdr.classList.toggle('scrolled',scrollY>40);
  {const cr=contact.getBoundingClientRect();mbar.classList.toggle('show',scrollY>vh*.8&&cr.top>vh*.9)}
  words.forEach(w=>w.classList.toggle('lit',w.getBoundingClientRect().top<vh*.7));
  const r=procEl.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh*.75-r.top)/(r.height+vh*.2)));
  if(innerWidth>900){fill.style.width=(p*100)+'%';fill.style.height='1px'}else{fill.style.height=(p*100)+'%'}
  pss.forEach((s,i)=>s.classList.toggle('on',p>i/pss.length));
};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
if(still)words.forEach(w=>w.classList.add('lit'));
document.querySelectorAll('.panel').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));

}
