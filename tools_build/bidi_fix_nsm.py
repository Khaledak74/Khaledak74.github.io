import re
f='/tmp/repo/nsm-practice-ar.html'
s=open(f,encoding='utf-8').read()
AR='\u0600-\u06FF'
n0=s.count('و<span class="ltr">')
LK=r'(?=(?:<(?:strong|em)[^>]*>)*<span class="ltr">|<code|(?:<(?:strong|em)[^>]*>)+<code)'
s=re.sub(r'(?<![%s])و'%AR+LK,'و ',s)
# 1 standalone waw glued to an English run
s=re.sub(r'(?<![%s])و<span class="ltr">'%AR,'و <span class="ltr">',s)
# 2 English comma lists -> "و"
pat=r'(<span class="ltr">[^<]*</span>)\s*[،,]\s*(?=<span class="ltr">)'
c=len(re.findall(pat,s))
s=re.sub(pat,r'\1 و ',s)
# 3 doubled waw from "A، B و C"
s=re.sub(r'(</span>) و و ',r'\1 و ',s)
s=re.sub(r'(</span>) و (و )',r'\1 \2',s)
open(f,'w',encoding='utf-8').write(s)
print('waw fixed',n0,'comma lists joined',c)

# 4 wrap remaining English runs in text nodes (quiz, toc, captions...) in isolated ltr spans
s=open(f,encoding='utf-8').read()
i=s.index('<body'); head,body=s[:i],s[i:]
RUN=re.compile(r"[/\-]?[A-Za-z][A-Za-z0-9_]*(?:(?: [\-/]?|[\-/.+=:'’])[A-Za-z0-9_]+)*/?")
toks=re.split(r'(<!--.*?-->|<script\b.*?</script>|<style\b.*?</style>|<svg\b.*?</svg>|<[^>]+>)',body,flags=re.S)
out=[];inltr=0;incode=0;cnt=0;skip_tag=('<span class="ltr">',)
for t in toks:
    if t.startswith('<'):
        if t.startswith('<code'): incode+=1; out.append(t); continue
        if t=='</code>': incode-=1; out.append(t); continue
        if t.startswith('<span class="ltr"'): inltr+=1
        elif inltr and t.startswith('<span'): inltr+=1
        elif inltr and t=='</span>': inltr-=1
        out.append(t);continue
    if inltr or incode or not t.strip():
        out.append(t);continue
    parts=re.split(r'(&[#\w]+;)',t)
    for k,p in enumerate(parts):
        if k%2==0:
            def r(m):
                global cnt
                cnt+=1
                return '<span class="ltr">'+m.group(0)+'</span>'
            parts[k]=RUN.sub(r,p)
    out.append(''.join(parts))
body=''.join(out)
body=re.sub(r'(?<![%s])و<span class="ltr">'%AR,'و <span class="ltr">',body)
body=re.sub(r'(?<![%s])و'%AR+LK,'و ',body)
pat=r'(<span class="ltr">[^<]*</span>)\s*[،,]\s*(?=<span class="ltr">)'
c2=len(re.findall(pat,body)); body=re.sub(pat,r'\1 و ',body)
open(f,'w',encoding='utf-8').write(head+body)
print('wrapped',cnt,'lists joined',c2)

# 5 visible separator for English-و-English joins
s=open(f,encoding='utf-8').read()
n=len(re.findall(r'</span> و <span class="ltr">',s))
s=s.replace('</span> و <span class="ltr">','</span><span class="sep">و</span><span class="ltr">')
open(f,'w',encoding='utf-8').write(s)
print('separators',n)
