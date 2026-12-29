/* ===================== ข้อมูลด่าน (แก้ตรงนี้ได้เลย) =====================
 * 1 โลก = 1 phase มีบอส 1 ตัว ด่านในโลก = ขั้นเรียน
 * id    = รหัสด่าน ห้ามเปลี่ยน (ความคืบหน้าที่เซฟไว้ผูกกับรหัสนี้)
 * start = ระดับแรกที่ต้องเริ่มขั้นนี้: 0 มือใหม่, 1 เขียน Python ได้, 2 เคยเทรนโมเดล
 * lang  = ภาษาคลิป: 'ไทย' / 'EN' / อื่น ๆ (เช่น 'ลงมือทำ')
 * url   = ลิงก์หลัก (คลิป, เพลย์ลิสต์ หรือเว็บอื่น)
 * thumb = (ไม่บังคับ) รหัสคลิปที่ใช้เป็นภาพปก เมื่อ url เป็นเพลย์ลิสต์
 * more  = ลิงก์เสริม [ชื่อ, ลิงก์]
 */
const Y='https://www.youtube.com/watch?v=',P='https://www.youtube.com/playlist?list=';
const WORLDS=[
{name:'ปูพื้นฐานข้อมูล',dates:'28 ธ.ค. – 10 ม.ค.',
 boss:'nan',bossName:'NaN จอมหาย',line:'เซลล์ว่างในตารางเธอน่ะ ข้าแอบกินไปหมดแล้ว!',
 stages:[
  {id:'py',start:0,name:'Python และ Google Colab',lang:'ไทย',title:'สอน Python เบื้องต้น จบในคลิปเดียว',url:Y+'d-CMQlhjn2c',todo:'เปิด Colab แล้วเขียนโปรแกรมคิดเกรดเอง',more:[['ไทย: เริ่มใช้ Google Colab',Y+'ivml0Rsh1So']]},
  {id:'np',start:1,name:'NumPy',lang:'ไทย',title:'NumPy บทที่ 1: array คืออะไร',url:Y+'JvyuTfrNdH0',todo:'สร้างตารางคะแนน 5 คน 3 วิชา แล้วหาค่าเฉลี่ยแต่ละวิชา',more:[['EN: NumPy Arrays',Y+'KJlHh8mBQyY']]},
  {id:'pd',start:1,name:'pandas',lang:'ไทย',title:'pandas ฉบับใช้งานจริง: ตาราง, CSV, Excel',url:Y+'Pgx-lUq1JwU',todo:'เปิดไฟล์ CSV กรองแถว แล้วสรุปค่าเฉลี่ยตามกลุ่ม',more:[['ไทย: เพลย์ลิสต์ pandas โดยอาจารย์จุฬาฯ',P+'PLoTScYm9O0GGsOHPCeufxCLt-uGU5Rsuj']]},
  {id:'viz',start:1,name:'วาดกราฟดูข้อมูล',lang:'ไทย',title:'เพลย์ลิสต์กราฟด้วย seaborn (ดู 3–4 คลิปแรกก็พอ)',url:P+'PLoTScYm9O0GGC9QvLlrQGvMYatTjnOUwR',thumb:'TJ2xK3AV5RQ',todo:'วาดกราฟ 3 แบบจากข้อมูลชุดเดียวกัน',more:[['ไทย: เพลย์ลิสต์ matplotlib',P+'PLoTScYm9O0GGRvUsTmO8MQUkIuM1thTCf']]}]},
{name:'สร้างโมเดลจากตาราง',dates:'11 – 24 ม.ค.',
 boss:'fit',bossName:'โอเวอร์ฟิต',line:'ข้อสอบเก่าข้าได้เต็มทุกข้อ… ข้อใหม่ขอผ่านนะ',
 stages:[
  {id:'ml',start:1,name:'Machine Learning คืออะไร',lang:'ไทย',title:'Machine Learning สำหรับมือใหม่ 2026',url:Y+'yvyJcbYhPkU',todo:'เล่าให้เพื่อนฟังว่า train กับ test ต่างกันอย่างไร',more:[['ไทย: ซีรีส์ ML ด้วย Python EP0',Y+'qECgJKYxdzc']]},
  {id:'cv',start:1,name:'วัดผลให้ถูก',lang:'ไทย',title:'Cross Validation ช่วยแก้ปัญหา Overfitting',url:Y+'QTUZhMYuJNw',todo:'วัดโมเดลเดิมด้วย 5-fold แล้วเทียบกับการแบ่งครั้งเดียว',more:[['ไทย: Overfitting คืออะไร',Y+'tiCc43jHtfA'],['EN: StatQuest Cross Validation',Y+'fSytzGwwBVw']]},
  {id:'tree',start:1,name:'Decision Tree และ Random Forest',lang:'ไทย',title:'AI ซีรีส์ EP.3: โมเดลตระกูลต้นไม้',url:Y+'Uh14P___irg',todo:'เทรน Random Forest แล้วดูว่าคอลัมน์ไหนสำคัญที่สุด',more:[]},
  {id:'kg',start:2,name:'ส่ง Kaggle ครั้งแรก',lang:'EN',title:'เริ่มแข่ง Titanic โดยทีมงาน Kaggle',url:Y+'8yZMXCaFshs',todo:'ส่งคำตอบ Titanic ให้ขึ้นคะแนนบน leaderboard',more:[['EN: ทำ Titanic ทั้งโปรเจกต์',Y+'I3FBJdiExcg'],['หน้าโจทย์ Titanic','https://www.kaggle.com/competitions/titanic']]},
  {id:'ts',start:2,name:'ข้อมูลตามเวลา และ XGBoost',lang:'EN',title:'ทำนายการใช้ไฟฟ้าด้วย XGBoost',url:Y+'vV12dGe_Fho',todo:'ทำตามคลิป แล้วเพิ่ม feature จากวันที่เองอีก 2 ตัว',more:[['EN: ตอนต่อ เทคนิคขั้นสูง',Y+'z3ZnOW-S550']]}]},
{name:'ภาพ ข้อความ และระบบแนะนำ',dates:'25 ม.ค. – 7 ก.พ.',
 boss:'box',bossName:'กล่องดำ',line:'ข้ามีตาเป็นร้อย แต่ไม่มีใครรู้ว่าข้าคิดอะไรอยู่',
 stages:[
  {id:'nn',start:2,name:'Neural Network',lang:'ไทย',title:'ทฤษฎีโครงข่ายประสาทเทียม',url:Y+'K1rU06R0pEY',todo:'วาดโครงข่ายเล็ก ๆ บนกระดาษ แล้วอธิบายทีละชั้น',more:[['ไทย: CNN คืออะไร',Y+'-VynvioleZs']]},
  {id:'pt',start:2,name:'PyTorch',lang:'EN',title:'PyTorch Full Course (ยาวมาก ดูแค่ 2 หัวข้อแรก)',url:Y+'V_xro1bcAuA',todo:'เขียน training loop เองโดยไม่ลอก',more:[['EN: PyTorch อีกคอร์ส',Y+'GIsg-ZUy0MY']]},
  {id:'img',start:2,name:'โจทย์ภาพ',lang:'EN',title:'แยกประเภทภาพด้วย ResNet',url:Y+'yr9tQnlkDQw',todo:'แยกภาพ 2 ประเภทจากรูปที่ถ่ายเอง',more:[['EN: ResNet-18 ครบทั้งขั้นตอน',Y+'mn5QDKQ54dQ']]},
  {id:'txt',start:2,name:'โจทย์ข้อความ',lang:'EN',title:'Fine-tune BERT สำหรับแยกประเภทข้อความ',url:Y+'EAIil0wD-1A',todo:'แยกรีวิวดีกับไม่ดีให้ได้',more:[['EN: ใช้ DistilBERT ที่เล็กกว่า',Y+'nxBHvP043Nw']]},
  {id:'rec',start:2,name:'ระบบแนะนำ',lang:'EN',title:'สร้างระบบแนะนำ 3 แบบด้วย Python',url:Y+'_nC-OTDjrgE',todo:'ทำระบบแนะนำหนังจากคะแนนของผู้ใช้',more:[['EN: เขียน collaborative filtering เอง',Y+'w1GSq80nGC4']]}]},
{name:'ซ้อมแข่งด้วยกัน',dates:'8 – 21 ก.พ.',
 boss:'clock',bossName:'สี่ชั่วโมง',line:'ติ๊กต็อก! โค้ดยังไม่รันเลย แต่ข้าเดินไปชั่วโมงนึงแล้วนะ',
 stages:[
  {id:'mock',start:2,name:'ซ้อมจับเวลา 4 ชั่วโมง',lang:'ลงมือทำ',title:'โจทย์เก่า IOAI 2024 (ไม่ใช่คลิป)',url:'https://github.com/IOAI-official/IOAI-2024',todo:'ทำพร้อมกันทั้งทีมอย่างน้อย 2 รอบ แล้วคุยกันว่าพลาดตรงไหน',more:[['โจทย์เก่า IOAI 2025','https://github.com/IOAI-official/IOAI-2025']]}]}
];
const EXAM=Date.UTC(2027,1,26,17); // 27 ก.พ. 2570 เที่ยงคืนเวลาไทย (คัดเลือกออนไลน์)
const LEVELS=['ยังไม่เคยเขียน Python','เขียน Python ได้แล้ว','เคยเทรนโมเดลแล้ว'];
/* ======================================================================= */

