// เมนูหลัก — แก้ที่นี่ที่เดียว ใช้ทั้ง header, footer และ llms.txt
// เมนูย่อยซ้อนได้ 1 ชั้น (children ใน children) เช่น กิจกรรม > OpenHouse > ตารางแข่งขัน
type NavItem = { name: string; href: string; children?: NavItem[] };
export const nav: NavItem[] = [
  { name: 'เกี่ยวกับเรา', href: '/about', children: [
    { name: 'ประวัติและปรัชญา', href: '/about' },
    { name: 'สารจากผู้อำนวยการ', href: '/about/director' },
    { name: 'ผู้บริหารและบุคลากร', href: '/about/people' },
    { name: 'เครือข่ายความร่วมมือ', href: '/about#partners' },
    { name: 'คำถามที่พบบ่อย (FAQ)', href: '/faq' },
  ] },
  { name: 'หลักสูตร', href: '/programs', children: [
    { name: 'เทคโนโลยีธุรกิจดิจิทัล (DBT)', href: '/programs/dbt' },
    { name: 'ภาษาต่างประเทศธุรกิจบริการ (FLS)', href: '/programs/fls' },
  ] },
  { name: 'สมัครเรียน', href: '/admission' },
  { name: 'กิจกรรม', href: '/roadshow', children: [
    { name: 'โรดโชว์แนะแนว 2570', href: '/roadshow' },
    { name: 'OpenHouse 2026 (ปาตารายอ)', href: '/openhouse', children: [
      { name: 'ภาพรวมงาน', href: '/openhouse' },
      { name: 'คู่มือการสมัครแข่งขัน', href: 'https://canva.link/maf3mraiqbhvb1g' },
      { name: 'ตารางรายการแข่งขัน', href: '/openhouse/schedule' },
      { name: 'ลงทะเบียน / สมัครแข่งขัน', href: '/openhouse/register' },
      { name: 'สรุปผลการแข่งขัน', href: '/openhouse/awards' },
      { name: 'ดาวน์โหลดเกียรติบัตร', href: '/openhouse/certificate' },
    ] },
  ] },
  { name: 'ข่าวสาร', href: '/news' },
  { name: 'คำถามที่พบบ่อย', href: '/faq' },
  { name: 'ติดต่อ', href: '/contact' },
];

export const footerLinks = [
  { name: 'ข้อมูลสาธารณะ / เอกสารเผยแพร่', href: '/public-info' },
  { name: 'ระบบสำหรับครูและนักเรียน', href: '/portal' },
  { name: 'แปลงรูปเป็น WebP', href: '/tools/webp' },
  { name: 'ร้องเรียน / แจ้งเบาะแส', href: '/complaints' },
  { name: 'นโยบายความเป็นส่วนตัว', href: '/privacy' },
  { name: 'นโยบายคุกกี้', href: '/privacy#cookies' },
];
