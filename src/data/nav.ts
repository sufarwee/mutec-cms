// เมนูหลัก — แก้ที่นี่ที่เดียว ใช้ทั้ง header, footer และ llms.txt
export const nav = [
  { name: 'เกี่ยวกับเรา', href: '/about', children: [
    { name: 'ประวัติและปรัชญา', href: '/about' },
    { name: 'สารจากผู้อำนวยการ', href: '/about/director' },
    { name: 'ผู้บริหารและบุคลากร', href: '/about/people' },
    { name: 'เครือข่ายความร่วมมือ', href: '/about#partners' },
  ] },
  { name: 'หลักสูตร', href: '/programs', children: [
    { name: 'เทคโนโลยีธุรกิจดิจิทัล (DBT)', href: '/programs/dbt' },
    { name: 'ภาษาต่างประเทศธุรกิจบริการ (FLS)', href: '/programs/fls' },
  ] },
  { name: 'สมัครเรียน', href: '/admission' },
  { name: 'ข่าวสาร', href: '/news' },
  { name: 'OpenHouse', href: '/openhouse' },
  { name: 'คำถามที่พบบ่อย', href: '/faq' },
  { name: 'ติดต่อ', href: '/contact' },
];

export const footerLinks = [
  { name: 'ข้อมูลสาธารณะ / เอกสารเผยแพร่', href: '/public-info' },
  { name: 'ระบบสำหรับครูและนักเรียน', href: '/portal' },
  { name: 'ร้องเรียน / แจ้งเบาะแส', href: '/complaints' },
  { name: 'นโยบายความเป็นส่วนตัว', href: '/privacy' },
  { name: 'นโยบายคุกกี้', href: '/privacy#cookies' },
];