const $=i=>document.getElementById(i),KEY='haic-clips-v1',TKEY='haic-theme';
const all=[];WORLDS.forEach((w,wi)=>w.stages.forEach(st=>{st.w=wi;st.n=all.length+1;all.push(st)}));
let s={lv:0,done:{}};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o)s={lv:+o.lv||0,done:o.done||{}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};

/* ---------- ดึงรหัสคลิป / เพลย์ลิสต์ จากลิงก์ ---------- */
function yt(st){
 const u=new URL(st.url);
 if(!/youtube\.com$/.test(u.hostname))return null;
 const v=u.searchParams.get('v'),list=u.searchParams.get('list');
 return{v,list,thumb:v||st.thumb,embed:v?`https://www.youtube-nocookie.com/embed/${v}?rel=0`:`https://www.youtube-nocookie.com/embed/videoseries?list=${list}&rel=0`};
}

/* ---------- บอส (SVG วาดเอง) ---------- */
const K='stroke="#111" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
// ตา: เปิด (.eo) กับ ตาย (.ex)
const eye=(x,y,r=9)=>`<g class="eo"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${K}/><circle cx="${x+r*.25}" cy="${y+r*.15}" r="${r*.45}" fill="#111"/></g><g class="ex" stroke="#111" stroke-width="5" stroke-linecap="round"><path d="M${x-r} ${y-r}L${x+r} ${y+r}M${x+r} ${y-r}L${x-r} ${y+r}"/></g>`;
// เส้นโค้งผ่านทุกจุด (ของบอสโอเวอร์ฟิต)
const curve=p=>p.reduce((d,[x,y],i)=>{if(!i)return`M${x} ${y}`;const[a,b]=p[i-1],h=(x-a)/2;return d+`C${a+h} ${b} ${x-h} ${y} ${x} ${y}`},'');
// ฟันของนาฬิกา
const teeth=Array.from({length:8},(_,i)=>{const x=70+i*7.5;return`M${x} 124h7.5l-3.75 9zM${x} 150h7.5l-3.75-9z`}).join('');
const BOSS={
nan:uid=>`<defs><mask id="m${uid}"><rect width="200" height="200" fill="#fff"/><circle cx="72" cy="128" r="13" fill="#000"/><rect x="112" y="140" width="24" height="20" rx="3" fill="#000"/><circle cx="128" cy="110" r="8" fill="#000"/><rect x="58" y="158" width="16" height="14" rx="3" fill="#000"/></mask></defs>
<ellipse cx="100" cy="192" rx="52" ry="6" fill="#111" opacity=".18"/>
<g class="bob"><path d="M40 176V92C40 50 70 22 100 22s60 28 60 70v84q-15 20-30 0t-30 0-30 0-30 0z" fill="#efe9ff" mask="url(#m${uid})"/>
<path d="M40 176V92C40 50 70 22 100 22s60 28 60 70v84q-15 20-30 0t-30 0-30 0-30 0z" fill="none" ${K}/>
<circle cx="72" cy="128" r="13" fill="none" ${K} stroke-dasharray="6 7"/><rect x="112" y="140" width="24" height="20" rx="3" fill="none" ${K} stroke-dasharray="6 7"/><circle cx="128" cy="110" r="8" fill="none" ${K} stroke-dasharray="5 6"/><rect x="58" y="158" width="16" height="14" rx="3" fill="none" ${K} stroke-dasharray="5 6"/>
<path d="M40 110q-22 4-24 22M160 110q22 4 24 22" fill="none" ${K}/>
${eye(80,78,11)}${eye(120,78,11)}<ellipse class="mo" cx="100" cy="102" rx="7" ry="9" fill="#111"/>
<rect x="76" y="40" width="48" height="20" rx="6" fill="#ffd23f" ${K} stroke-width="4"/><text x="100" y="55" text-anchor="middle" font-family="Mitr,sans-serif" font-size="14" font-weight="600" fill="#111">NaN</text></g>`,
fit:()=>`<ellipse cx="100" cy="192" rx="66" ry="7" fill="#111" opacity=".18"/>
<g class="bob"><path d="M62 172l-6 18h22l-2-16M138 172l6 18h-22l2-16" fill="#2fbf71" ${K}/>
<path d="M58 48l-8-26 26 14M142 48l8-26-26 14" fill="#2fbf71" ${K}/>
<ellipse cx="100" cy="112" rx="80" ry="70" fill="#2fbf71" ${K}/>
<ellipse cx="100" cy="134" rx="54" ry="38" fill="#fff" ${K}/>
<path d="${curve([[56,136],[68,120],[84,150],[100,116],[116,150],[132,118],[146,134]])}" fill="none" stroke="#6b2fd6" stroke-width="5" stroke-linecap="round"/>
<g fill="#111"><circle cx="68" cy="120" r="5"/><circle cx="84" cy="150" r="5"/><circle cx="100" cy="116" r="5"/><circle cx="116" cy="150" r="5"/><circle cx="132" cy="118" r="5"/></g>
${eye(78,70,12)}${eye(122,70,12)}<path class="mo" d="M88 92q12 10 24 0" fill="none" ${K}/>
<path d="M24 104q-14 10-8 26M176 104q14 10 8 26" fill="none" ${K}/></g>`,
box:()=>{const L=[[62,[78,122]],[100,[64,100,136]],[138,[82,118]]];let w='',e='';
 for(let i=0;i<2;i++)for(const a of L[i][1])for(const b of L[i+1][1])w+=`M${L[i][0]} ${a}L${L[i+1][0]} ${b}`;
 L.forEach(([x,ys])=>ys.forEach(y=>e+=eye(x,y,10)));
 return`<ellipse cx="96" cy="192" rx="66" ry="7" fill="#111" opacity=".18"/>
<g class="bob"><path d="M30 50l22-22h124l-22 22zM154 50l22-22v124l-22 22z" fill="#6b6375" ${K}/>
<rect x="30" y="50" width="124" height="124" rx="4" fill="#16131a" ${K}/>
<path d="${w}" stroke="#a983ff" stroke-width="2.5" fill="none"/>${e}
<path class="mo" d="M78 162h28" stroke="#a983ff" stroke-width="5" stroke-linecap="round"/>
<path d="M30 120q-18 6-20 26M176 100q16 6 16 26" fill="none" ${K}/></g>`},
clock:()=>`<ellipse cx="100" cy="192" rx="62" ry="7" fill="#111" opacity=".18"/>
<g class="bob"><path d="M62 160l-14 26M138 160l14 26" ${K}/>
<path d="M40 52a24 24 0 0 1 34-26zM160 52a24 24 0 0 0-34-26z" fill="#ffd23f" ${K}/>
<path d="M100 28v-8" ${K}/>
<circle cx="100" cy="106" r="74" fill="#8b5cf6" ${K}/>
<circle cx="100" cy="106" r="58" fill="#fff" ${K}/>
<g stroke="#111" stroke-width="5" stroke-linecap="round"><path d="M100 52v8M154 106h-8M100 160v-8M46 106h8"/></g>
<path d="M66 70l26 10M134 70l-26 10" ${K} stroke-width="7"/>
${eye(78,88,9)}${eye(122,88,9)}
<path d="M100 108l14 10M100 108v-14" stroke="#6b2fd6" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="108" r="5" fill="#111"/>
<g class="mo"><rect x="68" y="124" width="64" height="26" rx="6" fill="#111"/><path d="${teeth}" fill="#fff"/></g>
<path d="M26 98q-16-10-10-28M174 98q16-10 10-28" fill="none" ${K}/></g>`
};
let uid=0;
const bossSvg=(k,cls='')=>`<svg class="boss ${cls}" viewBox="0 0 200 200" aria-hidden="true">${BOSS[k](++uid)}</svg>`;
// ภาพปกสำรอง (เมื่อโหลดภาพจาก YouTube ไม่ได้)
const fallback=st=>`<div class="fb">${bossSvg(WORLDS[st.w].boss)}</div>`;

