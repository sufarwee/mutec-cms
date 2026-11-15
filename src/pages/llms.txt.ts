// /llms.txt — สรุปข้อมูลวิทยาลัยเป็นข้อความล้วนให้ AI อ่านง่าย (ข้อเสนอมาตรฐาน llmstxt.org)
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, admission, programs, leaders } from '../data/site';
import faqOrder from '../data/faq.json';

export const GET: APIRoute = async () => {
  const news = (await getCollection('news', (n) => !n.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const order = faqOrder.map((f) => f.id);
  const faq = (await getCollection('faq')).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const u = (p: string) => new URL(p, site.url).href;
  const body = `# ${site.nameTh} (${site.short})

> ${site.nameTh} หรือ ${site.nameEn} (ชื่อเดิม ${site.formerName}) เป็นสถานศึกษาอาชีวศึกษาเอกชน ก่อตั้ง พ.ศ. ${site.founded} ภายใต้${site.foundation} ตั้งอยู่ที่ ${site.address} เปิดสอน${admission.level} ${programs.length} สาขา ${admission.tuition} คำขวัญ: "${site.motto.join(' ')}"

## ข้อมูลสำคัญ
- ระดับที่เปิดสอน: ${admission.level} รับ${admission.requirement}
- ค่าเรียน: ${admission.tuition}
- โครงสร้างการเรียน: ${admission.structure}
- บริการ: ${admission.services.join(', ')}
- ผู้บริหาร: ${leaders.map((l) => `${l.name} (${l.role})`).join(', ')}
- ติดต่อ: โทร ${site.phone.number}, อีเมล ${site.email}, Facebook ${site.facebook}
- สมัครเรียน: ทักแชท Messenger ${admission.applyUrl} หรือระบบรับสมัคร ${admission.systemUrl}

## หลักสูตร
${programs.map((p) => `- [สาขา${p.nameTh} (${p.code}, ${p.nameEn})](${u(`/programs/${p.slug}`)}): ${p.about}`).join('\n')}

## หน้าหลัก
- [เกี่ยวกับเรา](${u('/about')}): ประวัติ ปรัชญา และเครือข่ายความร่วมมือ
- [สารจากผู้อำนวยการ](${u('/about/director')})
- [ผู้บริหารและบุคลากร](${u('/about/people')})
- [สมัครเรียน](${u('/admission')})
- [คำถามที่พบบ่อย](${u('/faq')})
- [ระบบสำหรับครูและนักเรียน](${u('/portal')})
- [ติดต่อ](${u('/contact')})

## คำถามที่พบบ่อย
${faq.map((f) => `- ถาม: ${f.data.q}\n  ตอบ: ${f.data.a}`).join('\n')}

## ข่าวล่าสุด
${news.slice(0, 10).map((n) => `- [${n.data.title}](${u(`/news/${n.id}`)}) (${n.data.date.toISOString().slice(0, 10)}): ${n.data.summary}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
