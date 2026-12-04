import re, sys, glob, json
sys.path.insert(0, '/tmp/repo/tools_build')
from extract import blocks
EN = open('/tmp/nsm-orig.html', encoding='utf-8').read()
a = EN.index('<article class="bs-article">'); b = EN.index('</article>')
head, art, tail = EN[:a], EN[a:b], EN[b:]

tr = {}
for f in sorted(glob.glob('/tmp/repo/tools_build/nsm/0*.txt')):
    parts = re.split(r'^##(\d+)\s*$', open(f, encoding='utf-8').read(), flags=re.M)
    for i in range(1, len(parts), 2): tr[int(parts[i])] = ' '.join(parts[i+1].strip().split('\n')).strip()
bl = blocks(art)
assert len(bl) == 510 and len(tr) == 510, (len(bl), len(tr))

cites = {}
for m in re.finditer(r'<sup class="bs-cite"><a href="#src-(\d+)" title="([^"]*)">\[\d+\]</a></sup>', art):
    cites[m.group(1)] = m.group(0)

LAT = re.compile(r"[A-Za-z0-9][A-Za-z0-9.\-/+_'’%:@=]*(?:\s+[A-Za-z0-9][A-Za-z0-9.\-/+_'’%:@=]*)*")
def ltr(text):
    out = []; incode = 0
    for p in re.split(r'(<[^>]+>|&#?\w+;)', text):
        if p.startswith('<code'): incode += 1
        if p == '</code>': incode -= 1
        if incode or p.startswith('<') or (p.startswith('&') and p.endswith(';')) or not p: out.append(p); continue
        def f(m):
            s = m.group(0)
            core = s.rstrip('.-/+_\'’:=')
            tail_ = s[len(core):]
            if not re.search('[A-Za-z]', core) and len(core) < 3: return s
            return f'<span class="ltr">{core}</span>{tail_}'
        out.append(LAT.sub(f, p))
    return ''.join(out)

def conv(i, en_inner, ar):
    n_en = len(re.findall(r'bs-cite', en_inner))
    toks = re.findall(r'\{(\d+)\}', ar)
    assert n_en == len(toks), (i, n_en, toks)
    ar = re.sub(r'\{(\d+)\}', lambda m: '\x00' + m.group(1) + '\x00', ar)
    ar = ltr(ar)
    return re.sub('\x00(\\d+)\x00', lambda m: cites[m.group(1)], ar)

for i in range(len(bl) - 1, -1, -1):
    s0, e0, k, inner = bl[i]
    art = art[:s0] + conv(i, inner, tr[i]) + art[e0:]

art = art.replace('>The line I keep<', '>الجملة ال هفتكرها<')
art = art.replace('<span class="bs-sec-num">Sources</span>', '<span class="bs-sec-num">المصادر</span>').replace('<h2>Where this comes from</h2>', '<h2>المعلومات دي جاية منين</h2>')
art = art.replace('Written as a study summary in my own words, not as a replacement for the book. If a sentence here matters to a decision, read the chapter it came from. Page numbers are the book\'s own.',
                  'مكتوب كملخص مذاكرة بكلامي، مش بديل عن الكتاب. لو جملة هنا فارقة في قرار، ارجع للـ chapter ال جت منه. أرقام الصفحات هي أرقام الكتاب نفسه.')
art = art.replace('<p class="bs-src">Sources: ', '<p class="bs-src">المصادر: ')
art = art.replace('class="bs-kind">book<', 'class="bs-kind">كتاب<').replace('cited in:', 'اتذكر في:').replace('(publisher page)', '(صفحة الناشر)')
art = art.replace('>Intro</a>', '>المقدمة</a>').replace('>Conclusion</a>', '>الخاتمة</a>')
art = re.sub(r'>Ch (\d+)</a>', r'>ف \1</a>', art)
art = art.replace('Animated. Loops about every 10 seconds. Static frame if your device asks for reduced motion.', 'متحرك. بيعيد نفسه كل حوالي 10 ثواني. صورة ثابتة لو جهازك طالب تقليل الحركة.')
art = art.replace('aria-label="Pause animation">Pause<', 'aria-label="إيقاف الحركة">إيقاف<')

from_svg = json.load(open('/tmp/nsm_svg.json', encoding='utf-8'))
AR = {}
for l in open('/tmp/repo/tools_build/nsm/svg.txt', encoding='utf-8').read().split('\n'):
    if not l.strip(): continue
    i, v = l.split('|', 1); AR[from_svg[int(i)]] = v
def _t(m):
    inner = m.group(2); v = AR.get(inner, inner)
    if v != inner:
        v = re.sub(r'(?<![\u0600-\u06FF])و(?=[A-Za-z])', 'و ', v)
        if re.search('[\u0600-\u06ff]', v): v = '\u202b' + v + '\u202c'
    return m.group(1) + v + '</text>'