/* ---------- สร้างหน้า ---------- */
const ext='target="_blank" rel="noopener"';
const langTxt=l=>l==='EN'?'อังกฤษ':l;
const ICON={
 play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5z" fill="currentColor"/></svg>',
 check:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.8 4.2a.75.75 0 0 1 0 1.1l-7 7a.75.75 0 0 1-1.1 0l-3.5-3.5a.75.75 0 1 1 1.1-1.1l2.95 2.97 6.45-6.47a.75.75 0 0 1 1.1 0z" fill="currentColor"/></svg>'
};
$('lvs').innerHTML=LEVELS.map((t,i)=>`<label><input type="radio" name="lv" id="lv${i}" value="${i}"><span><i aria-hidden="true"></i>${t}</span></label>`).join('');
$('tabs').innerHTML=WORLDS.map((w,i)=>`<li><a href="#w${i}" id="tb${i}">โลก ${i+1}<span class="counter" id="tc${i}"></span></a></li>`).join('');
$('lineup').innerHTML=WORLDS.map((w,i)=>`<li><a href="#w${i}" class="lu" id="lu${i}">${bossSvg(w.boss)}<span class="lu-n">${w.bossName}</span><span class="hp mini" aria-hidden="true"></span></a></li>`).join('');
$('worlds').innerHTML=WORLDS.map((w,i)=>`<section class="world" id="w${i}" aria-labelledby="wt${i}">
<div class="whead"><span class="label accent">โลก ${i+1}</span><h2 id="wt${i}">${w.name}</h2><span class="wdate">${w.dates}</span></div>
<div class="wbody">
<div class="bosscard" id="bc${i}">
 <div class="arena">${bossSvg(w.boss)}</div>
 <div class="say"><p class="say-h"><b>${w.bossName}</b> พูดว่า</p><p>“${w.line}”</p></div>
 <div class="hpwrap"><span class="hpl">HP</span><span class="hp" aria-hidden="true"></span><span class="hpn"></span></div>
</div>
<ol class="stages">${w.stages.map(st=>{const y=yt(st);return`<li><button class="card" id="s-${st.id}" data-id="${st.id}" type="button">
 <span class="th">${y?`<img src="https://i.ytimg.com/vi/${y.thumb}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">`:fallback(st)}</span>
 <span class="cbody"><span class="nm">${st.name}</span>
 <span class="meta"><span class="label">ด่าน ${st.n}</span><span class="label">${langTxt(st.lang)}</span><span class="label green stamp">${ICON.check}ผ่านแล้ว</span><span class="label yellow skip" hidden>ข้ามได้</span></span></span></button></li>`}).join('')}</ol>
</div></section>`).join('');
$('goIcon').innerHTML=ICON.play;

