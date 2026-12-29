/* =====================================================================
 * เนื้อหาคอร์สทั้งหมด (แก้ไฟล์นี้ไฟล์เดียวพอ)
 *
 * 1 คอร์ส = 1 ช่วงเรียน, บทเรียนในคอร์สเรียงตามลำดับที่ควรเรียน
 * id    = รหัสบท ห้ามเปลี่ยน (ความคืบหน้าทุกคนผูกกับรหัสนี้ รวมถึงข้อมูลเก่าใน "haic-clips-v1")
 * start = ระดับพื้นฐานที่ควรเริ่มบทนี้: 0 ยังไม่เคยเขียน Python, 1 เขียนได้แล้ว, 2 เคยเทรนโมเดล
 *         บทที่ start น้อยกว่าระดับของผู้เรียนจะขึ้นว่า "ข้ามได้"
 * lang  = ภาษาของคลิป
 * url   = ลิงก์หลัก: คลิป YouTube, เพลย์ลิสต์ หรือเว็บอื่น (ถ้าไม่ใช่ YouTube จะแสดงเป็นบทฝึก)
 * by    = ชื่อช่องหรือผู้จัดทำ, mins = ความยาวเป็นนาที (ไม่ใส่ถ้าเป็นเพลย์ลิสต์)
 * thumb = (ไม่บังคับ) รหัสคลิปที่ใช้เป็นภาพปก เมื่อ url เป็นเพลย์ลิสต์
 * topic = หัวข้อที่บทนี้อยู่ (รหัสจาก TOPICS)
 * watch = (ไม่บังคับ) ข้อความบอกว่าควรดูแค่ไหน แสดงแทนความยาวคลิป
 * more  = คลิปไทย (ขึ้นต้นด้วย "ไทย: ") หรือลิงก์เพิ่มเติม
 * en    = สื่อภาษาอังกฤษ: clips = คลิป YouTube, coursera = คอร์สใน Coursera
 *         (บทที่คลิปหลักเป็นอังกฤษ คลิปหลักจะแสดงในแท็บอังกฤษให้เอง ไม่ต้องใส่ซ้ำ)
 * ===================================================================== */

export type Level = 0 | 1 | 2;

export type TopicId = "python" | "data" | "ml" | "kaggle" | "deep" | "apply" | "mock";
export type Topic = { id: TopicId; name: string; short: string; can: string };

export type EnClip = { id: string; title: string; by: string };
export type EnCourse = { path: string; title: string; by?: string; long?: boolean };

export type Lesson = {
  id: string;
  topic: TopicId;
  start: Level;
  name: string;
  lang: string;
  title: string;
  by: string;
  mins?: number;
  watch?: string;
  url: string;
  thumb?: string;
  todo: string;
  more: { label: string; url: string }[];
  en?: { clips?: EnClip[]; coursera?: EnCourse[] };
};

export type Course = {
  id: string;
  name: string;
  dates: string;
  summary: string;
  lessons: Lesson[];
};

const Y = "https://www.youtube.com/watch?v=";
const P = "https://www.youtube.com/playlist?list=";

// วันคัดเลือกออนไลน์ 27 ก.พ. 2570 (เที่ยงคืนเวลาไทย)
export const EXAM_DATE = Date.UTC(2027, 1, 26, 17);

// ระดับพื้นฐานที่เลือกได้ตอนสมัคร
export const LEVELS: { value: Level; label: string }[] = [
  { value: 0, label: "ยังไม่เคยเขียน Python" },
  { value: 1, label: "เขียน Python ได้แล้ว" },
  { value: 2, label: "เคยเทรนโมเดลแล้ว" },
];

// 7 หัวข้อของเนื้อหา เรียงตามลำดับที่ควรเรียน (COURSES ด้านล่างคือตารางเวลา)
export const TOPICS: Topic[] = [
  { id: "python", name: "Python", short: "Python", can: "เขียนโปรแกรมสั้น ๆ บน Google Colab ได้เอง" },
  { id: "data", name: "จัดการข้อมูล", short: "ข้อมูล", can: "เปิดไฟล์ข้อมูล กรอง สรุป และวาดกราฟให้คนอื่นเข้าใจได้" },
  { id: "ml", name: "Machine Learning", short: "Machine Learning", can: "สอนคอมให้ทำนายคำตอบจากข้อมูล และวัดได้ว่าแม่นแค่ไหน" },
  { id: "kaggle", name: "ลงสนาม Kaggle", short: "Kaggle", can: "ส่งคำตอบเข้าแข่งบน Kaggle และทำนายข้อมูลที่เปลี่ยนตามเวลาได้" },
  { id: "deep", name: "Deep Learning", short: "Deep Learning", can: "อธิบายได้ว่าโครงข่ายประสาทเทียมเรียนรู้อย่างไร และเทรนเองด้วย PyTorch" },
  { id: "apply", name: "ภาพ ข้อความ ระบบแนะนำ", short: "ภาพและข้อความ", can: "สร้างโมเดลที่แยกภาพ แยกข้อความ และแนะนำสิ่งที่คนน่าจะชอบได้" },
  { id: "mock", name: "ซ้อมแข่ง", short: "ซ้อมแข่ง", can: "ทำโจทย์เก่าให้จบใน 4 ชั่วโมงพร้อมกันทั้งทีม" },
];

