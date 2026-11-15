// ระบบสำหรับครูและนักเรียน — URL ตรวจแล้ว 2026-10-14 (ดู RAGDATA/required-pages.md ส่วนที่ 5)
// verify: true = ยังต้องยืนยันกับวิทยาลัยว่าใช้ระบบนี้จริง
export type Sys = { name: string; desc: string; url: string; owner: string; verify?: boolean; who?: 'ครู' | 'นักเรียน' };
export type Group = { id: string; group: string; note: string; icon: string; items: Sys[] };

export const portal: Group[] = [
  {
    id: 'college',
    icon: 'school',
    group: 'ระบบของวิทยาลัย',
    note: 'ระบบที่วิทยาลัยพัฒนาและดูแลเอง',
    items: [
      { name: 'Mutec Plus', desc: 'ระบบภายในสำหรับครูและนักเรียน', url: 'https://www.mis.mutec.ac.th/', owner: 'MUTEC' },
      { name: 'ตรวจสอบผู้สำเร็จการศึกษา', desc: 'Graduation check', url: '/news/graduation-check', owner: 'MUTEC' },
      { name: 'ระบบรับสมัคร ปวช. 2570', desc: 'ระบบรับสมัครตามประกาศ 01/2570', url: 'https://mutec-roadshow-2570.vercel.app', owner: 'MUTEC' },
      { name: 'Mutec Short URL', desc: 'ระบบย่อลิงก์ ใช้ฟรี', url: 'https://mutecc.github.io/shorturl/', owner: 'MUTEC' },
      { name: 'ระบบจัดการแข่งขันวิชาการ', desc: 'สำหรับคณะกรรมการ OpenHouse', url: 'https://mutecc.github.io/Vichakarn/', owner: 'MUTEC' },
    ],
  },
  {
    id: 'tools',
    icon: 'laptop',
    group: 'บัญชีและเครื่องมือการเรียน',
    note: 'ใช้ได้ทั้งครูและนักเรียน',
    items: [
      { name: 'Microsoft 365', desc: 'Outlook, Teams, Word, Excel', url: 'https://www.office.com', owner: 'Microsoft', verify: true },
      { name: 'Gmail', desc: 'อีเมล Google', url: 'https://mail.google.com', owner: 'Google' },
      { name: 'Google Classroom', desc: 'ห้องเรียนออนไลน์ ส่งงาน', url: 'https://classroom.google.com', owner: 'Google' },
      { name: 'Google Drive', desc: 'เก็บไฟล์และเอกสาร', url: 'https://drive.google.com', owner: 'Google' },
      { name: 'Canva for Education', desc: 'ออกแบบสื่อ นักเรียนมูเทคใช้ Premium ฟรี', url: 'https://www.canva.com/education/', owner: 'Canva' },
      { name: 'Thai MOOC', desc: 'คอร์สเรียนออนไลน์ฟรี', url: 'https://thaimooc.ac.th/', owner: 'Thai MOOC' },
    ],
  },
  {
    id: 'student',
    icon: 'cap',
    group: 'สำหรับนักเรียน',
    note: 'ทุน กู้ยืม การสมัคร และสิทธิเมื่อเริ่มทำงาน',
    items: [
      { name: 'กยศ. ยื่นกู้ (DSL)', desc: 'กองทุนเงินให้กู้ยืมเพื่อการศึกษา', url: 'https://wsa.dsl.studentloan.or.th/', owner: 'กยศ.' },
      { name: 'รับสมัครอาชีวะออนไลน์', desc: 'ระบบรับสมัครกลางของ สอศ.', url: 'https://admission.vec.go.th/', owner: 'สอศ.' },
      { name: 'VDLP เรียนออนไลน์', desc: 'สื่อดิจิทัลอาชีวศึกษา', url: 'https://vdlp.vec.go.th', owner: 'สอศ.' },
      { name: 'สถาบันคุณวุฒิวิชาชีพ', desc: 'TPQI ทดสอบและรับรองมาตรฐานวิชาชีพ', url: 'https://www.tpqi.go.th/', owner: 'TPQI' },
      { name: 'กสศ.', desc: 'ทุนและความช่วยเหลือเพื่อความเสมอภาคทางการศึกษา', url: 'https://eef.or.th', owner: 'กสศ.' },
      { name: 'กรมพัฒนาฝีมือแรงงาน', desc: 'ฝึกอบรมและทดสอบมาตรฐานฝีมือแรงงาน', url: 'https://www.dsd.go.th', owner: 'กระทรวงแรงงาน' },
      { name: 'ประกันสังคม', desc: 'สิทธิประโยชน์เมื่อเริ่มทำงาน', url: 'https://www.sso.go.th', owner: 'สำนักงานประกันสังคม' },
      { name: 'สปสช.', desc: 'ตรวจสอบสิทธิหลักประกันสุขภาพ', url: 'https://www.nhso.go.th', owner: 'สปสช.' },
    ],
  },
  {
    id: 'teacher',
    icon: 'board',
    group: 'สำหรับครูและบุคลากร',
    note: 'ระบบงานของ สอศ. สำหรับอาชีวศึกษาเอกชน',
    items: [
      { name: 'PVRS', desc: 'ระบบงานทะเบียนวัดผล สถานศึกษาอาชีวศึกษาเอกชน', url: 'https://pvrs.vec.go.th/web/Login.htm?mode=index', owner: 'สอศ.', verify: true },
      { name: 'PVIS', desc: 'ระบบสารสนเทศสถานศึกษาอาชีวศึกษาเอกชน', url: 'https://pvis.vec.go.th/pvis/Login.htm?mode=index', owner: 'สอศ.', verify: true },
      { name: 'DVE-DATA', desc: 'ฐานข้อมูลอาชีวศึกษาระบบทวิภาคี', url: 'https://dve.vec.go.th/', owner: 'สอศ.' },
      { name: 'V-COP', desc: 'ศูนย์ข้อมูลกำลังคนอาชีวศึกษา', url: 'https://v-cop.go.th/', owner: 'สอศ.' },
      { name: 'Zero Dropout', desc: 'ติดตามผู้เรียนหลุดจากระบบ', url: 'https://zerodropout.vec.go.th/LoginDropOut.htm?mode=index', owner: 'สอศ.' },
      { name: 'สอช.', desc: 'สำนักบริหารการอาชีวศึกษาเอกชน: หนังสือเวียน แบบฟอร์ม', url: 'https://vecp.vec.go.th/', owner: 'สอศ.' },
      { name: 'ศธ.02 ออนไลน์', desc: 'ระบบทะเบียนของสถานศึกษารัฐ (ใช้เมื่อวิทยาลัยยืนยันว่าใช้)', url: 'https://std2018.vec.go.th/web/', owner: 'สอศ.', verify: true },
      { name: 'สำนักมาตรฐานฯ สอศ.', desc: 'หลักสูตรและประกันคุณภาพอาชีวศึกษา', url: 'https://bsq.vec.go.th/', owner: 'สอศ.' },
      { name: 'ร้องเรียนทุจริต สอศ.', desc: 'ช่องทางแจ้งเรื่องของ สอศ.', url: 'https://anticorrupt.vec.go.th/', owner: 'สอศ.' },
      { name: 'สคส. (PDPA)', desc: 'คณะกรรมการคุ้มครองข้อมูลส่วนบุคคล', url: 'https://www.pdpc.or.th/', owner: 'สคส.' },
      { name: 'คุรุสภา', desc: 'ใบอนุญาตประกอบวิชาชีพครู', url: 'https://www.ksp.or.th/', owner: 'คุรุสภา' },
    ],
  },
];

// หน่วยงานที่เกี่ยวข้อง (ใช้ในหน้าเกี่ยวกับเรา / ข้อมูลสาธารณะ)
export const agencies = [
  { name: 'สำนักงานคณะกรรมการการอาชีวศึกษา (สอศ.)', url: 'https://www.vec.go.th/' },
  { name: 'สำนักบริหารการอาชีวศึกษาเอกชน (สอช.)', url: 'https://vecp.vec.go.th/' },
  { name: 'ศูนย์อาชีวศึกษาทวิภาคี', url: 'https://dvec.vec.go.th/' },
  { name: 'สำนักมาตรฐานการอาชีวศึกษาและวิชาชีพ', url: 'https://bsq.vec.go.th/' },
  { name: 'สำนักงานรับรองมาตรฐานและประเมินคุณภาพการศึกษา (สมศ.)', url: 'https://www.onesqa.or.th' },
  { name: 'กระทรวงศึกษาธิการ (ศธ.)', url: 'https://www.moe.go.th' },
  { name: 'กองทุนเงินให้กู้ยืมเพื่อการศึกษา (กยศ.)', url: 'https://www.studentloan.or.th/' },
];
