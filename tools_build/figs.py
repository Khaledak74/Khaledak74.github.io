# Figure builders for the MITRE 11 Strategies page. SVG labels stay in English
# (technical terms); captions switch language.
import itertools
_uid = itertools.count(1)

CY, BL, GD, RD, GR, PU = '#39d0d8', '#58a6ff', '#f0c419', '#f85149', '#3fb950', '#a78bfa'
EDGE, PANEL = '#2b3542', '#141b25'


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def tx(x, y, s, cls='lbl', anchor='start', fill=None, extra=''):
    f = f' fill="{fill}"' if fill else ''
    return f'<text x="{x}" y="{y}" class="{cls}" text-anchor="{anchor}"{f}{extra}>{esc(s)}</text>'


def box(x, y, w, h, fill=PANEL, stroke=EDGE, rx=8, extra=''):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}"{extra}/>'


def arrow(x1, y1, x2, y2, col='#6b7a8c', mid='ar'):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" stroke-width="1.6" marker-end="url(#{mid})"/>'


def defs(mid):
    return (f'<defs><marker id="{mid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" '
            f'orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#6b7a8c"/></marker></defs>')


def reveal(i, n, dur):
    """Group opacity animation: hidden until step i of n, then stays, resets at end."""
    a = (i + 0.2) / (n + 1)
    b = a + 0.04
    kt = f'0;{a:.3f};{b:.3f};0.93;1'
    return (f'<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="{kt}" dur="{dur}s" '
            f'repeatCount="indefinite"/>')


def rg(i, n, dur, inner):
    return f'<g opacity="0">{reveal(i, n, dur)}{inner}</g>'


def svg(w, h, label, body, dur=10, mid=None):
    mid = mid or f'm{next(_uid)}'
    return (f'<svg class="bs-anim" data-dur="{dur}" viewBox="0 0 {w} {h}" role="img" aria-label="{esc(label)}">'
            f'{defs(mid)}{body.replace("url(#ar)", f"url(#{mid})")}</svg>')


def fig(svgs, cap, guide=None, lang='en'):
    g = ''
    if guide:
        lab = 'How to read it: ' if lang == 'en' else 'ازاي تقرا الرسمة: '
        g = f'<p class="bs-guide"><strong>{lab}</strong>{guide}</p>'
    return (f'<figure class="bs-fig bs-new">{svgs}<figcaption>{cap}</figcaption>{g}</figure>')


# ---------------------------------------------------------------- F1
def f_attackline(lang):
    stages = ['Recon', 'Build tools', 'Deliver', 'Foothold', 'Escalate', 'Move', 'Collect', 'Exfil']
    n = len(stages)
    x0, step, y = 60, 85, 120
    b = ''
    b += f'<line x1="{x0}" y1="{y}" x2="{x0 + step * (n - 1)}" y2="{y}" stroke="{EDGE}" stroke-width="3"/>'
    for i, s in enumerate(stages):
        x = x0 + i * step
        col = BL if i < 3 else (GD if i == 3 else RD)
        b += rg(i, n, 12, f'<circle cx="{x}" cy="{y}" r="13" fill="{PANEL}" stroke="{col}" stroke-width="2.5"/>'
                + tx(x, y + 4, str(i + 1), 'lbl-sm', 'middle', col)
                + tx(x, y + 38, s, 'lbl', 'middle'))
    # brackets
    def brk(xa, xb, yy, col, en):
        return (f'<path d="M{xa},{yy + 8} L{xa},{yy} L{xb},{yy} L{xb},{yy + 8}" fill="none" stroke="{col}" stroke-width="1.5"/>'
                + tx((xa + xb) / 2, yy - 8, en, 'lbl-strong', 'middle', col))
    b += brk(x0 - 12, x0 + 2 * step + 12, 62, BL, 'LEFT OF HACK')
    b += brk(x0 + 3 * step - 12, x0 + 3 * step + 12, 62, GD, 'THE HACK')
    b += brk(x0 + 4 * step - 12, x0 + 7 * step + 12, 62, RD, 'RIGHT OF HACK')
    b += tx(x0 + step, 188, 'before they touch you', 'lbl-sm', 'middle')
    b += tx(x0 + 3 * step, 188, 'the break-in', 'lbl-sm', 'middle')
    b += tx(x0 + 5.5 * step, 188, 'after the foothold', 'lbl-sm', 'middle')
    # watch zone
    b += f'<rect x="{x0 + 3 * step - 34}" y="206" width="68" height="4" rx="2" fill="{GD}"/>'
    b += tx(x0 + 3 * step, 228, 'many tools only watch this frame', 'lbl-sm', 'middle', GD)
    b += f'<rect x="{x0 - 20}" y="248" width="{step * 7 + 40}" height="4" rx="2" fill="{CY}"/>'
    b += tx(x0 + 3.5 * step, 272, 'ATT&CK and the kill chain describe the whole line, so coverage is judged end to end', 'lbl-sm', 'middle', CY)
    b += (f'<circle r="6" fill="{RD}"><animateMotion dur="12s" repeatCount="indefinite" '
          f'path="M{x0},{y} L{x0 + step * (n - 1)},{y}" keyPoints="0;1;1" keyTimes="0;0.9;1" calcMode="linear"/></circle>')
    cap = {'en': 'One attack as a timeline. A SOC that only instruments the middle is watching a single frame of a longer film; the stages before and after the foothold are where early warning and scope come from.',
           'ar': 'هجوم واحد مرسوم زي timeline. لو الـ SOC بيراقب بس لحظة الاختراق نفسها، يبقى شايف frame واحدة من فيلم طويل. المراحل قبل وبعد الـ foothold هي ال بتدي early warning وبتحدد الـ scope.'}[lang]
    gd = {'en': 'Follow the red dot left to right. Blue stages happen before the adversary touches you, the yellow one is the break-in, red stages come after.',
          'ar': 'تابع النقطة الحمرا من الشمال لليمين. المراحل الزرقا بتحصل قبل ما المهاجم يلمسك، الصفرا هي الاختراق نفسه، والحمرا بعد ما يدخل.'}[lang]
    return fig(svg(720, 290, 'Attack timeline split into left of hack, the hack, and right of hack', b, 12), cap, gd, lang)


# ---------------------------------------------------------------- F2
def f_context(lang):
    rows = [('1', 'Alert alone', 'a blip on a radar screen', 30, BL),
            ('2', '+ Business context', 'is this normal for the business?', 60, CY),
            ('3', '+ Technical context', 'what actually ran on the host (EDR)', 90, GD),
            ('4', '+ Ground truth', 'memory images and disk artifacts', 120, GR)]
    b = ''
    base = 256
    for i, (n_, t, s, h, col) in enumerate(rows):
        x = 20 + i * 175
        inner = box(x, base - h - 70, 164, h + 70, 'rgba(255,255,255,0.03)', col)
        inner += tx(x + 10, base - h - 48, t, 'lbl', 'start', col)
        for j, ln in enumerate(wrap(s, 24)):
            inner += tx(x + 10, base - h - 28 + j * 13, ln, 'lbl-sm')
        inner += f'<rect x="{x + 10}" y="{base - 22}" width="144" height="8" rx="4" fill="{EDGE}"/>'
        inner += f'<rect x="{x + 10}" y="{base - 22}" width="{144 * (i + 1) / 4:.0f}" height="8" rx="4" fill="{col}"/>'
        b += rg(i, 4, 10, inner)
    b += tx(20, 24, 'confidence that "this is an incident" grows with every layer of context', 'lbl-sm', 'start')
    b += tx(20, 284, 'bar = how sure the analyst can be', 'lbl-sm', 'start')
    cap = {'en': 'Context is a ladder. An alert on its own is the radar blip; each layer you add (business, technical, ground truth) removes a guess. Good EDR gives you the second and third steps in one place.',
           'ar': 'الـ context زي سلم. الـ alert لوحده هو نقطة الرادار، وكل طبقة تضيفها (business، technical، ground truth) بتشيل تخمين. الـ EDR الكويس بيدّيك الخطوة التانية والتالتة في مكان واحد.'}[lang]
    gd = {'en': 'Read left to right: each box adds one kind of evidence and the bar under it fills as confidence rises.',
          'ar': 'اقرا من الشمال لليمين: كل مربع بيضيف نوع دليل جديد، والبار تحته بيتملي كل ما التأكد يزيد.'}[lang]
    return fig(svg(720, 300, 'Four steps of context from a lone alert to ground truth', b, 10), cap, gd, lang)


# ---------------------------------------------------------------- F3
def f_notsoc(lang):
    rows = [('Network operations centre', 'keeps the network running', 'looks for attacks on it'),
            ('CISO office', 'sets policy, owns risk', 'operates in real time'),
            ('Compliance monitoring', 'measures posture', 'handles incidents'),
            ('ISSO office', 'secures specific systems', 'watches the whole constituency'),
            ('Physical security', 'guards buildings', 'protects networks and data'),
            ('Law enforcement', 'investigates crimes', 'defends now, hands over evidence')]
    b = tx(40, 28, 'NEIGHBOUR', 'lbl-sm') + tx(250, 28, 'ITS JOB', 'lbl-sm') + tx(470, 28, 'THE SOC INSTEAD', 'lbl-sm', 'start', CY)
    for i, (a, bb, c) in enumerate(rows):
        y = 44 + i * 40
        inner = box(30, y, 660, 32, 'rgba(255,255,255,0.025)') + tx(42, y + 21, a if len(a) < 22 else 'Network ops centre', 'lbl') + tx(250, y + 21, bb, 'lbl-sm') \
            + arrow(420, y + 16, 458, y + 16) + tx(466, y + 21, c, 'lbl', 'start', CY)
        b += rg(i, 6, 11, inner)
    cap = {'en': 'A SOC works with all of its neighbours and has to speak each one\'s language, but it is none of them. The overlap is where most turf arguments start, which is why Strategy 2 writes the boundaries down.',
           'ar': 'الـ SOC بيشتغل مع كل الجيران دول ولازم يفهم لغة كل واحد فيهم، بس هو مش أي واحد منهم. التداخل ده هو سبب أغلب خناقات "ده شغل مين"، وعشان كده Strategy 2 بتكتب الحدود على ورق.'}[lang]
    gd = {'en': 'Left: the neighbouring team. Middle: what it does. Right (cyan): what the SOC does differently.',
          'ar': 'الشمال: الفريق الجار. النص: بيعمل إيه. اليمين (سماوي): الـ SOC بيعمل إيه بالمختلف.'}[lang]
    return fig(svg(720, 296, 'What a SOC is not: six neighbouring functions compared with the SOC', b, 11), cap, gd, lang)


# ---------------------------------------------------------------- F4
def f_charter(lang):
    b = tx(30, 28, 'The same alert at 03:00. Times are illustrative.', 'lbl-sm')
    # lane 1
    b += tx(30, 70, 'WITH A SIGNED CHARTER', 'lbl-strong', 'start', GR)
    b += f'<rect x="30" y="82" width="660" height="22" rx="4" fill="{EDGE}"/>'
    b += (f'<rect x="30" y="82" width="0" height="22" rx="4" fill="{GR}"><animate attributeName="width" values="0;0;54;54;0" '
          f'keyTimes="0;0.05;0.2;0.93;1" dur="10s" repeatCount="indefinite"/></rect>')
    b += tx(96, 98, 'isolate the host', 'lbl-sm', 'start', '#e6edf3')
    b += tx(690, 126, 'contained in about 10 minutes', 'lbl', 'end', GR)
    # lane 2
    b += tx(30, 176, 'WITHOUT ONE', 'lbl-strong', 'start', RD)
    b += f'<rect x="30" y="188" width="660" height="22" rx="4" fill="{EDGE}"/>'
    segs = [('open a ticket', 30, 100, BL), ('find the system owner', 130, 170, PU), ('wait for approval', 300, 250, GD), ('act', 550, 60, RD)]
    for i, (t, x, w, c) in enumerate(segs):
        s0 = 0.06 + i * 0.17
        s1 = s0 + 0.16
        b += (f'<rect x="{x}" y="188" width="0" height="22" fill="{c}" opacity="0.85"><animate attributeName="width" values="0;0;{w};{w};0" '
              f'keyTimes="0;{s0:.2f};{s1:.2f};0.93;1" dur="10s" repeatCount="indefinite"/></rect>')
        b += tx(x + 6, 203, t, 'lbl-sm', 'start', '#0c1118')
    b += tx(690, 232, 'contained after the morning, if at all', 'lbl', 'end', RD)
    b += tx(30, 270, 'The authority to act was written down in advance, so nobody has to ask at 3 a.m.', 'lbl-sm', 'start', CY)
    cap = {'en': 'The charter is a speed tool. Everything the SOC does to a system it does not own (isolate, block, read a mailbox) is someone else\'s decision unless it was written down and signed in advance.',
           'ar': 'الـ charter أداة سرعة. أي حاجة الـ SOC بتعملها في system مش بتاعته (عزل، block، قراية mailbox) هي قرار حد تاني، إلا لو الصلاحية اتكتبت واتوقّعت قبلها.'}[lang]
    gd = {'en': 'Two lanes, same alert. The green bar finishes fast; the red lane is a chain of waiting steps. The numbers are illustrative, only the shape is the point.',
          'ar': 'حارتين لنفس الـ alert. البار الأخضر بيخلص بسرعة، والحارة الحمرا سلسلة انتظار. الأرقام توضيحية، المهم الشكل.'}[lang]
    return fig(svg(720, 290, 'Charter versus no charter: the same alert handled fast or slowly', b, 10), cap, gd, lang)


# ---------------------------------------------------------------- F5 retention loop
def f_retention(lang):
    nodes = ['Hire for passion', 'Train and rotate', 'Automate the drudgery', 'Visible career path', 'People stay', 'Knowledge is captured']
    import math
    cx, cy, R = 360, 150, 105
    pts = []
    b = ''
    for i, s in enumerate(nodes):
        a = -math.pi / 2 + i * 2 * math.pi / 6
        pts.append((cx + 215 * math.cos(a), cy + R * math.sin(a) * 1.0 + 0))
    # ellipse path through points: use ellipse
    b += f'<ellipse cx="{cx}" cy="{cy}" rx="215" ry="{R}" fill="none" stroke="{EDGE}" stroke-width="2" stroke-dasharray="4 6"/>'
    for i, (s, (x, y)) in enumerate(zip(nodes, pts)):
        col = [BL, CY, GD, PU, GR, CY][i]
        b += box(x - 72, y - 17, 144, 34, PANEL, col)
        b += tx(x, y + 4, s, 'lbl-sm', 'middle', '#e6edf3')
    b += tx(cx, cy - 4, 'retention is', 'lbl', 'middle')
    b += tx(cx, cy + 14, 'a security control', 'lbl-strong', 'middle', CY)
    b += (f'<circle r="6" fill="{GD}"><animateMotion dur="9s" repeatCount="indefinite" '
          f'path="M{cx},{cy - R} A215,{R} 0 1 1 {cx - 0.01},{cy - R}"/></circle>')
    cap = {'en': 'Hiring alone cannot fill a SOC because the market does not have enough people. The loop that works is internal growth: people stay when the pay is fair, the path is visible, automation removes repetition, and what they know is written down before they leave.',
           'ar': 'التوظيف لوحده مش هيملا الـ SOC لأن السوق مفيهوش ناس كفاية. ال بيشتغل هو النمو من جوه: الناس بتفضل لما المرتب عادل، والطريق واضح، والـ automation بيشيل التكرار، وكل ال يعرفوه بيتكتب قبل ما يمشوا.'}[lang]
    gd = {'en': 'The yellow dot circles through the six steps; each one feeds the next and the last feeds hiring again.',
          'ar': 'النقطة الصفرا بتلف على الست خطوات، كل خطوة بتغذي ال بعدها، وآخر خطوة بترجع تغذي التوظيف.'}[lang]
    return fig(svg(720, 300, 'Retention loop: hire, train, automate, career path, retain, capture knowledge', b, 9), cap, gd, lang)


# ---------------------------------------------------------------- F6 analyst drivers
def f_drivers(lang):
    rows = [('Alert monitoring', 'alert volume, minus what automation handles first', BL),
            ('Investigation and response', 'alerts that become cases, and speed per case', CY),
            ('Threat intel and hunting', 'open-ended: risk appetite and budget', PU),
            ('Sensor engineering', 'sensor types, covered nodes, central management', GD)]
    b = tx(40, 26, 'FUNCTION', 'lbl-sm') + tx(300, 26, 'WHAT DRIVES HOW MANY PEOPLE IT NEEDS', 'lbl-sm')
    for i, (a, d, c) in enumerate(rows):
        y = 44 + i * 62
        inner = box(30, y, 220, 48, PANEL, c) + tx(42, y + 29, a, 'lbl', 'start', c) + arrow(252, y + 24, 292, y + 24) \
            + box(300, y, 390, 48, 'rgba(255,255,255,0.025)') + tx(312, y + 29, d, 'lbl-sm')
        b += rg(i, 4, 9, inner)
    cap = {'en': 'The book refuses a magic analyst ratio and names the driver for each function instead. Those drivers tell you where the next hire goes; a ratio copied from a conference talk does not.',
           'ar': 'الكتاب بيرفض أي نسبة سحرية للـ analysts، وبدل كده بيسمّي الـ driver لكل function. الـ drivers دي بتقولك الـ hire الجاي يروح فين، النسبة المنقولة من محاضرة مبتقولش حاجة.'}[lang]
    gd = {'en': 'Each row: a SOC function on the left, and the one thing that decides its headcount on the right.',
          'ar': 'كل صف: function في الـ SOC على الشمال، وعلى اليمين الحاجة الوحيدة ال بتحدد محتاج كام واحد.'}[lang]
    return fig(svg(720, 296, 'Staffing drivers for four SOC functions', b, 9), cap, gd, lang)


# ---------------------------------------------------------------- F7 act or wait
def f_actwait(lang):
    b = ''
    b += f'<polygon points="360,230 335,262 385,262" fill="{EDGE}"/>'
    b += (f'<g><animateTransform attributeName="transform" type="rotate" values="-7 360 230;7 360 230;-7 360 230" '
          f'dur="6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" keyTimes="0;0.5;1"/>'
          f'<rect x="150" y="224" width="420" height="8" rx="4" fill="#6b7a8c"/>'
          f'<circle cx="165" cy="214" r="9" fill="{RD}"/><circle cx="555" cy="214" r="9" fill="{BL}"/></g>')
    b += box(30, 20, 290, 150, PANEL, RD)
    b += tx(44, 44, 'ACT EARLY', 'lbl-strong', 'start', RD)
    for i, s in enumerate(['+ limits the damage', '+ stops spread sooner', '- may tip off the adversary', '- you may never learn the scope']):
        b += tx(44, 72 + i * 24, s, 'lbl')
    b += box(400, 20, 290, 150, PANEL, BL)
    b += tx(414, 44, 'KEEP WATCHING', 'lbl-strong', 'start', BL)
    for i, s in enumerate(['+ full scope and intent', '+ find patient zero', '- damage continues meanwhile', '- needs people and time']):
        b += tx(414, 72 + i * 24, s, 'lbl')
    b += tx(360, 290, 'Decide with: threat knowledge, mission risk, intent, patient zero, resources on both sides', 'lbl-sm', 'middle', CY)
    cap = {'en': 'The hardest judgement in the book. There is no rule that wins every time: you weigh how well you know the threat against the risk to the mission, and experience closes the gap that incomplete data leaves.',
           'ar': 'أصعب قرار في الكتاب. مفيش قاعدة بتكسب كل مرة: بتوزن معرفتك بالتهديد قصاد الخطر على الـ mission، والخبرة هي ال بتسد الفجوة ال الداتا الناقصة بتسيبها.'}[lang]
    gd = {'en': 'The seesaw never settles on its own. Red side: acting now. Blue side: waiting to learn more. The line below lists what tips the balance.',
          'ar': 'الميزان مبيثبتش لوحده. الجنب الأحمر: تتصرف دلوقتي. الأزرق: تستنى وتتعلم أكتر. السطر تحت بيقول إيه ال بيرجّح الكفة.'}[lang]
    return fig(svg(720, 304, 'Seesaw between acting early and watching longer', b, 6), cap, gd, lang)


# ---------------------------------------------------------------- F8 intel levels
def f_intel(lang):
    lv = [('STRATEGIC', 'executives: risk and investment', 'reads the quarter', BL, 230, 490),
          ('OPERATIONAL', 'campaigns and actors against your sector', 'reads the week', CY, 170, 550),
          ('TACTICAL', 'indicators, tooling, infrastructure', 'becomes detections today', GD, 110, 610)]
    b = ''
    for i, (t, d, w, c, xa, xb) in enumerate(lv):
        y = 30 + i * 74
        inner = f'<polygon points="{360 - (xb - xa) / 2 + 0},{y + 64} {360 + (xb - xa) / 2},{y + 64} {360 + (xb - xa) / 2 - 18},{y} {360 - (xb - xa) / 2 + 18},{y}" fill="rgba(255,255,255,0.03)" stroke="{c}" stroke-width="1.6"/>'
        inner += tx(360, y + 28, t, 'lbl-strong', 'middle', c) + tx(360, y + 48, d, 'lbl-sm', 'middle')
        b += rg(i, 3, 8, inner)
    b += tx(360, 262, 'The same report can serve all three levels, if it is written for the right reader.', 'lbl-sm', 'middle', CY)
    cap = {'en': 'Intelligence works at three levels and mixing them up is a common failure. Strategic informs executives, operational describes campaigns and actors, tactical is the technical detail that ends up as a detection.',
           'ar': 'الـ intelligence بيشتغل على تلات مستويات، وخلطهم غلطة شائعة. Strategic للمديرين، Operational بيوصف الـ campaigns والـ actors، وTactical هو التفصيلة التقنية ال بتبقى detection.'}[lang]
    gd = {'en': 'The pyramid widens toward the technical end: more volume and shorter shelf life as you go down.',
          'ar': 'الهرم بيعرض كل ما تنزل ناحية التقني: حجم أكتر وعمر أقصر.'}[lang]
    return fig(svg(720, 282, 'Strategic, operational and tactical intelligence levels', b, 8), cap, gd, lang)


# ---------------------------------------------------------------- F9 host vs network
def f_hostnet(lang):
    b = box(30, 20, 320, 220, PANEL, GR) + tx(46, 46, 'HOST (EDR / endpoint logs)', 'lbl-strong', 'start', GR)
    items = ['process: powershell.exe', 'parent: winword.exe', 'command line: -enc JAB...', 'file dropped: update.dll', 'connection: 203.0.113.9:443']
    for i, s in enumerate(items):
        b += rg(i, 6, 10, tx(54, 78 + i * 26, s, 'lbl'))
    b += rg(5, 6, 10, tx(46, 224, 'answers: WHAT happened', 'lbl', 'start', GR))
    b += box(370, 20, 320, 220, PANEL, BL) + tx(386, 46, 'NETWORK (flows, metadata)', 'lbl-strong', 'start', BL)
    b += rg(1, 6, 10, tx(394, 92, '10.1.4.22  ->  203.0.113.9', 'lbl') + tx(394, 116, '443/tcp, 4.2 MB out', 'lbl-sm'))
    b += rg(2, 6, 10, f'<rect x="394" y="140" width="120" height="26" rx="5" fill="{EDGE}"/>' + tx(454, 158, 'encrypted payload', 'lbl-sm', 'middle'))
    b += rg(5, 6, 10, tx(386, 224, 'answers: SOMETHING talked to something', 'lbl', 'start', BL))
    b += tx(360, 270, 'Endpoint data usually confirms an intrusion; network data shows the traffic around it.', 'lbl-sm', 'middle', CY)
    cap = {'en': 'The clearest opinion in the strategy: endpoint data is generally more informative than network data. IPs and values above are made-up examples for the picture, not real indicators.',
           'ar': 'أوضح رأي في الـ strategy دي: بيانات الـ endpoint غالباً أغنى من بيانات الـ network. الـ IPs والقيم فوق أمثلة متألفة للرسمة، مش indicators حقيقية.'}[lang]
    gd = {'en': 'Left lists what a host sensor sees about one malicious step. Right shows what the wire gives you for the same step, mostly an address pair and a size.',
          'ar': 'الشمال فيه ال الـ host sensor بيشوفه في نفس الخطوة الخبيثة. اليمين فيه ال بيطلع من السلك لنفس الخطوة، غالباً عنوانين وحجم بس.'}[lang]
    return fig(svg(720, 286, 'What a host sensor sees compared with what a network sensor sees', b, 10), cap, gd, lang)


# ---------------------------------------------------------------- F10 collection strategies
def f_collect(lang):
    b = f'<line x1="60" y1="210" x2="690" y2="210" stroke="{EDGE}" stroke-width="1.5"/><line x1="60" y1="30" x2="60" y2="210" stroke="{EDGE}" stroke-width="1.5"/>'
    b += tx(66, 24, 'data sources collected', 'lbl-sm') + tx(690, 230, 'time', 'lbl-sm', 'end')

    def path(d, col, dur_off):
        return (f'<path d="{d}" fill="none" stroke="{col}" stroke-width="3" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1">'
                f'<animate attributeName="stroke-dashoffset" values="1;1;0;0;1" keyTimes="0;{dur_off};{dur_off + 0.35:.2f};0.93;1" dur="9s" repeatCount="indefinite"/></path>')
    b += path('M60,205 C200,200 300,170 400,130 S600,70 690,55', BL, 0.02)
    b += path('M60,50 C150,50 200,60 260,100 S400,170 690,175', RD, 0.12)
    b += path('M60,120 C200,120 300,110 400,100 S600,95 690,92', GR, 0.22)
    b += f'<circle cx="110" cy="262" r="5" fill="{BL}"/>' + tx(122, 266, 'Tune up from zero: slow, cheap, a new SOC starts here', 'lbl-sm')
    b += f'<circle cx="110" cy="282" r="5" fill="{RD}"/>' + tx(122, 286, 'Tune down from everything: fast visibility, costly, needs discipline', 'lbl-sm')
    b += f'<circle cx="110" cy="302" r="5" fill="{GR}"/>' + tx(122, 306, 'Hybrid: filter at the edge, ship the important parts', 'lbl-sm')
    cap = {'en': 'Three ways to decide what to collect. The curves are a sketch of the trade-off, not measured data: where you start decides cost, speed and how much noise you carry.',
           'ar': 'تلات طرق تقرر بيها تجمع إيه. المنحنيات رسم تقريبي للمقايضة مش داتا مقاسة: النقطة ال بتبدأ منها بتحدد التكلفة والسرعة وكمية الـ noise.'}[lang]
    gd = {'en': 'Blue climbs as use cases demand sources. Red starts at everything and gets cut back. Green stays steady because the edge filters first.',
          'ar': 'الأزرق بيطلع كل ما use case محتاج source. الأحمر بيبدأ بكل حاجة وبعدين بيتقلّم. الأخضر ثابت لأن الـ edge بيفلتر الأول.'}[lang]
    return fig(svg(720, 316, 'Three data collection strategies over time', b, 9), cap, gd, lang)


# ---------------------------------------------------------------- F11 rings
def f_rings(lang):
    b = ''
    cx, cy = 200, 150
    for r, c, i in [(130, PU, 2), (88, CY, 1), (46, GR, 0)]:
        b += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="rgba(255,255,255,0.02)" stroke="{c}" stroke-width="1.6"/>'
    b += tx(cx, cy + 4, 'SOC', 'lbl-strong', 'middle', GR)
    b += (f'<circle cx="{cx}" cy="{cy}" r="46" fill="none" stroke="{GR}" stroke-width="2">'
          f'<animate attributeName="r" values="46;130" dur="3.5s" repeatCount="indefinite"/>'
          f'<animate attributeName="opacity" values="0.8;0" dur="3.5s" repeatCount="indefinite"/></circle>')
    b += arrow(345, 112, 330, 112) if False else ''
    rows = [('INSIDE THE SOC', 'shift handoffs carry context, plans are visible, feedback reaches whoever can fix it', GR),
            ('WITH THE CONSTITUENCY', 'say what changed and what risk means in their language, make reporting easy, co-write detections', CY),
            ('WITH THE COMMUNITY', 'share so others can defend, keep a rolodex of real contacts before the incident', PU)]
    for i, (t, d, c) in enumerate(rows):
        y = 18 + i * 92
        inner = box(350, y, 350, 80, PANEL, c) + tx(362, y + 22, t, 'lbl-strong', 'start', c)
        for j, ln in enumerate(wrap(d, 46)):
            inner += tx(362, y + 42 + j * 14, ln, 'lbl-sm')
        b += rg(i, 3, 8, inner)
    cap = {'en': 'Communication works outward in three rings. Each ring has a different audience and a different job, and an incident is the worst moment to discover you never built the relationship.',
           'ar': 'التواصل بيمشي ناحية بره في تلات حلقات. كل حلقة ليها جمهور وشغل مختلف، ووقت الـ incident هو أسوأ وقت تكتشف فيه إنك مبنيتش العلاقة.'}[lang]
    gd = {'en': 'Start at the green core and read outward. The pulse shows information leaving the SOC.',
          'ar': 'ابدأ من القلب الأخضر واقرا ناحية بره. النبضة بتوري المعلومة وهي بتخرج من الـ SOC.'}[lang]
    return fig(svg(720, 300, 'Three rings of SOC communication', b, 8), cap, gd, lang)


# ---------------------------------------------------------------- F12 metrics loop
def f_metricsloop(lang):
    steps = ['Business objectives', 'Data and collection', 'Synthesis', 'Reporting', 'Decision and action']
    b = ''
    xs = [30 + i * 140 for i in range(5)]
    for i, (s, x) in enumerate(zip(steps, xs)):
        col = [BL, CY, GD, PU, GR][i]
        b += box(x, 50, 124, 52, PANEL, col) + tx(x + 62, 80, s if len(s) < 16 else s.split(' ', 1)[0], 'lbl-sm', 'middle', '#e6edf3')
        if len(s) >= 16:
            b += tx(x + 62, 93, s.split(' ', 1)[1], 'lbl-sm', 'middle', '#e6edf3')
        if i < 4:
            b += arrow(x + 126, 76, x + 138, 76)
    b += f'<path d="M{xs[4] + 62},104 L{xs[4] + 62},132 L{xs[0] + 62},132 L{xs[0] + 62},106" fill="none" stroke="#6b7a8c" stroke-width="1.6" stroke-dasharray="5 5" marker-end="url(#ar)"/>'
    b += tx(360, 152, 'if the loop ends without a change, the numbers are decoration', 'lbl-sm', 'middle', GD)
    b += (f'<circle r="6" fill="{CY}"><animateMotion dur="8s" repeatCount="indefinite" path="M{xs[0] + 62},76 L{xs[4] + 62},76 L{xs[4] + 62},132 L{xs[0] + 62},132 Z"/></circle>')
    b += tx(30, 196, 'THREE AUDIENCES, THREE SETS OF MEASURES', 'lbl-sm')
    aud = [('The SOC itself', 'runs the machine', BL), ('Stakeholders', 'see what they pay for', CY), ('Constituency status', 'outside the SOC mission', PU)]
    for i, (a, d, c) in enumerate(aud):
        x = 30 + i * 226
        b += rg(i, 3, 8, box(x, 208, 210, 52, PANEL, c) + tx(x + 12, 230, a, 'lbl', 'start', c) + tx(x + 12, 248, d, 'lbl-sm'))
    cap = {'en': 'A metrics programme is a loop, not a dashboard, and the audience decides which metric belongs where. Reporting all three groups to one audience gives you boredom or panic.',
           'ar': 'برنامج الـ metrics هو loop مش dashboard، والجمهور هو ال بيحدد أنهي metric تروح فين. لو بعتّ التلات مجموعات لنفس الجمهور هتاخد ملل أو فزع.'}[lang]
    gd = {'en': 'The cyan dot goes round the loop. Below it, three audiences each get their own measures.',
          'ar': 'النقطة السماوي بتلف على الـ loop. تحتها، التلات جماهير كل واحد ليه مقاييسه.'}[lang]
    return fig(svg(720, 280, 'Metrics loop and three audiences', b, 8), cap, gd, lang)


# ---------------------------------------------------------------- F13 mean vs median
def f_meanmedian(lang):
    sx = lambda v: 60 + v * 1.5
    vals = [20, 26, 30, 34, 38, 42, 46, 50]
    b = f'<line x1="60" y1="120" x2="690" y2="120" stroke="{EDGE}" stroke-width="2"/>'
    for v in vals:
        b += f'<circle cx="{sx(v):.0f}" cy="120" r="7" fill="{BL}"/>'
    b += (f'<circle cx="{sx(60):.0f}" cy="120" r="9" fill="{RD}"><animate attributeName="cx" values="{sx(60):.0f};{sx(60):.0f};{sx(400):.0f};{sx(400):.0f};{sx(60):.0f}" '
          f'keyTimes="0;0.15;0.5;0.9;1" dur="8s" repeatCount="indefinite"/></circle>')
    mean = lambda o: (sum(vals) + o) / 9
    m0, m1 = sx(mean(60)), sx(mean(400))
    b += (f'<line x1="{m0:.1f}" y1="70" x2="{m0:.1f}" y2="170" stroke="{GD}" stroke-width="2.5"><animate attributeName="x1" values="{m0:.1f};{m0:.1f};{m1:.1f};{m1:.1f};{m0:.1f}" keyTimes="0;0.15;0.5;0.9;1" dur="8s" repeatCount="indefinite"/>'
          f'<animate attributeName="x2" values="{m0:.1f};{m0:.1f};{m1:.1f};{m1:.1f};{m0:.1f}" keyTimes="0;0.15;0.5;0.9;1" dur="8s" repeatCount="indefinite"/></line>')
    b += (f'<text x="{m0 + 6:.1f}" y="68" class="lbl" fill="{GD}">mean<animate attributeName="x" values="{m0 + 6:.1f};{m0 + 6:.1f};{m1 + 6:.1f};{m1 + 6:.1f};{m0 + 6:.1f}" keyTimes="0;0.15;0.5;0.9;1" dur="8s" repeatCount="indefinite"/></text>')
    b += f'<line x1="{sx(38)}" y1="70" x2="{sx(38)}" y2="170" stroke="{GR}" stroke-width="2.5"/>' + tx(sx(38) - 6, 190, 'median', 'lbl', 'end', GR)
    b += tx(60, 222, 'minutes to triage one alert (made-up numbers).', 'lbl-sm') + tx(60, 238, 'One slow case drags the mean away; the median barely moves.', 'lbl-sm')
    cap = {'en': 'Use medians and percentiles, not averages. One outlier wrecks a mean and hides the real story of how the team is doing.',
           'ar': 'استخدم الـ median والـ percentiles مش المتوسط. حالة واحدة شاذة بتبوّظ الـ mean وتخبّي الصورة الحقيقية لأداء الفريق.'}[lang]
    gd = {'en': 'Watch the red dot slide right: the yellow mean line follows it, the green median line stays put.',
          'ar': 'بص على النقطة الحمرا وهي بتتحرك يمين: خط الـ mean الأصفر بيتبعها، وخط الـ median الأخضر ثابت.'}[lang]
    return fig(svg(720, 250, 'Mean versus median with one outlier', b, 8), cap, gd, lang)


# ---------------------------------------------------------------- F14 purple loop
def f_purple(lang):
    steps = [('RED', 'run a real adversary technique', RD), ('BLUE', 'did we see it? did we alert?', BL), ('BUILD', 'write or tune the detection', GD), ('RETEST', 'run it again, measure', GR)]
    b = ''
    pos = [(60, 60), (450, 60), (450, 190), (60, 190)]
    for (t, d, c), (x, y) in zip(steps, pos):
        b += box(x - 0, y, 210, 62, PANEL, c) + tx(x + 14, y + 26, t, 'lbl-strong', 'start', c) + tx(x + 14, y + 46, d, 'lbl-sm')
    b += arrow(274, 91, 446, 91) + arrow(555, 124, 555, 186) + arrow(446, 221, 274, 221) + arrow(165, 186, 165, 126)
    b += tx(360, 146, 'PURPLE', 'lbl-strong', 'middle', PU) + tx(360, 164, 'one shared loop', 'lbl-sm', 'middle')
    b += (f'<circle r="6" fill="{PU}"><animateMotion dur="8s" repeatCount="indefinite" path="M165,91 L555,91 L555,221 L165,221 Z"/></circle>')
    cap = {'en': 'Purple teaming is the part that actually improves the SOC. Red and blue work together, so every attack ends in a detection and every detection gets tested against the attack that motivated it.',
           'ar': 'الـ purple teaming هو الجزء ال بيحسّن الـ SOC فعلاً. الـ red والـ blue بيشتغلوا سوا، فكل attack بتنتهي بـ detection، وكل detection بيتجرب قصاد نفس الـ attack.'}[lang]
    gd = {'en': 'The purple dot follows the loop. Red attacks, blue checks, the detection gets built, then it is tested again.',
          'ar': 'النقطة البنفسجي بتمشي في الـ loop. الـ red بيهاجم، الـ blue بيتأكد، الـ detection بيتبني، وبعدين بيتجرب تاني.'}[lang]
    return fig(svg(720, 276, 'Purple team loop: attack, check, build detection, retest', b, 8), cap, gd, lang)


# ---------------------------------------------------------------- F15 roadmap bars
def f_roadmap(lang):
    cols = [('0 - 6 months', 'charter, budget, constituency, lead hires', 6, BL), ('6 - 12 months', 'CONOPS, pilot, first SIEM, ticketing', 50, CY),
            ('12 - 18 months', 'SOPs, intel fusion, rolodex, metrics', 90, GD), ('18+ months', 'full operating capability', 100, GR)]
    b = tx(30, 24, 'ILLUSTRATIVE TARGET HEADCOUNT (% of the final team)', 'lbl-sm')
    for i, (t, d, pct, c) in enumerate(cols):
        x = 40 + i * 170
        h = 150 * pct / 100
        b += f'<rect x="{x}" y="{200 - 150}" width="140" height="150" rx="6" fill="rgba(255,255,255,0.025)" stroke="{EDGE}"/>'
        b += (f'<rect x="{x}" y="200" width="140" height="0" rx="6" fill="{c}" opacity="0.85">'
              f'<animate attributeName="height" values="0;0;{h};{h};0" keyTimes="0;{0.05 + i * 0.15:.2f};{0.25 + i * 0.15:.2f};0.93;1" dur="9s" repeatCount="indefinite"/>'
              f'<animate attributeName="y" values="200;200;{200 - h};{200 - h};200" keyTimes="0;{0.05 + i * 0.15:.2f};{0.25 + i * 0.15:.2f};0.93;1" dur="9s" repeatCount="indefinite"/></rect>')
        b += tx(x + 70, 224, t, 'lbl', 'middle', c)
        for j, line in enumerate(wrap(d, 22)):
            b += tx(x + 70, 244 + j * 15, line, 'lbl-sm', 'middle')
    b += tx(110, 190, 'leads only', 'lbl-sm', 'middle', '#0c1118') if False else ''
    cap = {'en': 'The appendix turns eleven strategies into a schedule. The bars are a sketch of the book\'s targets (about half the headcount by month 12, about ninety percent by month 18); the first six months are mostly leads and decisions, not volume.',
           'ar': 'الـ appendix بيحوّل الـ 11 strategy لجدول زمني. الأعمدة رسم تقريبي لأهداف الكتاب (حوالي نص الـ headcount في شهر 12، وحوالي 90% في شهر 18)، وأول ست شهور أغلبها leads وقرارات مش أعداد.'}[lang]
    gd = {'en': 'Each column is one phase. The coloured fill is how much of the final team should be hired; the text under it is what gets built in that phase.',
          'ar': 'كل عمود مرحلة. التعبئة الملونة هي نسبة الفريق النهائي ال المفروض يكون اتعيّن، والكلام تحتها هو ال بيتبني في المرحلة دي.'}[lang]
    return fig(svg(720, 290, 'Eighteen month SOC build: growing headcount and milestones by phase', b, 9), cap, gd, lang)


def wrap(s, n):
    out, cur = [], ''
    for w in s.split():
        if len(cur) + len(w) + 1 > n and cur:
            out.append(cur)
            cur = w
        else:
            cur = (cur + ' ' + w).strip()
    if cur:
        out.append(cur)
    return out


# ---------------------------------------------------------------- F16 dependency stairs
def f_stairs(lang):
    steps = [('1', 'Know assets'), ('2', 'Authority'), ('3', 'Structure'), ('4', 'Staff'), ('5', 'Respond'), ('10', 'Measure')]
    b = ''
    for i, (n_, t) in enumerate(steps):
        x = 30 + i * 110
        h = 76 + i * 24
        y = 240 - h
        col = [BL, CY, PU, GD, RD, GR][i]
        inner = box(x, y, 100, h, 'rgba(255,255,255,0.03)', col) + tx(x + 50, y + 22, n_, 'lbl-strong', 'middle', col) \
            + tx(x + 50, y + 40, t.split(' ')[0] if len(t) > 12 else t, 'lbl-sm', 'middle')
        if len(t) > 12:
            inner += tx(x + 50, y + 54, ' '.join(t.split(' ')[1:]), 'lbl-sm', 'middle')
        b += rg(i, 6, 11, inner)
    b += tx(30, 270, 'each step needs the one before it; strategies 6, 7, 8, 9 and 11 plug in along the way', 'lbl-sm', 'start', CY)
    cap = {'en': 'The book is a sequence, not a menu. You cannot give authority without knowing what you protect, cannot structure without authority, cannot staff without structure, cannot respond without staff, and cannot measure a response you never built.',
           'ar': 'الكتاب تسلسل مش منيو. مينفعش تدّي authority من غير ما تعرف بتحمي إيه، ولا تبني structure من غير authority، ولا تعيّن staff من غير structure، ولا ترد على incident من غير staff، ولا تقيس response مبنتهوش.'}[lang]
    gd = {'en': 'Climb the steps left to right. The number on each step is the strategy number from the book.',
          'ar': 'اطلع السلم من الشمال لليمين. الرقم على كل درجة هو رقم الـ strategy في الكتاب.'}[lang]
    return fig(svg(720, 286, 'Dependency chain between the main strategies', b, 11), cap, gd, lang)


# anchor text (start of the element's text) after which each figure goes
PLACEMENTS = [
    ('Two phrases from this chapter', 'after', f_attackline),
    ('Context has a hierarchy', 'after', f_context),
    ('The book is also careful about what a SOC is not', 'after', f_notsoc),
    ('The charter is only half of it', 'before', f_charter),
    ('How many analysts is that', 'before', f_retention),
    ('The book refuses to hand out a magic ratio', 'after', f_drivers),
    ('Then the hardest judgement', 'after', f_actwait),
    ('Intelligence works at three levels', 'after', f_intel),
    ('The clearest opinion in the chapter', 'after', f_hostnet),
    ('Detection itself comes in three dimensions', 'before', f_collect),
    ('The practical asset here', 'after', f_rings),
    ('A metrics programme is not a dashboard', 'after', f_metricsloop),
    ('Three cautions save', 'after', f_meanmedian),
    ('Breach and attack simulation', 'before', f_purple),
    ('Two other appendices', 'before', f_roadmap),
    ('Read in order, the eleven', 'after', f_stairs),
]
