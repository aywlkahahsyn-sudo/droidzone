const KEY='droidzone_games_v1';
const categories={action:'أكشن',adventure:'مغامرات',racing:'سباقات',strategy:'استراتيجية',other:'أخرى'};
const starter=[
{id:'demo1',name:'Shadow Fight 2',version:'2.38.0',category:'action',description:'قاتل في عالم مليء بالتحديات، وطور مهاراتك ومعداتك لخوض معارك حماسية.',link:'https://play.google.com/store',image:''},
{id:'demo2',name:'Asphalt 9',version:'4.6.0',category:'racing',description:'عش تجربة سباقات سريعة مع سيارات رياضية ومسارات مليئة بالإثارة.',link:'https://play.google.com/store',image:''},
{id:'demo3',name:'Minecraft',version:'1.21',category:'adventure',description:'ابنِ عالمك الخاص واستكشف أماكن جديدة واصنع مغامرتك بالطريقة التي تحبها.',link:'https://play.google.com/store',image:''}
];
let games=JSON.parse(localStorage.getItem(KEY)||'null')||starter;
let activeFilter='all';
const $=id=>document.getElementById(id);
function persist(){localStorage.setItem(KEY,JSON.stringify(games));}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(){
 const q=$('search').value.trim().toLowerCase();
 const shown=games.filter(g=>(activeFilter==='all'||g.category===activeFilter)&&(`${g.name} ${g.description} ${g.version}`).toLowerCase().includes(q));
 $('gameGrid').innerHTML=shown.map(g=>`<article class="game-card"><div class="game-cover">${g.image?`<img src="${g.image}" alt="${esc(g.name)}">`:'<div class="placeholder">🎮</div>'}<span class="version">v${esc(g.version)}</span></div><div class="game-info"><h3>${esc(g.name)}</h3><p>${esc(g.description)}</p><div class="game-bottom"><span class="category">${categories[g.category]||'أخرى'}</span><a class="download" href="${esc(g.link)}" target="_blank" rel="noopener">تحميل اللعبة ↗</a></div></div></article>`).join('');
 $('empty').classList.toggle('hidden',shown.length>0);
}
function renderAdmin(){
 $('adminGames').innerHTML=games.map(g=>`<div class="admin-row"><div class="admin-thumb">${g.image?`<img src="${g.image}" alt="">`:'🎮'}</div><div class="row-name">${esc(g.name)}<small>الإصدار ${esc(g.version)}</small></div><div class="row-actions"><button onclick="editGame('${g.id}')">تعديل</button><button class="delete" onclick="deleteGame('${g.id}')">حذف</button></div></div>`).join('')||'<p class="muted">لم تتم إضافة ألعاب بعد.</p>';
}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),2300)}
$('search').addEventListener('input',render);
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeFilter=b.dataset.filter;render()}));
$('adminOpen').onclick=()=>{$('adminModal').classList.remove('hidden');$('loginView').classList.remove('hidden');$('dashboardView').classList.add('hidden')};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$('adminModal').classList.add('hidden'));
$('adminModal').addEventListener('click',e=>{if(e.target===$('adminModal'))$('adminModal').classList.add('hidden')});
$('loginBtn').onclick=()=>{if($('adminPassword').value==='dz2026'){$('loginView').classList.add('hidden');$('dashboardView').classList.remove('hidden');renderAdmin()}else toast('كلمة المرور غير صحيحة')};
$('logoutBtn').onclick=()=>{$('dashboardView').classList.add('hidden');$('loginView').classList.remove('hidden');$('adminPassword').value=''};
$('gameForm').onsubmit=async e=>{
 e.preventDefault();
 const id=$('gameId').value||'g'+Date.now();
 const old=games.find(g=>g.id===id);
 let image=old?.image||'';
 const file=$('gameImage').files[0];
 if(file){if(file.size>1500000){toast('حجم الصورة أكبر من 1.5MB');return}image=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file)})}
 const game={id,name:$('gameName').value.trim(),version:$('gameVersion').value.trim(),category:$('gameCategory').value,link:$('gameLink').value.trim(),description:$('gameDescription').value.trim(),image};
 if(old)games=games.map(g=>g.id===id?game:g);else games.unshift(game);
 try{persist()}catch(err){toast('مساحة التخزين ممتلئة؛ استخدم صورة أصغر');return}
 resetForm();render();renderAdmin();toast(old?'تم تحديث اللعبة':'تمت إضافة اللعبة');
};
window.editGame=id=>{const g=games.find(x=>x.id===id);if(!g)return;$('gameId').value=g.id;$('gameName').value=g.name;$('gameVersion').value=g.version;$('gameCategory').value=g.category;$('gameLink').value=g.link;$('gameDescription').value=g.description;$('saveBtn').textContent='حفظ التعديلات';$('cancelEdit').classList.remove('hidden');$('gameForm').scrollIntoView({behavior:'smooth'})};
window.deleteGame=id=>{if(!confirm('متأكد تريد حذف اللعبة؟'))return;games=games.filter(g=>g.id!==id);persist();render();renderAdmin();toast('تم حذف اللعبة')};
function resetForm(){$('gameForm').reset();$('gameId').value='';$('saveBtn').textContent='إضافة اللعبة';$('cancelEdit').classList.add('hidden')}
$('cancelEdit').onclick=resetForm;
$('year').textContent=new Date().getFullYear();
render();