art = re.sub(r'(<text\b[^>]*>)([^<]*)</text>', _t, art)

h = head
h = h.replace('<html lang="en">', '<html lang="ar" dir="rtl">')
h = h.replace('<title>The Practice of Network Security Monitoring — my notes | Motaw3</title>', '<title>ملخص The Practice of Network Security Monitoring (بالمصري) | Motaw3</title>')
h = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="ملخص بالمصري مخلوط بالإنجليزي لكتاب Richard Bejtlich: The Practice of Network Security Monitoring، فصل فصل: الـ collection وأنواع الداتا وأماكن الـ sensors والتخزين.">', h, 1)
h = h.replace('<link rel="stylesheet" href="book-notes.css?v=3">', '<link rel="stylesheet" href="book-notes.css?v=3">\n    <link rel="stylesheet" href="bs-visuals.css?v=1">\n    <link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">')
h = h.replace('<span class="bs-kicker">Book notes</span>', '<div class="bs-lang"><a href="nsm-practice.html">English</a><span class="is-on">عربي</span></div><br><span class="bs-kicker">ملخص كتاب</span>')
intro_en = re.search(r'<p class="bs-intro">(.*?)</p>', h, re.S).group(1)
intro_ar = 'كتاب تقني عن فكرة واحدة: اجمع أدلة الـ network عن قصد، عشان لما المنع يفشل تقدر برضه تجاوب إيه ال حصل، ووصل لحد فين، وهل خلص ولا لأ. Bejtlich بيبني platform شغّالة للـ NSM بأدوات مجانية، وبعدين بيوري إزاي تستخدمها تلاقي المتسللين. الصفحة دي ملخصي فصل فصل، والتفاصيل التقنية فيها لأن التفاصيل هي نقطة الكتاب.'
h = h.replace(intro_en, ltr(intro_ar))
h = h.replace('<span class="bs-chip">13 chapters</span>', '<span class="bs-chip">13 chapter</span>').replace('free tools: Security Onion, Bro, Snort, Suricata', 'أدوات مجانية: Security Onion, Bro, Snort, Suricata').replace('all 13 chapters, conclusion and appendix', 'الـ 13 chapter والخاتمة والملحق').replace('the book &nearr;', 'الكتاب &nearr;')
h = h.replace('>Contents</button>', '>المحتويات</button>').replace('<div class="bs-toc-title">Contents</div>', '<div class="bs-toc-title">المحتويات</div>')
toc = {'How the book is built': 'الكتاب متبني إزاي', 'NSM rationale': 'ليه الـ NSM', 'Collecting network traffic': 'جمع traffic الـ network', 'Stand-alone deployment': 'Stand-alone deployment',
       'Distributed deployment': 'Distributed deployment', 'SO platform housekeeping': 'صيانة منصة SO', 'Command line packet tools': 'أدوات packets بالـ command line', 'Graphical packet tools': 'أدوات packets الرسومية',
       'NSM consoles': 'الـ NSM consoles', 'NSM operations': 'عمليات الـ NSM', 'Server-side compromise': 'اختراق Server-side', 'Client-side compromise': 'اختراق Client-side', 'Extending SO': 'توسيع SO',
       'Proxies and checksums': 'Proxies وchecksums', 'Conclusion and appendix': 'الخاتمة والملحق', 'Sources': 'المصادر'}
for k, v in toc.items():
    h = re.sub(r'(</span>)' + re.escape(k) + r'(</a>)', lambda m: m.group(1) + v + m.group(2), h)
tl = tail
tl = tl.replace('<script src="nsm-book-notes.js?v=1"></script>', '<script src="bs-visuals.js?v=1"></script>\n    <script src="nsm-book-notes-ar.js?v=1"></script>')
for en, ar in [("btn.textContent = 'Play'", "btn.textContent = 'تشغيل'"), ("'Play animation'", "'تشغيل الحركة'"), ("btn.textContent = 'Pause'", "btn.textContent = 'إيقاف'"), ("'Pause animation'", "'إيقاف الحركة'"),
               ("Static frame shown because your device asks for reduced motion. The numbered steps below explain every stage.", "صورة ثابتة لأن جهازك طالب تقليل الحركة. الخطوات المرقمة تحت بتشرح كل مرحلة."),
               ("'\\u21A9 Back to where I was reading'", "'\\u21A9 ارجع لمكان قراءتي'")]:
    tl = tl.replace(en, ar)
out = h + art + tl
open('/tmp/repo/nsm-practice-ar.html', 'w', encoding='utf-8').write(out)
print('written', len(out))