// คอร์ส Coursera ที่ใช้กับมากกว่า 1 บท
const DATA_ANALYSIS: EnCourse = { path: "learn/data-analysis-with-python", title: "Data Analysis with Python", by: "IBM" };
const ML_SPEC: EnCourse = { path: "specializations/machine-learning-introduction", title: "Machine Learning Specialization", by: "Andrew Ng", long: true };

export const COURSES: Course[] = [
  {
    id: "data",
    name: "ปูพื้นฐานข้อมูล",
    dates: "28 ธ.ค. – 10 ม.ค.",
    summary: "เริ่มจาก Python และ Google Colab แล้วต่อด้วย NumPy, pandas และการวาดกราฟดูข้อมูล",
    lessons: [
      { id: "py", topic: "python", start: 0, name: "Python และ Google Colab", lang: "ไทย", title: "สอน Python เบื้องต้น จบในคลิปเดียว", by: "OneOneJaDev", mins: 58, url: Y + "d-CMQlhjn2c", todo: "เปิด Colab แล้วเขียนโปรแกรมคิดเกรดเอง", more: [{ label: "ไทย: เริ่มใช้ Google Colab", url: Y + "ivml0Rsh1So" }], en: { clips: [{ id: "8KCuHHeC_M0", title: "Learn Python in 1 Hour", by: "Bro Code" }, { id: "_uQrJ0TkZlc", title: "Python for Beginners", by: "Programming with Mosh" }], coursera: [{ path: "learn/python-for-applied-data-science-ai", title: "Python for Data Science & AI", by: "IBM" }] } },
      { id: "np", topic: "data", start: 1, name: "NumPy", lang: "ไทย", title: "NumPy บทที่ 1: array คืออะไร", by: "Learn Life", mins: 11, url: Y + "JvyuTfrNdH0", todo: "สร้างตารางคะแนน 5 คน 3 วิชา แล้วหาค่าเฉลี่ยแต่ละวิชา", more: [], en: { clips: [{ id: "KJlHh8mBQyY", title: "NumPy Arrays", by: "DataDaft" }] } },
      { id: "pd", topic: "data", start: 1, name: "pandas", lang: "ไทย", title: "pandas ฉบับใช้งานจริง: ตาราง, CSV, Excel", by: "stackpython", mins: 25, url: Y + "Pgx-lUq1JwU", todo: "เปิดไฟล์ CSV กรองแถว แล้วสรุปค่าเฉลี่ยตามกลุ่ม", more: [{ label: "ไทย: เพลย์ลิสต์ pandas โดยอาจารย์จุฬาฯ", url: P + "PLoTScYm9O0GGsOHPCeufxCLt-uGU5Rsuj" }], en: { clips: [{ id: "2uvysYbKdjM", title: "Complete Python Pandas Tutorial", by: "Keith Galli" }, { id: "_Eb0utIRdkw", title: "A Gentle Introduction to Pandas", by: "Rob Mulla" }], coursera: [DATA_ANALYSIS] } },
      { id: "viz", topic: "data", start: 1, name: "วาดกราฟดูข้อมูล", lang: "ไทย", title: "เพลย์ลิสต์กราฟด้วย seaborn (ดู 3–4 คลิปแรกก็พอ)", by: "prasertcbs", url: P + "PLoTScYm9O0GGC9QvLlrQGvMYatTjnOUwR", thumb: "TJ2xK3AV5RQ", todo: "วาดกราฟ 3 แบบจากข้อมูลชุดเดียวกัน", more: [{ label: "ไทย: เพลย์ลิสต์ matplotlib", url: P + "PLoTScYm9O0GGRvUsTmO8MQUkIuM1thTCf" }], en: { clips: [{ id: "xi0vhXFPegw", title: "Exploratory Data Analysis with Pandas", by: "Rob Mulla" }], coursera: [DATA_ANALYSIS] } },
    ],
  },
  {
    id: "tabular",
    name: "สร้างโมเดลจากตาราง",
    dates: "11 – 24 ม.ค.",
    summary: "รู้จัก Machine Learning วัดผลให้ถูก ใช้ Decision Tree และ Random Forest ส่ง Kaggle ครั้งแรก และทำนายข้อมูลตามเวลาด้วย XGBoost",
    lessons: [
      { id: "ml", topic: "ml", start: 1, name: "Machine Learning คืออะไร", lang: "ไทย", title: "Machine Learning สำหรับมือใหม่ 2026", by: "Nut Datasteps", mins: 32, url: Y + "yvyJcbYhPkU", todo: "เล่าให้เพื่อนฟังว่า train กับ test ต่างกันอย่างไร", more: [{ label: "ไทย: ซีรีส์ ML ด้วย Python EP0", url: Y + "qECgJKYxdzc" }], en: { clips: [{ id: "Gv9_4yMHFhI", title: "A Gentle Introduction to Machine Learning", by: "StatQuest" }], coursera: [{ path: "learn/machine-learning", title: "Supervised Machine Learning", by: "Andrew Ng" }, ML_SPEC] } },
      { id: "cv", topic: "ml", start: 1, name: "วัดผลให้ถูก", lang: "อังกฤษ", title: "Cross Validation อธิบายด้วยภาพ", by: "StatQuest with Josh Starmer", mins: 6, url: Y + "fSytzGwwBVw", todo: "วัดโมเดลเดิมด้วย 5-fold แล้วเทียบกับการแบ่งครั้งเดียว", more: [{ label: "ไทย: Overfitting คืออะไร", url: Y + "tiCc43jHtfA" }] },
      { id: "tree", topic: "ml", start: 1, name: "Decision Tree และ Random Forest", lang: "ไทย", title: "AI ซีรีส์ EP.3: โมเดลตระกูลต้นไม้", by: "Louis MakerLab", mins: 31, url: Y + "Uh14P___irg", todo: "เทรน Random Forest แล้วดูว่าคอลัมน์ไหนสำคัญที่สุด", more: [], en: { clips: [{ id: "_L39rN6gz7Y", title: "Decision and Classification Trees", by: "StatQuest" }, { id: "J4Wdy0Wc_xQ", title: "Random Forests Part 1", by: "StatQuest" }], coursera: [ML_SPEC] } },
      { id: "kg", topic: "kaggle", start: 2, name: "ส่ง Kaggle ครั้งแรก", lang: "อังกฤษ", title: "เริ่มแข่ง Titanic โดยทีมงาน Kaggle", by: "Kaggle", mins: 7, url: Y + "8yZMXCaFshs", todo: "ส่งคำตอบ Titanic ให้ขึ้นคะแนนบน leaderboard", more: [{ label: "หน้าโจทย์ Titanic", url: "https://www.kaggle.com/competitions/titanic" }], en: { clips: [{ id: "I3FBJdiExcg", title: "ทำ Titanic ทั้งโปรเจกต์", by: "Ken Jee" }] } },
      { id: "ts", topic: "kaggle", start: 2, name: "ข้อมูลตามเวลา และ XGBoost", lang: "อังกฤษ", title: "ทำนายการใช้ไฟฟ้าด้วย XGBoost", by: "Rob Mulla", mins: 23, url: Y + "vV12dGe_Fho", todo: "ทำตามคลิป แล้วเพิ่ม feature จากวันที่เองอีก 2 ตัว", more: [], en: { clips: [{ id: "z3ZnOW-S550", title: "ตอนต่อ เทคนิคขั้นสูง", by: "Rob Mulla" }] } },
    ],
  },
  {
    id: "deep",
    name: "ภาพ ข้อความ และระบบแนะนำ",
    dates: "25 ม.ค. – 7 ก.พ.",
    summary: "ทฤษฎี Neural Network และ PyTorch แล้วลงมือทำโจทย์ภาพ โจทย์ข้อความ และระบบแนะนำ",
    lessons: [
      { id: "nn", topic: "deep", start: 2, name: "Neural Network", lang: "ไทย", title: "ทฤษฎีโครงข่ายประสาทเทียม", by: "Patasu Duang", mins: 26, url: Y + "K1rU06R0pEY", todo: "วาดโครงข่ายเล็ก ๆ บนกระดาษ แล้วอธิบายทีละชั้น", more: [{ label: "ไทย: CNN คืออะไร", url: Y + "-VynvioleZs" }], en: { clips: [{ id: "aircAruvnKk", title: "But what is a neural network?", by: "3Blue1Brown" }], coursera: [{ path: "specializations/deep-learning", title: "Deep Learning Specialization", by: "Andrew Ng", long: true }] } },
      { id: "pt", topic: "deep", start: 2, name: "PyTorch", lang: "อังกฤษ", title: "PyTorch Full Course (ยาวมาก ดูแค่ 2 หัวข้อแรก)", by: "freeCodeCamp.org", mins: 1537, watch: "ดู 2 หัวข้อแรก", url: Y + "V_xro1bcAuA", todo: "เขียน training loop เองโดยไม่ลอก", more: [], en: { clips: [{ id: "GIsg-ZUy0MY", title: "PyTorch อีกคอร์ส", by: "freeCodeCamp.org" }], coursera: [{ path: "learn/pytorch-fundamentals", title: "PyTorch: Fundamentals", by: "Laurence Moroney" }] } },
      { id: "img", topic: "apply", start: 2, name: "โจทย์ภาพ", lang: "อังกฤษ", title: "แยกประเภทภาพด้วย ResNet", by: "Arpan Gupta", mins: 8, url: Y + "yr9tQnlkDQw", todo: "แยกภาพ 2 ประเภทจากรูปที่ถ่ายเอง", more: [], en: { clips: [{ id: "mn5QDKQ54dQ", title: "ResNet-18 ครบทั้งขั้นตอน", by: "Code With Aarohi" }] } },
      { id: "txt", topic: "apply", start: 2, name: "โจทย์ข้อความ", lang: "อังกฤษ", title: "Fine-tune BERT สำหรับแยกประเภทข้อความ", by: "Nachiketa Hebbar", mins: 11, url: Y + "EAIil0wD-1A", todo: "แยกรีวิวดีกับไม่ดีให้ได้", more: [], en: { clips: [{ id: "nxBHvP043Nw", title: "ใช้ DistilBERT ที่เล็กกว่า", by: "Kody Simpson" }] } },
      { id: "rec", topic: "apply", start: 2, name: "ระบบแนะนำ", lang: "อังกฤษ", title: "สร้างระบบแนะนำ 3 แบบด้วย Python", by: "Cloudvala", mins: 9, url: Y + "_nC-OTDjrgE", todo: "ทำระบบแนะนำหนังจากคะแนนของผู้ใช้", more: [], en: { clips: [{ id: "w1GSq80nGC4", title: "เขียน collaborative filtering เอง", by: "jcm" }] } },
    ],
  },
  {
    id: "practice",
    name: "ซ้อมแข่งด้วยกัน",
    dates: "8 – 21 ก.พ.",
    summary: "ซ้อมทำโจทย์เก่า IOAI แบบจับเวลา 4 ชั่วโมงพร้อมกันทั้งทีม",
    lessons: [
      { id: "mock", topic: "mock", start: 2, name: "ซ้อมจับเวลา 4 ชั่วโมง", lang: "ลงมือทำ", title: "โจทย์เก่า IOAI 2024 (ไม่ใช่คลิป)", by: "IOAI", mins: 240, url: "https://github.com/IOAI-official/IOAI-2024", todo: "ทำพร้อมกันทั้งทีมอย่างน้อย 2 รอบ แล้วคุยกันว่าพลาดตรงไหน", more: [{ label: "โจทย์เก่า IOAI 2025", url: "https://github.com/IOAI-official/IOAI-2025" }] },
    ],
  },
];

// ข้อมูลการแข่ง (หน้า "การแข่ง")
export const COMPETITION = {
  about: "การแข่งขัน AI ระดับ ม.ปลาย ทีมละ 1–3 คน คละโรงเรียนได้ สมัครฟรี แต่ละข้อให้ข้อมูลมา แล้วแข่งกันว่าโมเดลของใครทำนายแม่นกว่า",
  dates: [
    { date: "15 ก.พ. 2570", label: "ปิดรับสมัคร" },
    { date: "27 ก.พ. 2570", label: "คัดเลือกออนไลน์ 4 ชั่วโมง" },
    { date: "2 มี.ค. 2570", label: "ประกาศทีมเข้ารอบ" },
    { date: "18–21 มี.ค. 2570", label: "รอบชิงที่มหาวิทยาลัยหอการค้าไทย" },
  ],
  registerUrl: "https://codeleagues.com/haic/",
  disclaimer: "เว็บนี้ทำขึ้นเองเพื่อใช้เรียน ไม่ใช่เว็บทางการของผู้จัด",
};
