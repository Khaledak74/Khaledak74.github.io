import re, sys
sys.path.insert(0, '/tmp/repo/tools_build')
import figs
from extract import blocks
from build_en import txt

EN = open('/tmp/mitre-orig.html').read()
a = EN.index('<article class="bs-article">'); b = EN.index('</article>')
head, art, tail = EN[:a], EN[a:b], EN[b:]

# --- translations
tr = {}
cur = None
for line in open('/tmp/repo/tools_build/ar_blocks.txt', encoding='utf-8').read().split('\n'):
    m = re.match(r'^##(\d+)$', line)
    if m: cur = int(m.group(1)); tr[cur] = []
    elif cur is not None: tr[cur].append(line)
tr = {k: ' '.join(v).strip() for k, v in tr.items()}

# --- markers for figures (in the EN original, before translating)
for i, (anchor, kind, fn) in enumerate(figs.PLACEMENTS):
    hit = None
    for m in re.finditer(r'<(p|h3)\b[^>]*>.*?</\1>', art, re.S):
        if txt(m.group(0)).startswith(anchor): hit = m; break
    assert hit, anchor
    mk = f'<!--FIG{i}-->'
    art = art[:hit.end()] + '\n' + mk + art[hit.end():] if kind == 'after' else art[:hit.start()] + mk + '\n' + art[hit.start():]

bl = blocks(art)
assert len(bl) == 213 and len(tr) == 213, (len(bl), len(tr))

cites = {}
for m in re.finditer(r'<sup class="bs-cite"><a href="#src-(\d+)" title="([^"]*)">\[\d+\]</a></sup>', art):
    cites[m.group(1)] = m.group(0)

LAT = re.compile(r"[A-Za-z0-9][A-Za-z0-9&;#.\-/+_'’%]*(?:\s+[A-Za-z0-9][A-Za-z0-9&;#.\-/+_'’%]*)*")
def ltr(text):
    parts = re.split(r'(<[^>]+>)', text)
    out = []
    for p in parts:
        if p.startswith('<'): out.append(p); continue
        def f(m):
            s = m.group(0)
            core = s.rstrip('.-/+_\'’')
            tail = s[len(core):]
            if not re.search('[A-Za-z]', core) and len(core) < 3: return s   # bare numbers stay inline
            return f'<span class="ltr">{core}</span>{tail}'
        out.append(LAT.sub(f, p))
    return ''.join(out)

def conv(i, en_inner, ar):
    ar = ar.replace('&', '&amp;').replace('&amp;amp;', '&amp;') if False else ar
    n_en = len(re.findall(r'bs-cite', en_inner))
    toks = re.findall(r'\{(\d+)\}', ar)
    assert n_en == len(toks), (i, n_en, toks)
    ar = re.sub(r'\{(\d+)\}', lambda m: '\x00' + m.group(1) + '\x00', ar)
    ar = ltr(ar)
    ar = re.sub('\x00(\\d+)\x00', lambda m: cites[m.group(1)], ar)
    return ar

for i in range(len(bl) - 1, -1, -1):
    s0, e0, k, inner = bl[i]
    new = conv(i, inner, tr[i])
    if k == 'note': new = new
    art = art[:s0] + new + art[e0:]

art = art.replace('>The line I keep<', '>الجملة ال هفتكرها<')
art = art.replace('<p class="bs-src">Sources: ', '<p class="bs-src">المصادر: ')
art = art.replace('The summary follows the book\'s own order and arguments. Everything else here is either a primary framework the book leans on or a talk by its authors that covers the same ground.',
                  'الملخص ماشي على ترتيب الكتاب وحججه. وأي حاجة تانية هنا يا إما framework أساسي الكتاب بيعتمد عليه، يا إما محاضرة لمؤلفيه بتغطي نفس الأرضية.')
art = art.replace('Written as a study summary, not as a replacement for the book. If a sentence here matters to a decision, read the chapter it came from.',
                  'مكتوب كملخص مذاكرة، مش بديل عن الكتاب. لو جملة هنا فارقة في قرار، ارجع للـ chapter ال جت منه.')
art = art.replace('<span class="bs-sec-num">Sources</span>', '<span class="bs-sec-num">المصادر</span>').replace('<h2>Where this comes from</h2>', '<h2>المعلومات دي جاية منين</h2>')
for en, ar in [('>video<', '>فيديو<'), ('>podcast<', '>بودكاست<'), ('>book<', '>كتاب<'), ('>framework<', '>framework<'), ('>standard<', '>standard<'), ('>blog<', '>blog<')]:
    art = art.replace('class="bs-kind"' + en, 'class="bs-kind"' + ar)
