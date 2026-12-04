import re, sys
sys.path.insert(0, '/tmp/repo/tools_build')
import figs

def txt(h): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', h)).replace('&amp;', '&').strip()

def insert_figs(art, lang):
    for anchor, kind, fn in figs.PLACEMENTS:
        pat = re.compile(r'<(p|h3)\b[^>]*>.*?</\1>', re.S)
        hit = None
        for m in pat.finditer(art):
            if txt(m.group(0)).startswith(anchor):
                hit = m; break
        assert hit, anchor
        html = '\n' + fn(lang) + '\n'
        art = art[:hit.end()] + html + art[hit.end():] if kind == 'after' else art[:hit.start()] + html.lstrip('\n') + '\n' + art[hit.start():]
    return art

if __name__ == '__main__':
    s = open('/tmp/repo/mitre-11-strategies.html').read() if len(sys.argv) < 2 else open(sys.argv[1]).read()
    a = s.index('<article class="bs-article">'); b = s.index('</article>')
    art = insert_figs(s[a:b], 'en')
    s = s[:a] + art + s[b:]
    if 'bs-visuals.css' not in s:
        s = s.replace('<link rel="stylesheet" href="book-notes.css?v=3">', '<link rel="stylesheet" href="book-notes.css?v=3">\n    <link rel="stylesheet" href="bs-visuals.css?v=1">')
        s = s.replace('<script src="book-notes.js?v=3"></script>', '<script src="bs-visuals.js?v=1"></script>\n    <script src="book-notes.js?v=3"></script>')
    open('/tmp/repo/mitre-11-strategies.html', 'w').write(s)
    print('ok', s.count('bs-new'))
