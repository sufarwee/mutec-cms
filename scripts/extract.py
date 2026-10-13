"""ดึงเนื้อหาจากไฟล์ offline (SiteSucker) ของ www.mutec.ac.th + mutecblog.blogspot.com -> RAGDATA/*.md + images.json
ใช้: python3 -I scripts/extract.py <โฟลเดอร์ sitesucker> <โฟลเดอร์ RAGDATA>"""
import sys, re, html, json, os
from html.parser import HTMLParser
from urllib.parse import unquote, parse_qs, urlparse

SRC, OUT = sys.argv[1], sys.argv[2]
NAV = {'หน้าหลัก','OpenHouse','คู่มือ','ตารางรายการแข่งขัน','ลงทะเบียน/สมัครแข่งขัน','สรุปผลการแข่งขัน','ดาวน์โหลดเกียรติบัตร',
       'สมัครเรียน','ระบบสารสนเทศ','เกี่ยวกับเรา','คำถามที่พบบ่อย FAQ','Mutec','More','I','Google Sites','Report abuse',
       'Search this site','Embedded Files','Skip to main content','Skip to navigation'}
images = []

def clean_link(u):
    if 'google.com/url' in u:
        q = parse_qs(urlparse(html.unescape(u)).query).get('q')
        if q: return q[0]
    return html.unescape(u)

class Walk(HTMLParser):
    def __init__(s):
        super().__init__(); s.out=[]; s.skip=0; s.href=None
    def handle_starttag(s, t, a):
        a = dict(a)
        if t in ('script','style','nav'): s.skip += 1
        if t == 'img' and a.get('src','').startswith('http') and 'googleusercontent' in a['src']:
            s.out.append(('img', a['src'], a.get('alt') or ''))
        if t == 'a' and a.get('href','').startswith('http'): s.out.append(('link', clean_link(a['href'])))
        if t == 'iframe' and a.get('src'): s.out.append(('iframe', a['src']))
        if t in ('p','div','h1','h2','h3','li','br'): s.out.append(('br',))
    def handle_endtag(s, t):
        if t in ('script','style','nav') and s.skip: s.skip -= 1
    def handle_data(s, d):
        if not s.skip and d.strip(): s.out.append(('txt', d))

def render(seq, page):
    lines, cur = [], ''
    for it in seq:
        if it[0] == 'txt': cur += it[1]
        else:
            if cur.strip(): lines.append(re.sub(r'\s+', ' ', cur).strip())
            cur = ''
            if it[0] == 'img':
                images.append({'page': page, 'url': it[1], 'alt': it[2]}); lines.append(f'![{it[2]}]({it[1]})')
            elif it[0] == 'link': lines.append(f'<{it[1]}>')
            elif it[0] == 'iframe': lines.append(f'[iframe] {it[1]}')
    if cur.strip(): lines.append(cur.strip())
    out, prev = [], None
    for l in lines:
        if l in NAV or l == prev: continue
        out.append(l); prev = l
    return '\n'.join(out)

# --- Google Sites
site = os.path.join(SRC, 'www.mutec.ac.th')
os.makedirs(f'{OUT}/site', exist_ok=True)
for root, _, files in os.walk(site):
    for f in sorted(files):
        if not f.endswith('.html') or f.startswith('_'): continue
        p = os.path.join(root, f); rel = os.path.relpath(p, site)
        s = open(p, encoding='utf-8', errors='ignore').read()
        m = re.search(r'(?s)<div role="main".*', s); body = m.group(0) if m else s
        w = Walk(); w.feed(body)
        title = html.unescape(re.search(r'<title>(.*?)</title>', s, re.S).group(1).strip())
        name = rel.replace('/', '__').replace('.html', '')
        open(f'{OUT}/site/{name}.md', 'w').write(f'# {title}\nsource: https://www.mutec.ac.th/{rel.replace(".html","")}\n\n' + render(w.out, rel))

# --- Blogger (Atom feed มีเนื้อหาเต็ม)
os.makedirs(f'{OUT}/blog', exist_ok=True)
feed = open(os.path.join(SRC, 'mutecblog.blogspot.com/feeds/posts/default'), encoding='utf-8').read()
posts = []
for e in re.findall(r'(?s)<entry>(.*?)</entry>', feed):
    t = html.unescape(re.search(r"(?s)<title type='text'>(.*?)</title>", e).group(1)).strip()
    pub = re.search(r'<published>(.*?)</published>', e).group(1)
    link = re.search(r"<link rel='alternate' type='text/html' href='([^']*)'", e).group(1)
    c = html.unescape(re.search(r"(?s)<content type='html'>(.*?)</content>", e).group(1))
    slug = link.rsplit('/', 1)[1].replace('.html', '')
    w = Walk(); w.feed(c)
    body = render(w.out, 'blog/' + slug)
    posts.append({'title': t, 'published': pub, 'url': link, 'slug': slug})
    open(f'{OUT}/blog/{pub[:10]}-{slug}.md', 'w').write(f'# {t}\npublished: {pub}\nsource: {link}\n\n{body}')

# Blogger images: ใช้รูปจาก <a href> (ขนาดเต็ม) ด้วย
json.dump(images, open(f'{OUT}/images.json', 'w'), ensure_ascii=False, indent=1)
json.dump(posts, open(f'{OUT}/blog/index.json', 'w'), ensure_ascii=False, indent=1)
print(len(images), 'images;', len(posts), 'posts')