art = art.replace('cited in:', 'اتذكر في:').replace('(free PDF, second edition, 2022)', '(PDF مجاني، الطبعة التانية، 2022)')

for i, (anchor, kind, fn) in enumerate(figs.PLACEMENTS):
    art = art.replace(f'<!--FIG{i}-->', fn('ar'))

# --- head / hero / toc
h = head
h = h.replace('<html lang="en">', '<html lang="ar" dir="rtl">')
h = h.replace('<title>11 Strategies of a World-Class SOC — my notes | Motaw3</title>', '<title>ملخص 11 Strategies لأي SOC عالمي المستوى (بالمصري) | Motaw3</title>')
h = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="ملخص بالمصري مخلوط بالإنجليزي لكتاب MITRE: 11 Strategies of a World-Class Cybersecurity Operations Center، بشرح مبسط ورسومات متحركة.">', h, 1)
h = h.replace('<link rel="stylesheet" href="book-notes.css?v=3">', '<link rel="stylesheet" href="book-notes.css?v=3">\n    <link rel="stylesheet" href="bs-visuals.css?v=1">\n    <link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">')
h = h.replace('<span class="bs-kicker">Book notes</span>', '<div class="bs-lang"><a href="mitre-11-strategies.html">إنجليزي</a><span class="is-on">مصري</span></div><br><span class="bs-kicker">ملخص كتاب</span>')
intro_en = re.search(r'<p class="bs-intro">(.*?)</p>', h, re.S).group(1)
intro_ar = 'ده الكتاب ال برجعله كل ما سؤال عن الـ SOC مالوش إجابة واضحة: مين بيملك الـ alert، ومين مسموح له يعمل block لـ host، وكام analyst محتاج الـ shift فعلاً، وإيه ال تقيسه من غير ما تكدب على نفسك. قريته جنب خطة المذاكرة، والصفحة دي هي ملخصي الشغال: كل strategy في الكتاب بالترتيب، والأفكار ال احتفظت بيها فعلاً، والـ diagrams معادة الرسم عشان ألاقيها تاني، ومعاها رسومات متحركة جديدة بتبسّط الفكرة.'
h = h.replace(intro_en, ltr(intro_ar))
h = h.replace('<span class="bs-chip">12 chapters</span>', '<span class="bs-chip">12 chapter</span>').replace('<span class="bs-chip">11 strategies</span>', '<span class="bs-chip">11 strategy</span>').replace('<span class="bs-chip">people, process, technology</span>', '<span class="bs-chip">people · process · technology</span>').replace('the book &nearr;', 'الكتاب &nearr;')
h = h.replace('>Contents</button>', '>المحتويات</button>').replace('<div class="bs-toc-title">Contents</div>', '<div class="bs-toc-title">المحتويات</div>')
toc = {'How the book is built': 'الكتاب متبني إزاي', 'Fundamentals': 'Fundamentals', 'Know what you protect': 'اعرف إنت بتحمي إيه', 'Give the SOC authority': 'اديّ الـ SOC صلاحية',
       'Build the structure': 'ابني الـ structure', 'Hire and grow staff': 'وظّف وطوّر الـ staff', 'Prioritize incident response': 'الـ incident response أولوية', 'Threat intelligence': 'Threat intelligence',
       'Select the right data': 'اختار الداتا الصح', 'Tools and workflow': 'الـ tools والـ workflow', 'Communicate and share': 'اتواصل وشارك', 'Measure performance': 'قيس الأداء', 'Expand the SOC': 'وسّع الـ SOC',
       'Building one: 18 months': 'بناء SOC: 18 شهر', 'The whole book on one page': 'الكتاب كله في صفحة', 'Sources': 'المصادر'}
for k, v in toc.items():
    h = re.sub(r'(</span>)' + re.escape(k) + r'(</a>)', lambda m: m.group(1) + v + m.group(2), h)
tl = tail
tl = tl.replace('<script src="book-notes.js?v=3"></script>', '<script src="bs-visuals.js?v=1"></script>\n    <script src="book-notes-ar.js?v=1"></script>')
out = h + art + tl
from svg_ar import AR
import re as _re
def _t(m):
    inner=m.group(2)
    v=AR.get(inner,inner)
    if v!=inner and any('\u0600'<=c<='\u06ff' for c in v): v='\u202b'+v+'\u202c'
    return m.group(1)+v+'</text>'
out=_re.sub(r'(<text\b[^>]*>)([^<]*)</text>',_t,out)
open('/tmp/repo/mitre-11-strategies-ar.html', 'w', encoding='utf-8').write(out)
print('written', len(out))