// ภาพปกโหลดไม่ได้ → วาดแทน (ytimg ส่งภาพเทา 120px ถ้าไม่มีคลิป)
document.querySelectorAll('.th img').forEach(img=>{
 const st=all.find(x=>x.id===img.closest('.card').dataset.id);
 const bad=()=>{img.outerHTML=fallback(st)};
 img.addEventListener('error',bad);
 img.addEventListener('load',()=>{if(img.naturalWidth<=120)bad()});
 if(img.complete&&img.naturalWidth&&img.naturalWidth<=120)bad();
});

/* ---------- วาดสถานะ ---------- */
const hpBar=(left,max)=>Array.from({length:max},(_,i)=>`<i class="${i<left?'on':''}"></i>`).join('');
function nextStage(){const todo=all.filter(x=>!s.done[x.id]);return todo.find(x=>x.start>=s.lv)||todo[0]}
function draw(){
 const n=all.filter(x=>s.done[x.id]).length,nx=nextStage();
 WORLDS.forEach((w,i)=>{
  const left=w.stages.filter(x=>!s.done[x.id]).length,max=w.stages.length,dead=left===0;
  $('bc'+i).classList.toggle('dead',dead);$('lu'+i).classList.toggle('dead',dead);
  $('bc'+i).querySelector('.hp').innerHTML=hpBar(left,max);
  $('lu'+i).querySelector('.hp').innerHTML=hpBar(left,max);
  $('bc'+i).querySelector('.hpn').textContent=dead?'แพ้แล้ว':`${left}/${max}`;
  $('tc'+i).textContent=dead?'✓':left;
  $('tb'+i).classList.toggle('won',dead);
  $('lu'+i).setAttribute('aria-label',`${w.bossName} เหลือ HP ${left} จาก ${max}${dead?' แพ้แล้ว':''} ไปที่โลก ${i+1}`);
 });
 for(const x of all){
  const e=$('s-'+x.id),d=!!s.done[x.id],sk=x.start<s.lv&&!d;
  e.classList.toggle('done',d);e.classList.toggle('skippable',sk);
  e.querySelector('.skip').hidden=!sk;
  e.setAttribute('aria-label',`ด่าน ${x.n}: ${x.name} (${langTxt(x.lang)})${d?' ผ่านแล้ว':''}${sk?' ข้ามได้ถ้ามั่นใจแล้ว':''}`);
 }
 $('count').innerHTML=`ผ่านแล้ว <b>${n}</b> จาก ${all.length} ด่าน`;
 $('prog').innerHTML=all.map(x=>`<i class="${s.done[x.id]?'on':''}"></i>`).join('');
 $('goNo').textContent=nx?`ด่านต่อไป · ด่าน ${nx.n} · โลก ${nx.w+1}`:'ปราบครบทุกตัวแล้ว!';
 $('goName').textContent=nx?nx.name:'ซ้อมโจทย์เก่าอีกรอบ';
 $('go').dataset.id=nx?nx.id:'mock';
 $('lv'+s.lv).checked=true;
}

