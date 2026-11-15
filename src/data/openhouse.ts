// ระบบงาน OpenHouse (มหกรรมวิชาการเปิดบ้านปาตารายอ) — หน้าตาเดิมจาก embed ใน Google Sites (RAGDATA/site-embeds)
// ไฟล์ระบบอยู่ที่ public/openhouse-apps/*.html (ดึงข้อมูลจาก Google Apps Script/Sheet เดิม)
export const openhouseApps = [
  { slug: 'schedule', name: 'ตารางรายการแข่งขัน', desc: 'รายการแข่งขันทั้งหมด ระดับชั้น วัน เวลา ห้องแข่งขัน และผู้รับผิดชอบ', app: '/openhouse-apps/schedule.html' },
  { slug: 'register', name: 'ลงทะเบียน / สมัครแข่งขัน', desc: 'ลงทะเบียนสมัครแข่งขันและร่วมสนับสนุนงาน', app: '/openhouse-apps/register.html' },
  { slug: 'awards', name: 'สรุปผลการแข่งขัน', desc: 'ตารางสรุปเหรียญรางวัลการแข่งขันวิชาการ', app: '/openhouse-apps/awards.html' },
  { slug: 'certificate', name: 'ดาวน์โหลดเกียรติบัตร', desc: 'ตรวจสอบผลการแข่งขันและดาวน์โหลดเกียรติบัตร', app: '/openhouse-apps/certificate.html' },
];
export const openhouseGuide = { name: 'คู่มือการสมัครแข่งขัน', url: 'https://canva.link/maf3mraiqbhvb1g' };
export const openhouseAdmin = { name: 'ระบบจัดการแข่งขัน (คณะกรรมการ)', url: 'https://mutecc.github.io/Vichakarn/' };
