import re
def blocks(art):
    """return list of (start,end,kind,inner) in document order"""
    out=[]
    srcs=art.index('<section class="bs-sec" id="sources">')
    pats=[('p',r'<p(?=[\s>])(?![^>]*bs-src)[^>]*>(.*?)</p>'),('fc',r'<figcaption>(.*?)</figcaption>'),('h2',r'<h2[^>]*>(.*?)</h2>'),('h3',r'<h3[^>]*>(.*?)</h3>'),
          ('li',r'<li>(.*?)</li>'),('th',r'<th>(.*?)</th>'),('td',r'<td>(.*?)</td>'),
          ('sn',r'<span class="bs-sec-num">(.*?)</span>'),('pl',r'<span class="bs-point-label">(.*?)</span>'),
          ('rw',r'<span class="bs-road-when">(.*?)</span>'),
          ('note',r'<span class="bs-note-label">The line I keep</span>(.*?)</div>')]
    for k,p in pats:
        for m in re.finditer(p,art,re.S):
            if m.start()>=srcs: continue
            out.append((m.start(1),m.end(1),k,m.group(1)))
    out.sort()
    return out
if __name__=='__main__':
    art=open('/tmp/mitre-orig.html').read()
    a=art.index('<article class="bs-article">'); art=art[a:]
    bl=blocks(art)
    print(len(bl))
    import json
    json.dump([b[3] for b in bl],open('/tmp/blocks_en.json','w'),ensure_ascii=False,indent=0)
    for i,b in enumerate(bl): print(i,b[2],re.sub(r'\s+',' ',b[3])[:50])
