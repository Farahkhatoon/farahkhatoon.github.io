(()=>{
const KEY='fk_portfolio_v1',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let D;try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}
D=D||JSON.parse(JSON.stringify(window.DEFAULT_DATA));D.extra=D.extra||[];D.achievements=D.achievements||JSON.parse(JSON.stringify(window.DEFAULT_DATA.achievements));
let owner=sessionStorage.getItem('fk_owner')==='1',filter='All',q='';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){alert('Browser storage is full. Click Save data.js to keep your work, then remove a few certificate images.')}};
const S={
experience:{t:'experience',f:[['role','Role and place'],['when','Dates'],['desc','What you did','area']]},
projects:{t:'project',f:[['title','Project name'],['image','Screenshot (optional)','file'],['desc','Description','area'],['tags','Technologies (separate with commas)'],['link','Link (optional)']]},
certs:{t:'certificate',f:[['title','Certificate name'],['issuer','Issued by'],['date','Date'],['type','Category (for example Web or Data)'],['image','Certificate image','file'],['link','Verification link (optional)']]},
skills:{t:'skill',f:[['name','Skill'],['group','Group (for example Frontend)']]},
achievements:{t:'achievement',f:[['value','Number or short value (for example 3.29)'],['label','What it is','area']]},
extra:{t:'sports achievement',f:[['title','Achievement'],['desc','Details','area'],['date','Date or year'],['image','Add a photo or certificate','file']]}};
const ctl=(s,i)=>`<span><button class="ed" data-edit="${s}:${i}">Edit</button><button class="x" data-del="${s}:${i}">Remove</button></span>`;
function render(){
$('#achievementsList').innerHTML=D.achievements.map((a,i)=>`<div class="stat"><div class="num">${esc(String(a.value).replace('{certs}',D.certs.length).replace('{projects}',D.projects.length))}</div><p>${esc(a.label)}</p>${ctl('achievements',i)}</div>`).join('');
$('#experienceList').innerHTML=D.experience.map((e,i)=>`<li><span class="when">${esc(e.when)}</span><h3>${esc(e.role)}</h3><p>${esc(e.desc)}</p>${ctl('experience',i)}</li>`).join('');
$('#projectsList').innerHTML=D.projects.map((p,i)=>`<article class="card">${(p.images||(p.image?[p.image]:[])).length?`<button class="shotbtn" data-img="projects:${i}" aria-label="View screenshots of ${esc(p.title)}"><img class="shot" src="${(p.images||[p.image])[0]}" alt="" loading="lazy"></button>`:''}<h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>${p.link?`<p><a href="${esc(p.link)}" target="_blank" rel="noopener">Open project</a></p>`:''}<ul class="tags">${(p.tags||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${ctl('projects',i)}</article>`).join('');
const types=['All',...new Set(D.certs.map(c=>c.type).filter(Boolean))];if(!types.includes(filter))filter='All';
$('#chips').innerHTML=types.map(t=>`<button class="chip" data-f="${esc(t)}" aria-pressed="${t===filter}">${esc(t)}</button>`).join('');
const list=D.certs.map((c,i)=>({c,i})).filter(({c})=>(filter==='All'||c.type===filter)&&(c.title+' '+c.issuer).toLowerCase().includes(q));
$('#count').textContent=list.length+(list.length===1?' certificate':' certificates');
$('#certsList').innerHTML=list.map(({c,i})=>`<article class="card cert">${c.image?`<button class="thumb" data-img="certs:${i}" aria-label="View certificate: ${esc(c.title)}"><img src="${c.image}" alt="" loading="lazy"></button>`:`<div class="thumb" aria-hidden="true">${esc((c.issuer||c.title).replace(/[^A-Za-z ]/g,'').split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase())}</div>`}<div class="cb"><h3>${esc(c.title)}</h3><div class="meta">${esc([c.issuer,c.date].filter(Boolean).join(', '))}</div>${c.link?`<p><a href="${esc(c.link)}" target="_blank" rel="noopener">Verify credential</a></p>`:''}${ctl('certs',i)}</div></article>`).join('');
$('#extraList').innerHTML=D.extra.length?D.extra.map((a,i)=>{const im=a.images||(a.image?[a.image]:[]);return `<article class="card cert">${im.length?`<button class="thumb" data-img="extra:${i}" aria-label="View photos: ${esc(a.title)}"><img src="${im[0]}" alt="" loading="lazy"></button>`:`<div class="thumb" aria-hidden="true">★</div>`}<div class="cb"><h3>${esc(a.title)}</h3><div class="meta">${esc([a.date,im.length>1?im.length+' photos':''].filter(Boolean).join(', '))}</div><p>${esc(a.desc)}</p>${ctl('extra',i)}</div></article>`}).join(''):'<p>Nothing here yet.</p>';
const g={};D.skills.forEach((s,i)=>(g[s.group||'Other']=g[s.group||'Other']||[]).push([s,i]));
$('#skillsList').innerHTML=Object.entries(g).map(([n,a])=>`<div><h3>${esc(n)}</h3><div class="sks">${a.map(([s,i])=>`<span class="sk">${esc(s.name)}</span>${ctl('skills',i)}`).join('')}</div></div>`).join('');
}
let vi=[],vk=0;const showV=()=>{$('#viewImg').src=vi[vk];$('#vc').textContent=vi.length>1?(vk+1)+' / '+vi.length:'';$('#vp').hidden=$('#vn').hidden=vi.length<2};
$('#vp').onclick=()=>{vk=(vk+vi.length-1)%vi.length;showV()};$('#vn').onclick=()=>{vk=(vk+1)%vi.length;showV()};
const resize=f=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.78))};im.src=fr.result};fr.readAsDataURL(f)});
function openForm(sec,idx){
const d=S[sec],it=idx>=0?D[sec][idx]:{},f=$('#form');
f.innerHTML=`<h3>${idx>=0?'Edit':'Add'} ${d.t}</h3>`+d.f.map(([k,l,t])=>`<label>${l}${t==='area'?`<textarea name="${k}" rows="3">${esc(it[k])}</textarea>`:t==='file'?`<input type="file" name="${k}" accept="image/*">`:`<input name="${k}" value="${esc(Array.isArray(it[k])?it[k].join(', '):it[k])}">`}</label>`).join('')+`<div class="row"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn">Save</button></div>`;
f.onsubmit=async e=>{e.preventDefault();const o={...it};for(const[k,,t]of d.f){const el=f.elements[k];if(t==='file'){if(el.files[0]){const u=await resize(el.files[0]);if(o.images)o.images=[...o.images,u];else o[k]=u}}else o[k]=k==='tags'?el.value.split(',').map(s=>s.trim()).filter(Boolean):el.value.trim()}
if(idx>=0)D[sec][idx]=o;else D[sec].push(o);save();render();$('#dlg').close()};
$('#dlg').showModal()}
document.addEventListener('click',e=>{
const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.add)openForm(d.add,-1);
else if(d.edit){const[s,i]=d.edit.split(':');openForm(s,+i)}
else if(d.del){const[s,i]=d.del.split(':');if(confirm('Remove this '+S[s].t+'?')){D[s].splice(+i,1);save();render()}}
else if(d.f){filter=d.f;render()}
else if(d.img){const[s,i]=d.img.split(':'),c=D[s][+i];vi=c.images||[c.image];vk=0;$('#viewImg').alt=c.title;showV();$('#view').showModal()}
else if('close' in d)b.closest('dialog').close()});
$('#q').addEventListener('input',e=>{q=e.target.value.toLowerCase();render()});
$$('dialog').forEach(x=>x.addEventListener('click',e=>{if(e.target===x)x.close()}));
const setOwner=v=>{owner=v;sessionStorage.setItem('fk_owner',v?'1':'0');document.body.classList.toggle('owner',v)};
$('#ownerBtn').onclick=()=>setOwner(true);$('#exit').onclick=()=>setOwner(false);
$('#reset').onclick=()=>{if(confirm('Discard changes in this browser and show the published version?')){localStorage.removeItem(KEY);D=JSON.parse(JSON.stringify(window.DEFAULT_DATA));render()}};
$('#exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['window.DEFAULT_DATA='+JSON.stringify(D,null,1)+';'],{type:'text/javascript'}));a.download='data.js';a.click()};
setOwner(owner);render();
/* active nav link */
const links=$$('#nav a'),io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+x.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>io.observe(s));
/* photo docks into the header when you scroll past it */
new IntersectionObserver(([e])=>$('.brand').classList.toggle('show',!e.isIntersecting),{rootMargin:'-60px 0px 0px 0px'}).observe($('.photo'));
/* typed roles */
const el=$('#typed'),roles=['Web developer','Flutter and mobile developer','AI and ML engineer in training'];
if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=roles.join(' · ')}
else{let r=0,c=0,del=false;(function tick(){const w=roles[r];el.textContent=w.slice(0,c);if(!del&&c===w.length){del=true;return setTimeout(tick,1600)}if(del&&c===0){del=false;r=(r+1)%roles.length}c+=del?-1:1;setTimeout(tick,del?35:70)})()}
})();