/* ---------- นับวันถึงวันแข่ง ---------- */
const days=Math.ceil((EXAM-Date.now())/864e5);
$('days').innerHTML=days>0?`เหลืออีก <b>${days}</b> วัน`:'<b>วันนี้!</b>';

/* ---------- หน้าต่างด่าน ---------- */
const dlg=$('dlg');let cur=null,opener=null;
function openStage(id,from){
 const st=all.find(x=>x.id===id),y=yt(st),w=WORLDS[st.w];cur=st;opener=from||null;
 $('dNo').textContent=`โลก ${st.w+1} · ด่าน ${st.n} · ${langTxt(st.lang)}`;
 $('dName').textContent=st.name;
 $('dPlayer').innerHTML=y?`<iframe src="${y.embed}" title="${st.title.replace(/"/g,'&quot;')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
  :`<div class="noplay">${bossSvg(w.boss,'big')}<p>ด่านนี้ไม่มีคลิป ลงมือทำจริงเลย!</p></div>`;
 $('dPlayer').classList.toggle('isvid',!!y);
 $('dTitle').textContent=st.title;
 $('dTodo').textContent=st.todo;
 $('dMore').innerHTML=st.more.map(m=>`<li><a href="${m[1]}" ${ext}>${m[0]}</a></li>`).join('');
 $('dMoreWrap').hidden=!st.more.length;
 const o=$('dOpen');o.href=st.url;o.textContent=y?'เปิดใน YouTube':'เปิดโจทย์ใน GitHub';
 drawDone();
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;
}
function drawDone(){
 const d=!!s.done[cur.id],b=$('dDone');
 b.setAttribute('aria-pressed',d);
 b.innerHTML=d?`${ICON.check}ผ่านแล้ว · กดเพื่อยกเลิก`:`${ICON.check}ผ่านด่านนี้แล้ว`;
 $('dMsg').textContent=d?`${WORLDS[cur.w].bossName} โดนไป 1 ที!`:'';
}
$('dDone').addEventListener('click',()=>{
 s.done[cur.id]=!s.done[cur.id];if(!s.done[cur.id])delete s.done[cur.id];
 save();draw();drawDone();
 if(s.done[cur.id]){const b=$('bc'+cur.w);b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')}
});
// ปิดหน้าต่าง = หยุดคลิป (เอา iframe ออก)
dlg.addEventListener('close',()=>{$('dPlayer').innerHTML='';if(opener)opener.focus()});
$('dClose').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

document.addEventListener('click',e=>{
 const c=e.target.closest('.card,#go');if(c)openStage(c.dataset.id,c);
});
document.addEventListener('change',e=>{if(e.target.name==='lv'){s.lv=+e.target.value;save();draw()}});

/* ---------- ธีมสว่าง / มืด (จำไว้ในเครื่อง) ---------- */
const root=document.documentElement,tb=$('theme');
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
const SUN='<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-1.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8 0a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V.75A.75.75 0 0 1 8 0zm0 13a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 8 13zM2.34 2.34a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 0 1-1.06 1.06L2.34 3.4a.75.75 0 0 1 0-1.06zm9.2 9.2a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 1 1-1.06 1.06l-1.06-1.06a.75.75 0 0 1 0-1.06zM0 8a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5H.75A.75.75 0 0 1 0 8zm13 0a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 13 8zM2.34 13.66a.75.75 0 0 1 0-1.06l1.06-1.06a.75.75 0 0 1 1.06 1.06L3.4 13.66a.75.75 0 0 1-1.06 0zm9.2-9.2a.75.75 0 0 1 0-1.06l1.06-1.06a.75.75 0 1 1 1.06 1.06l-1.06 1.06a.75.75 0 0 1-1.06 0z"/></svg>';
const MOON='<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M9.6 1.1a.75.75 0 0 1 .92-.6 7.5 7.5 0 1 1-9.02 9.02.75.75 0 0 1 1.02-.86A5.5 5.5 0 0 0 9.84 2a.75.75 0 0 1-.24-.9z"/></svg>';
const drawTheme=()=>{const d=isDark();tb.setAttribute('aria-pressed',d);tb.innerHTML=(d?MOON:SUN)+`<span>${d?'มืด':'สว่าง'}</span>`};
tb.addEventListener('click',()=>{root.dataset.theme=isDark()?'light':'dark';try{localStorage.setItem(TKEY,root.dataset.theme)}catch(e){}drawTheme()});
drawTheme();
draw();

/* ---------- แท็บโลกที่กำลังดูอยู่ ---------- */
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('#tabs a').forEach(a=>a.removeAttribute('aria-current'));$('tb'+e.target.id.slice(1)).setAttribute('aria-current','location')}}),{rootMargin:'-45% 0px -50% 0px'});
 WORLDS.forEach((w,i)=>io.observe($('w'+i)));
}
