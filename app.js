const K='cuanlunar',NAV={index:'Beranda',riwayat:'Rincian',tabungan:'Tabungan',profil:'Profil'};
const DECO={coin:'stc_ruay.png',jamo:'stc_jummo.png',wallet:'stc_lunar.png'};
const OUT=['Makan','Transport','Jajan','Belajar','Hiburan','Lainnya'],INC=['Uang saku','Hadiah','Kerja','Lainnya'];
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp=n=>'Rp'+String(Math.trunc(n||0)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const deco=k=>`<img class="deco" src="${e(DECO[k])}" alt="" width="22" height="22">`;
let DB,U;try{DB=JSON.parse(localStorage.getItem(K))}catch(_){}DB=DB||{users:[],goals:[],tx:[],seq:1};
const save=()=>localStorage.setItem(K,JSON.stringify(DB)),nid=()=>DB.seq++;
const today=()=>new Date().toLocaleDateString('sv');
async function hash(p){const s='cl::'+p;if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return'x'+h}
function me(){U=DB.users.find(x=>x.id==localStorage.getItem('cl_uid'));if(!U){location.replace('login.html');throw 0}return U}
const avatar=(u,c='')=>u.photo?`<img class="av ${c}" src="${e(u.photo)}" alt="Foto profil">`:`<span class="av ${c}">${e([...u.name][0].toUpperCase())}</span>`;
const mytx=u=>DB.tx.filter(t=>t.uid===u.id).sort((a,b)=>b.d.localeCompare(a.d)||b.id-a.id);
const saldo=u=>mytx(u).reduce((a,t)=>a+(t.type==='in'?t.amt:-t.amt),0);
function page(title,active,html){document.title=title+' – Cuan Lunar';
document.body.innerHTML=`<main><div class="top"><h1>${deco('wallet')} Cuan Lunar</h1><a href="profil.html" aria-label="Profil">${avatar(U)}</a></div>${html}</main><nav class="nav">${Object.entries(NAV).map(([k,v])=>`<a href="${k}.html"${k===active?' class="on"':''}>${v}</a>`).join('')}</nav>`}
const txrow=t=>`<div class="tx"><span class="em">${deco(t.type==='in'?'coin':t.cat==='Tabungan'?'jamo':'wallet')}</span><div class="t"><b>${e(t.note||t.cat)}</b><span>${e(t.cat)} · ${t.d.split('-').reverse().join('/')}</span></div><b class="amt ${t.type}">${t.type==='in'?'+':'−'}${rp(t.amt)}</b><button class="x" aria-label="Hapus" data-del="${t.id}">×</button></div>`;
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-del]');if(b&&confirm('Hapus catatan ini?')){DB.tx=DB.tx.filter(t=>t.id!=b.dataset.del);save();location.reload()}});
