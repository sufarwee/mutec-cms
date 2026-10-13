"""โหลดรูปต้นฉบับขนาดเต็มจาก Google (Sites + Blogger) ตาม RAGDATA/images.json -> RAGDATA/images-raw/
ใช้: python3 -I scripts/fetch_images.py RAGDATA"""
import sys, json, re, hashlib, os, urllib.request, concurrent.futures as cf
R = sys.argv[1]; out = f'{R}/images-raw'; os.makedirs(out, exist_ok=True)
im = json.load(open(f'{R}/images.json'))
def full(u):  # ตัด =w1280 / =w576-h323 แล้วขอขนาดต้นฉบับ (=s0)
    base = re.sub(r'=[swh][0-9][^/]*$', '', u)
    return base + '=s0'
def get(u):
    name = hashlib.sha1(re.sub(r'=[^/]*$', '', u).encode()).hexdigest()[:12]
    for f in os.listdir(out):
        if f.startswith(name): return u, f
    req = urllib.request.Request(full(u), headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=120) as r:
        ct = r.headers.get('Content-Type', 'image/jpeg'); data = r.read()
    ext = {'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif'}.get(ct.split(';')[0], 'jpg')
    f = f'{name}.{ext}'; open(f'{out}/{f}', 'wb').write(data); return u, f
urls = sorted({i['url'] for i in im})
mp = {}
with cf.ThreadPoolExecutor(8) as ex:
    for fut in cf.as_completed([ex.submit(get, u) for u in urls]):
        try: u, f = fut.result(); mp[u] = f
        except Exception as e: print('FAIL', e)
for i in im: i['file'] = mp.get(i['url'])
json.dump(im, open(f'{R}/images.json', 'w'), ensure_ascii=False, indent=1)
print(len(mp), '/', len(urls), 'downloaded')
