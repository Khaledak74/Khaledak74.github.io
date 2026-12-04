import re,sys
Q={
'fundamentals':[
("What are the three tests a real SOC has to pass (borrowed from CSIRT literature)?","Constituents can report a suspected incident to it, it can help handle that incident, and it pushes incident information back out to the people who need it.",
 "إيه التلات اختبارات ال أي SOC حقيقي لازم يعدّيها (مستعارة من أدبيات الـ CSIRT)؟","الـ constituents يقدروا يبلّغوه عن incident مشتبه فيه، وهو يقدر يساعد في التعامل معاه، وبيرجّع معلومات الـ incident للناس ال محتاجاها."),
("Why does the book say a SOC is not a CISO office?","A CISO office sets policy and owns risk; a SOC operates in real time.",
 "ليه الكتاب بيقول إن الـ SOC مش مكتب CISO؟","مكتب الـ CISO بيحط الـ policy ويملك الـ risk؛ أما الـ SOC فبيشتغل real time.")],
's1':[
("What is the analyst's job in the situational-awareness model: be certain, or something else?","Not to be certain, but to reduce ambiguity faster than the adversary can exploit it.",
 "في موديل الـ situational awareness، شغل الـ analyst إنه يتأكد 100%، ولا حاجة تانية؟","لأ، شغله يقلل الغموض أسرع من ما المهاجم يقدر يستغله."),
("Name the five pillars of operating context.","Mission, legal and regulatory environment, technical environment, users and behaviour, and the threat (adversary).",
 "اذكر الـ 5 pillars بتوع الـ operating context.","الـ Mission، والبيئة القانونية والتنظيمية، والبيئة التقنية، والمستخدمين وسلوكهم، والتهديد (المهاجم).")],
's2':[
("What document gives a SOC its authority, and who signs it?","A charter, signed by the constituency's chief executive.",
 "إيه الوثيقة ال بتدي الـ SOC صلاحيته، ومين بيمضيها؟","الـ charter، وبيمضيها الـ chief executive بتاع الـ constituency."),
("Why does the page call the charter a 'speed tool'?","Because isolating, blocking or reading a mailbox is someone else's decision unless it was written and signed in advance, so with a charter the SOC does not wait for approval at 3 a.m.",
 "ليه الصفحة بتسمّي الـ charter 'speed tool'؟","عشان العزل والـ block وقراية الـ mailbox قرار حد تاني إلا لو اتكتب واتمضى قبل كده، فبالـ charter الـ SOC مبيستناش موافقة الساعة 3 الفجر.")],
's3':[
("Which four drivers does the chapter start from when choosing a SOC structure?","The mission and business served, the risk posture, the constituency itself, and the services the SOC has been asked to deliver.",
 "الفصل بيبدأ من انهي 4 drivers لما بتختار الـ structure؟","الـ mission والبيزنس ال بيخدمه، والـ risk posture، والـ constituency نفسها، والخدمات ال طُلب من الـ SOC يقدمها."),
("Where should engineering live, according to the chapter's strongest opinion?","Inside the SOC, close to operations, with both reporting to the same leader.",
 "الـ engineering المفروض يتحط فين حسب أقوى رأي في الفصل؟","جوه الـ SOC، قريب من الـ operations، والاتنين يرفعوا لنفس الـ leader.")],
's4':[
("What does the chapter say predicts hiring success better than a certificate list?","Passion for the work.",
 "إيه ال بيتنبأ بنجاح التعيين أحسن من قايمة الشهادات؟","الشغف بالشغل."),
("What does 'retention is a security control' mean here?","People stay for fair pay, visible progression, automation that removes drudgery, new capability to work on, free-flowing information and belonging, and keeping staff protects the SOC's knowledge and quality.",
 "يعني إيه 'retention is a security control' هنا؟","الناس بتفضل لو في مرتب عادل ومسار واضح وautomation بيشيل الشغل المكرر وحاجات جديدة تشتغل عليها وجو بتتشارك فيه المعلومات، وإن الناس تفضل بيحمي معرفة الـ SOC وجودته.")],
's5':[
("In the incident response loop, where does the SOC actually improve?","In the post-incident review.",
 "في loop الـ incident response، الـ SOC بيتحسّن فعلاً في انهي مرحلة؟","في الـ post-incident review."),
("What is the trade-off between acting early and continuing to watch?","Acting early limits damage but can tip off the adversary and cost you the chance to learn the scope; waiting gives the full picture but the damage continues.",
 "إيه الـ trade-off بين إنك تتصرف بدري وإنك تكمّل مراقبة؟","التصرف بدري بيقلل الضرر لكن ممكن ينبّه المهاجم ويضيّع فرصة تعرف الـ scope؛ والانتظار بيدّيك الصورة كاملة لكن الضرر بيكمّل.")],
's6':[
("Is an IP address threat intelligence?","No. Intelligence is data that has been interpreted into something that speaks to an adversary's capability, opportunity, intent or action, for a specific decision.",
 "هل الـ IP address يعتبر threat intelligence؟","لأ. الـ intelligence هي داتا اتفسّرت لحاجة بتتكلم عن قدرة المهاجم أو فرصته أو نيته أو فعله، لقرار معين."),
("What are the three levels of intelligence?","Strategic (executives: risk and investment), operational (campaigns and actors against your sector), tactical (indicators, tooling, infrastructure).",
 "إيه التلات مستويات بتوع الـ intelligence؟","Strategic (للمديرين: risk واستثمار)، وoperational (campaigns وactors ضد قطاعك)، وtactical (indicators وtooling وinfrastructure).")],
's7':[
("Which is generally more informative for detecting and confirming an intrusion, host or network data?","Host (endpoint) data. A host tells you the process, its parent, its command line, the file it dropped and the connection it made; the network only tells you that something talked to something.",
 "أنهي أكتر فايدة لاكتشاف الاختراق وتأكيده، داتا الـ host ولا الـ network؟","داتا الـ host (endpoint). الـ host بيقولك الـ process وأبوها والـ command line والـ file ال اتنزل والـ connection ال اتعملت؛ والـ network بيقول بس إن حاجة كلّمت حاجة."),
("What comes before collecting any data feed?","Permission: authorities and agreements on what may be collected, from whom, for how long, and who may read it.",
 "إيه ال لازم يحصل قبل ما تجمّع أي data feed؟","الإذن: صلاحيات واتفاقيات على إيه المسموح يتجمّع، ومن مين، وهيتحفظ قد إيه، ومين يقراه.")],
's8':[
("What is the real goal of the tools chapter?","Fewer places to look: consolidate views and make the remaining ones pivot into each other.",
 "إيه الهدف الحقيقي لفصل الـ tools؟","أماكن أقل تبص فيها: تجمّع الـ views وتخلّي ال فاضل منها يعمل pivot لبعضه."),
("What should a small or new SOC start with instead of a SIEM?","EDR plus log management, then grow into a SIEM.",
 "الـ SOC الصغير أو الجديد يبدأ بإيه بدل الـ SIEM؟","EDR مع log management، وبعدين يكبر لحد SIEM.")],
's9':[
("What are the three rings of communication?","Inside the SOC, with the constituency, and with the wider community.",
 "إيه التلات حلقات بتوع التواصل؟","جوه الـ SOC، ومع الـ constituency، ومع المجتمع الأوسع."),
("Why keep a rolodex of partners with current contacts?","An incident is the worst time to discover that the number you have for your cloud provider is a support portal.",
 "ليه تحتفظ بـ rolodex بجهات اتصال حالية؟","الـ incident أسوأ وقت تكتشف فيه إن الرقم ال معاك لمزوّد الـ cloud هو support portal.")],
's10':[
("What is a metrics programme, according to the page?","A loop (business objectives, data, synthesis, reporting, decision and action), not a dashboard. If it does not end in a change, the numbers are decoration.",
 "الـ metrics programme هو إيه حسب الصفحة؟","loop (أهداف البيزنس، داتا، synthesis، تقرير، قرار وإجراء)، مش dashboard. لو مخلصتش بتغيير، الأرقام ديكور."),
("Why use medians and percentiles instead of the mean?","One outlier destroys an average.",
 "ليه نستخدم الـ median والـ percentiles بدل المتوسط؟","حالة شاذة واحدة بتبوّظ المتوسط.")],
's11':[
("When should a SOC expand into hunting, red teaming and the rest?","After incident response works, not instead of it.",
 "إمتى الـ SOC يوسّع في الـ hunting والـ red teaming وغيره؟","بعد ما الـ incident response يشتغل صح، مش بدالُه."),
("What makes purple teaming the part that actually improves the SOC?","Red and blue work together, so every attack ends in a detection and every detection is tested against the attack that motivated it.",
 "إيه ال يخلّي الـ purple teaming هو الجزء ال بيحسّن الـ SOC فعلاً؟","الـ red والـ blue بيشتغلوا سوا، فكل attack بتنتهي بـ detection وكل detection بيتجرّب ضد الـ attack ال اتعمل عشانها.")],
}
def block(sid,lang):
    i=0 if lang=='en' else 2
    t='Quick check' if lang=='en' else 'اختبر نفسك'
    h='<div class="bs-quiz"><div class="bs-quiz-t">'+t+'</div>'
    for q in Q[sid]:
        h+=f'<details><summary>{q[i]}</summary><p>{q[i+1]}</p></details>'
    return h+'</div>\n'
for f,lang in [('../mitre-11-strategies.html','en'),('../mitre-11-strategies-ar.html','ar')]:
    s=open(f,encoding='utf-8').read()
    if 'bs-quiz' in s: continue
    for sid in Q:
        m=re.search(r'<section[^>]*id="%s"'%sid,s)
        end=s.index('</section>',m.start())
        seg=s[m.start():end]
        k=seg.rfind('<p class="bs-src">')
        if k<0: print('no src',sid,lang); k=len(seg)
        seg=seg[:k]+block(sid,lang).replace('<div class="bs-quiz">','<div class="bs-quiz"'+(' dir="rtl"' if lang=='ar' else '')+'>')+seg[k:]
        s=s[:m.start()]+seg+s[end:]
    open(f,'w',encoding='utf-8').write(s)
