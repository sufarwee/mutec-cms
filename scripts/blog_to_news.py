"""แปลงโพสต์ Blogger (RAGDATA/blog) -> src/content/news/*.md + รูปไป src/assets/news/
ใช้: python3 -I scripts/blog_to_news.py"""
import json, re, os, shutil
M = {  # slug เดิม -> (slug ใหม่, หมวด, หัวข้อที่อ่านง่าย หรือ None = ใช้ของเดิม)
 '2026': ('openhouse-2026', 'กิจกรรม', 'เปิดรับสมัครแล้ว มหกรรมวิชาการเปิดบ้านปาตารายอ Open House 2026'),
 'graduation-check': ('graduation-check', 'บริการ', 'ระบบตรวจสอบผู้สำเร็จการศึกษา (Graduation check)'),
 '22568': ('final-exam-schedule-2-2568', 'ประกาศ', 'ประกาศตารางสอบปลายภาคเรียนที่ 2/2568 (เปลี่ยนวันสอบ)'),
 'blog-post_10': ('admission-2569', 'รับสมัคร', 'เปิดรับสมัครนักศึกษาใหม่ ปวช. ปีการศึกษา 2569'),
 '2': ('teacher-recruitment-2568', 'ร่วมงานกับเรา', None),
 'o-net-3-5': ('onet-test-center-2568', 'กิจกรรม', 'มูเทคเป็นสนามสอบ O-NET ม.3 ให้ 5 โรงเรียนในสังกัด สช. อำเภอสะบ้าย้อย'),
 '22568_16': ('tuition-fee-2-2568', 'ประกาศ', 'ประกาศค่าธรรมเนียมการศึกษา 2/2568: เรียนฟรี ไม่เก็บค่าเทอม'),
 '22568_13': ('final-exam-calendar-2-2568', 'ประกาศ', 'ประกาศกำหนดการปฏิทินสอบปลายภาค 2/2568'),
 'welcome': ('mourning-queen-sirikit', 'ประกาศ', 'ถวายความอาลัย สมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง'),
}  # blog-post / blog-post_16 = ประวัติผู้บริหาร, comm-tech = ข้อมูลสาขา -> ไม่ใช่ข่าว ย้ายไปหน้าอื่น
imgs = {}
for x in json.load(open('RAGDATA/images-blog/manifest.json')):
    imgs.setdefault(x['page'].split('/', 1)[1], []).append(x['file'])
os.makedirs('src/content/news', exist_ok=True); os.makedirs('src/assets/news', exist_ok=True)
for p in json.load(open('RAGDATA/blog/index.json')):
    if p['slug'] not in M: continue
    slug, cat, title = M[p['slug']]
    title = title or p['title']
    raw = open(f"RAGDATA/blog/{p['published'][:10]}-{p['slug']}.md").read().split('\n\n', 1)[1]
    lines, embeds = [], []
    for l in raw.split('\n'):
        l = l.strip()
        if not l or l.startswith('![') or 'facebook.com/hashtag' in l or 'blogger.googleusercontent' in l or re.fullmatch(r'#\S+', l): continue
        if l.startswith('[iframe]'): embeds.append(l.split(' ', 1)[1]); continue
        m = re.fullmatch(r'<(https?://[^>]+)>', l)
        if m:
            if lines and lines[-1] == m.group(1): continue
            lines.append(m.group(1)); continue
        if lines and l == lines[-1]: continue
        l = re.sub(r'\s*#\S+', '', l) if l.count('#') >= 2 else l
        lines.append(l)
    body = []
    for l in lines:
        if re.match(r'https?://', l): body.append(f'<{l}>')
        elif re.match(r'^\d+\.\S', l): body.append(re.sub(r'^(\d+)\.', r'\1. ', l))
        else: body.append(l)
    body = '\n\n'.join(body).replace('\n\n1. ', '\n\n1. ')
    body = re.sub(r'\n\n(\d+\. )', r'\n\1', body)  # รายการเลขให้อยู่ติดกัน
    files = []
    for i, f in enumerate(imgs.get(p['slug'], [])):
        ext = f.rsplit('.', 1)[1]; nf = f'{slug}-{i+1}.{ext}'
        shutil.copy(f'RAGDATA/images-blog/{f}', f'src/assets/news/{nf}'); files.append(f'../../assets/news/{nf}')
    summary = next((l for l in lines if len(l) > 30 and not l.startswith('http')), title)[:160]
    fm = ['---', f'title: "{title}"', f"date: {p['published'][:10]}", f'category: "{cat}"', f'summary: "{summary.replace(chr(34), "")}"']
    if files: fm.append(f'cover: "{files[0]}"')
    if len(files) > 1: fm.append('gallery:\n' + '\n'.join(f'  - "{x}"' for x in files[1:]))
    if embeds: fm.append(f'embed: "{embeds[0]}"')
    fm.append(f"legacyUrl: \"{p['url']}\"")
    fm.append('---')
    open(f'src/content/news/{slug}.md', 'w').write('\n'.join(fm) + '\n\n' + body.strip() + '\n')
    print(slug, len(files), 'imgs')
