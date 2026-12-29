const Y='https://www.youtube.com/watch?v=',P='https://www.youtube.com/playlist?list=';
// start = ระดับแรกที่ต้องเริ่มขั้นนี้: 0 มือใหม่, 1 เขียน Python ได้, 2 เคยเทรนโมเดล
const phases=[
['ปูพื้นฐานข้อมูล','28 ธ.ค. – 10 ม.ค.',[
['py',0,'Python และ Google Colab','ไทย','สอน Python เบื้องต้น จบในคลิปเดียว',Y+'d-CMQlhjn2c','เปิด Colab แล้วเขียนโปรแกรมคิดเกรดเอง',[['ไทย: เริ่มใช้ Google Colab',Y+'ivml0Rsh1So']]],
['np',1,'NumPy','ไทย','NumPy บทที่ 1: array คืออะไร',Y+'JvyuTfrNdH0','สร้างตารางคะแนน 5 คน 3 วิชา แล้วหาค่าเฉลี่ยแต่ละวิชา',[['EN: NumPy Arrays',Y+'KJlHh8mBQyY']]],
['pd',1,'pandas','ไทย','pandas ฉบับใช้งานจริง: ตาราง, CSV, Excel',Y+'Pgx-lUq1JwU','เปิดไฟล์ CSV กรองแถว แล้วสรุปค่าเฉลี่ยตามกลุ่ม',[['ไทย: เพลย์ลิสต์ pandas โดยอาจารย์จุฬาฯ',P+'PLoTScYm9O0GGsOHPCeufxCLt-uGU5Rsuj']]],
['viz',1,'วาดกราฟดูข้อมูล','ไทย','เพลย์ลิสต์กราฟด้วย seaborn (ดู 3–4 คลิปแรกก็พอ)',P+'PLoTScYm9O0GGC9QvLlrQGvMYatTjnOUwR','วาดกราฟ 3 แบบจากข้อมูลชุดเดียวกัน',[['ไทย: เพลย์ลิสต์ matplotlib',P+'PLoTScYm9O0GGRvUsTmO8MQUkIuM1thTCf']]]]],
['สร้างโมเดลจากตาราง','11 – 24 ม.ค.',[
['ml',1,'Machine Learning คืออะไร','ไทย','Machine Learning สำหรับมือใหม่ 2026',Y+'yvyJcbYhPkU','เล่าให้เพื่อนฟังว่า train กับ test ต่างกันอย่างไร',[['ไทย: ซีรีส์ ML ด้วย Python EP0',Y+'qECgJKYxdzc']]],
['cv',1,'วัดผลให้ถูก','ไทย','Cross Validation ช่วยแก้ปัญหา Overfitting',Y+'QTUZhMYuJNw','วัดโมเดลเดิมด้วย 5-fold แล้วเทียบกับการแบ่งครั้งเดียว',[['ไทย: Overfitting คืออะไร',Y+'tiCc43jHtfA'],['EN: StatQuest Cross Validation',Y+'fSytzGwwBVw']]],
['tree',1,'Decision Tree และ Random Forest','ไทย','AI ซีรีส์ EP.3: โมเดลตระกูลต้นไม้',Y+'Uh14P___irg','เทรน Random Forest แล้วดูว่าคอลัมน์ไหนสำคัญที่สุด',[]],
['kg',2,'ส่ง Kaggle ครั้งแรก','EN','เริ่มแข่ง Titanic โดยทีมงาน Kaggle',Y+'8yZMXCaFshs','ส่งคำตอบ Titanic ให้ขึ้นคะแนนบน leaderboard',[['EN: ทำ Titanic ทั้งโปรเจกต์',Y+'I3FBJdiExcg'],['หน้าโจทย์ Titanic','https://www.kaggle.com/competitions/titanic']]],
['ts',2,'ข้อมูลตามเวลา และ XGBoost','EN','ทำนายการใช้ไฟฟ้าด้วย XGBoost',Y+'vV12dGe_Fho','ทำตามคลิป แล้วเพิ่ม feature จากวันที่เองอีก 2 ตัว',[['EN: ตอนต่อ เทคนิคขั้นสูง',Y+'z3ZnOW-S550']]]]],
['ภาพ ข้อความ และระบบแนะนำ','25 ม.ค. – 7 ก.พ.',[
['nn',2,'Neural Network','ไทย','ทฤษฎีโครงข่ายประสาทเทียม',Y+'K1rU06R0pEY','วาดโครงข่ายเล็ก ๆ บนกระดาษ แล้วอธิบายทีละชั้น',[['ไทย: CNN คืออะไร',Y+'-VynvioleZs']]],
['pt',2,'PyTorch','EN','PyTorch Full Course (ยาวมาก ดูแค่ 2 หัวข้อแรก)',Y+'V_xro1bcAuA','เขียน training loop เองโดยไม่ลอก',[['EN: PyTorch อีกคอร์ส',Y+'GIsg-ZUy0MY']]],
['img',2,'โจทย์ภาพ','EN','แยกประเภทภาพด้วย ResNet',Y+'yr9tQnlkDQw','แยกภาพ 2 ประเภทจากรูปที่ถ่ายเอง',[['EN: ResNet-18 ครบทั้งขั้นตอน',Y+'mn5QDKQ54dQ']]],
['txt',2,'โจทย์ข้อความ','EN','Fine-tune BERT สำหรับแยกประเภทข้อความ',Y+'EAIil0wD-1A','แยกรีวิวดีกับไม่ดีให้ได้',[['EN: ใช้ DistilBERT ที่เล็กกว่า',Y+'nxBHvP043Nw']]],
['rec',2,'ระบบแนะนำ','EN','สร้างระบบแนะนำ 3 แบบด้วย Python',Y+'_nC-OTDjrgE','ทำระบบแนะนำหนังจากคะแนนของผู้ใช้',[['EN: เขียน collaborative filtering เอง',Y+'w1GSq80nGC4']]]]],
['ซ้อมแข่งด้วยกัน','8 – 21 ก.พ.',[
['mock',2,'ซ้อมจับเวลา 4 ชั่วโมง','ลงมือทำ','โจทย์เก่า IOAI 2024 (ไม่ใช่คลิป)','https://github.com/IOAI-official/IOAI-2024','ทำพร้อมกันทั้งทีมอย่างน้อย 2 รอบ แล้วคุยกันว่าพลาดตรงไหน',[['โจทย์เก่า IOAI 2025','https://github.com/IOAI-official/IOAI-2025']]]]]
];
const all=phases.flatMap(p=>p[2]),$=i=>document.getElementById(i),KEY='haic-clips-v1';
let s={lv:0,done:{}};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o)s={lv:+o.lv||0,done:o.done||{}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
const play='<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#ff8a3d"/><path d="M12.5 9 L23 16 L12.5 23 Z" fill="#10194a"/></svg>';
const ext='target="_blank" rel="noopener"';
$('list').innerHTML=phases.map(([n,d,st])=>`<section><div class="ph"><h2>${n}</h2><span>${d}</span></div>${st.map(([id,l,name,lang,t,u,todo,more])=>`
<div class="st" id="s-${id}"><input type="checkbox" id="c-${id}" aria-label="เรียนจบ: ${name}"><div>
<h3>${name} <span class="skip" hidden>(ข้ามได้ ถ้ามั่นใจแล้ว)</span></h3>
<a class="clip" href="${u}" ${ext}>${play}<span>${t}<small>${lang==='EN'?'ภาษาอังกฤษ':lang==='ไทย'?'ภาษาไทย':lang}</small></span></a>
<p class="do"><b>ลองทำ:</b> ${todo}</p>
${more.map(m=>`<a class="more" href="${m[1]}" ${ext}>${m[0]}</a>`).join('')}</div></div>`).join('')}</section>`).join('');
function draw(){
 const n=all.filter(x=>s.done[x[0]]).length,todo=all.filter(x=>!s.done[x[0]]),nx=todo.find(x=>x[1]>=s.lv)||todo[0];
 $('bar').innerHTML=all.map(x=>`<i class="${s.done[x[0]]?'on':''}"></i>`).join('');
 $('count').textContent=`เรียนจบแล้ว ${n} จาก ${all.length} ขั้น`;
 $('nl').textContent=nx?'กดดูขั้นต่อไปของคุณ':'ครบทุกขั้นแล้ว';
 $('nt').textContent=nx?nx[2]:'พร้อมแข่ง';
 $('nd').textContent=nx?nx[4]:'กลับไปซ้อมโจทย์เก่าอีกรอบได้';
 $('next').href=nx?nx[5]:'https://github.com/IOAI-official/IOAI-2025';
 for(const x of all){const e=$('s-'+x[0]);e.classList.toggle('done',!!s.done[x[0]]);$('c-'+x[0]).checked=!!s.done[x[0]];e.querySelector('.skip').hidden=!(x[1]<s.lv&&!s.done[x[0]])}
 $('lv'+s.lv).checked=true;
}
document.addEventListener('change',e=>{const t=e.target;if(t.name==='lv')s.lv=+t.value;else if(t.id.startsWith('c-'))s.done[t.id.slice(2)]=t.checked;save();draw()});
draw();
