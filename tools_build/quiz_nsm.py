import re,sys
Q={
'how':[
("How many parts is the book split into, and what is Part IV about?","Four. Part IV, \"NSM in Action\" (Chapters 9 to 13), covers running an incident response team, two case studies (server-side and client-side compromise), extending SO, and the proxy and checksum problems.",
 "الكتاب مقسوم كام جزء، وPart IV بيتكلم عن إيه؟","4 أجزاء. الـ Part IV اسمه \"NSM in Action\" (Chapters 9 لـ 13): إدارة فريق incident response، ودراستين حالة (اختراق server-side وclient-side)، وتوسيع SO، ومشكلتين الـ proxies والـ checksums."),
("What are the three repeated steps of the method?","Collect, analyse, escalate.",
 "إيه الـ 3 خطوات ال بتتكرر في الطريقة؟","Collect وanalyse وescalate.")],
'c1':[
("Why does the book say prevention alone is not enough?","A determined adversary eventually gets in anyway, so the useful question is how fast you notice and how well you can scope the damage.",
 "ليه الكتاب بيقول إن الـ prevention لوحدها مش كفاية؟","لأن المهاجم المصمم بيدخل في الآخر على أي حال، فالسؤال المفيد هو: بتلاحظ بسرعة قد إيه، وتقدر تحدد الضرر كويس قد إيه."),
("Name the seven kinds of NSM data.","Full content, extracted content, session, transaction, statistical, metadata and alert data.",
 "اذكر الـ 7 أنواع بتوع داتا الـ NSM.","Full content وextracted content وsession وtransaction وstatistical وmetadata وalert data.")],
'c2':[
("Why does the book prefer taps to SPAN ports?","SPAN ports are too easy to misconfigure, easy to disconnect, can even be disabled by an intruder to hide, and can be oversubscribed.",
 "ليه الكتاب بيفضّل الـ taps على الـ SPAN ports؟","لأن الـ SPAN ports سهل تتظبط غلط، وسهل تتفصل، وحتى المتسلل يقدر يقفلها عشان يخبّي نفسه، وممكن تتحمّل فوق طاقتها."),
("Why are locations C, D and E rejected for traffic that stays inside the company?","They are outside the firewall, where many internal hosts look like the same address because of NAT.",
 "ليه المواقع C وD وE مرفوضة للـ traffic ال بيفضل جوه الشركة؟","لأنها برّه الـ firewall، وهناك hosts داخلية كتير بتبان نفس الـ address بسبب الـ NAT.")],
'c3':[
("What are the two deployment modes, and which one should a beginner start with?","Stand-alone (one box does everything) and server plus sensors. A beginner should start stand-alone.",
 "إيه الـ deployment modes الاتنين، والمبتدئ يبدأ بأنهي؟","Stand-alone (جهاز واحد بيعمل كل حاجة) وserver plus sensors. المبتدئ يبدأ بالـ stand-alone."),
("What is the second check that proves the platform works?","Make something happen: run curl www.testmyids.com, open Snorby on port 444 and look for an alert such as ET Policy curl User-Agent or GPL ATTACK_RESPONSE id check.",
 "إيه الفحص التاني ال بيثبت إن الـ platform شغالة؟","اعمل حاجة تحصل: شغّل curl www.testmyids.com، وافتح Snorby على port 444 وادوّر على alert زي ET Policy curl User-Agent أو GPL ATTACK_RESPONSE id check.")],
'c4':[
("In a distributed deployment, what does the server do and what stays on the sensor?","The server is the brain and the store, with a central MySQL database. The sensor keeps its pcap locally and only sends small derived records (alerts, sessions).",
 "في الـ distributed deployment، الـ server بيعمل إيه وإيه ال بيفضل على الـ sensor؟","الـ server هو المخ والمخزن، فيه MySQL database مركزية. والـ sensor بيحتفظ بالـ pcap عنده وبيبعت بس records صغيرة مشتقة (alerts وsessions)."),
("When does the pcap move from a sensor to the analyst?","Only when the analyst asks, for example for the transcript of one alert. The sensor sends that one session, the server rebuilds it, and the client displays it.",
 "إمتى الـ pcap بيتنقل من الـ sensor للـ analyst؟","بس لما الـ analyst يطلبه، مثلاً transcript لـ alert واحدة. الـ sensor بيبعت الـ session دي بس، والـ server بيعيد بناءها، والـ client بيعرضها.")],
'c5':[
("Which two commands tell you whether the sensor will still be recording tomorrow?","df -h and du -csh /nsm.",
 "أنهي أمرين بيقولوا لك هل الـ sensor هيفضل بيسجّل بكرة؟","df -h وdu -csh /nsm."),
("What deletes old pcap, and how are the databases trimmed?","Cron runs nsm_sensor_clean hourly and it cleans pcap when the disk reaches 90 percent. Sguil's database is trimmed by age (DAYSTOKEEP=365) and ELSA's data is capped by size (log_size_limit).",
 "إيه ال بيمسح الـ pcap القديم، والـ databases بتتقص إزاي؟","الـ cron بيشغّل nsm_sensor_clean كل ساعة وبينضّف الـ pcap لما الـ disk يوصل 90%. وdatabase بتاعة Sguil بتتقص بالعمر (DAYSTOKEEP=365)، وداتا ELSA محدودة بالحجم (log_size_limit).")],
'c6':[
("How does the chapter use Argus and ra to find something unusual?","By subtraction: exclude what you know is boring and read what is left.",
 "الفصل بيستخدم Argus وra إزاي عشان يلاقي حاجة غريبة؟","بالطرح: استبعد ال انت عارف إنه ممل واقرا ال فاضل."),
("Why is Tshark better than Tcpdump at decoding a specific protocol?","It understands hundreds of protocols and lets you address individual fields.",
 "ليه Tshark أحسن من Tcpdump في فك protocol معين؟","لأنه بيفهم مئات الـ protocols وبيخليك توصل لـ fields لوحدها.")],
'c7':[
("What is the advice that saves the most time when using Wireshark?","Do not open a huge trace and start scrolling. Find the traffic of interest through session or alert data first, then open only that.",
 "إيه النصيحة ال بتوفر أكبر وقت في Wireshark؟","متفتحش trace ضخمة وتبدأ تسكرول. لاقي الـ traffic المهم من session أو alert data الأول، وبعدين افتح ده بس."),
("What is Xplico's model, and where does it work best?","Cases and sessions: create a case, create a session, upload a pcap and browse the extracted content. Its home is a saved capture, not a live interface.",
 "موديل Xplico إيه، وبيشتغل أحسن فين؟","cases وsessions: اعمل case، واعمل session، وارفع pcap وتصفّح المحتوى المستخرج. مكانه الطبيعي capture محفوظة مش interface لايف.")],
'c8':[
("What separates NSM from alert-driven monitoring, according to the Sguil section?","Session data is written whether or not anything alerted.",
 "إيه ال بيفرّق الـ NSM عن المراقبة المبنية على الـ alerts حسب قسم Sguil؟","الـ session data بتتكتب سواء حاجة عملت alert ولا لأ."),
("What makes ELSA the odd one out among the consoles?","It is a log search engine: Syslog-ng collects, MySQL stores, Sphinx indexes, and you search billions of lines from a browser.",
 "إيه ال يخلّي ELSA مختلفة عن باقي الـ consoles؟","هي log search engine: Syslog-ng بيجمّع، وMySQL بيخزّن، وSphinx بيعمل index، وتبحث في مليارات السطور من browser.")],
'c9':[
("What are the four phases of the enterprise security cycle the book places NSM in?","Plan, resist, detect and respond.",
 "إيه الـ 4 phases بتوع دورة الأمن في المؤسسة ال الكتاب بيحط فيها الـ NSM؟","Plan وresist وdetect وrespond."),
("What two numbers should a team of one bring to management to justify more people?","The count and classification of incidents, and the time from detection to containment.",
 "إيه الرقمين ال فريق من واحد يجيبهم للإدارة عشان يبرر ناس زيادة؟","عدد الـ incidents وتصنيفها، والوقت من الاكتشاف لحد الـ containment.")],
'c10':[
("Which backdoor did the intruder use on the FTP server, and what version was it?","The vsftpd 2.3.4 backdoor: a login with a username ending in a smiley opens a shell on port 6200.",
 "المتسلل استخدم أنهي backdoor في الـ FTP server، وفي أنهي version؟","الـ backdoor بتاع vsftpd 2.3.4: أي login بـ username بينتهي بـ smiley بيفتح shell على port 6200."),
("Why can the network data not show what was typed inside the SSH session?","The SSH session is encrypted, so you see the consequences, not the commands.",
 "ليه داتا الـ network مش بتوري ال اتكتب جوه جلسة الـ SSH؟","لأن الـ SSH session مشفّرة، فبتشوف النتايج مش الأوامر.")],
'c11':[
("What did capture_loss.log reveal, and what saved the analysis?","One interface reported 89.977 percent loss, so Bro was blind. Netsniff-ng had written the packets straight to disk, so the full content was intact and Bro could be rerun on it offline.",
 "capture_loss.log كشفت إيه، وإيه ال أنقذ التحليل؟","interface واحدة بلّغت عن 89.977% ضايع، فالـ Bro كان أعمى. Netsniff-ng كان بيكتب الـ packets على الـ disk على طول، فالـ full content كان سليم وBro اتشغّل عليه تاني offline."),
("What is a covert channel, and how was one used in this case?","A hidden way to move data inside a protocol that looks normal. The intruder sent data inside DNS queries, using Iodine.",
 "إيه هو الـ covert channel، واتستخدم إزاي في الحالة دي؟","طريقة مخفية لنقل داتا جوه protocol شكله عادي. المتسلل بعت داتا جوه DNS queries باستخدام Iodine.")],
'c12':[
("Why is a hash a better identifier of a file than its filename?","The name is a label someone chose; the hash is the content itself. The same hash over two protocols means the same file.",
 "ليه الـ hash معرّف أحسن للـ file من اسمه؟","الاسم label حد اختاره، والـ hash هو المحتوى نفسه. نفس الـ hash على 2 protocols معناه نفس الـ file."),
("What does the book say about the APT1 module before installing it?","It says what the module does not do: it only matches APT1 domains in DNS traffic, not HTTP Host headers, proxy-style URLs, subdomains or other protocols.",
 "الكتاب بيقول إيه عن APT1 module قبل ما يركّبه؟","بيقول الـ module <em>مش</em> بيعمله إيه: بيطابق domains بتاعة APT1 في traffic الـ DNS بس، مش header الـ Host بتاع HTTP ولا URLs على شكل proxy ولا subdomains ولا protocols تانية.")],
'c13':[
("How can you tell from HTTP logs that a proxy is involved?","A proxy request carries the whole URL (GET http://www.bejtlich.net/ instead of GET /), and the reply adds headers such as X-Cache and Via.",
 "تعرف من الـ HTTP logs إن فيه proxy إزاي؟","طلب الـ proxy بيشيل الـ URL كله (GET http://www.bejtlich.net/ بدل GET /)، والرد بيضيف headers زي X-Cache وVia."),
("Why does Bro show only one direction of the conversation in the inside capture, and what is the fix?","Bro ignores packets with bad IP checksums, and the proxy's offloaded checksums are recorded as zero. Run bro with -C to turn checksum validation off.",
 "ليه Bro بيوري اتجاه واحد بس من المحادثة في الـ inside capture، والحل إيه؟","لأن Bro بيتجاهل الـ packets الـ IP checksum بتاعتها وحشة، وchecksums الـ proxy بتتسجّل صفر بسبب الـ offload. شغّل bro بـ -C عشان تقفل التحقق من الـ checksum.")],
'conclusion':[
("What are the three service models, and which one makes NSM impossible?","SaaS, PaaS and IaaS. With SaaS you get only the provider's logs, so NSM is not an option.",
 "إيه الـ 3 service models، وأنهي واحد بيخلي الـ NSM مستحيل؟","SaaS وPaaS وIaaS. مع الـ SaaS بتاخد logs الـ provider بس، فالـ NSM مش خيار."),
("What is the book's closing sentence to keep?","It is possible to defeat adversaries if you stop them before they accomplish their mission, which is about speed of detection, not perfect defence.",
 "إيه جملة الكتاب الختامية ال تحتفظ بيها؟","ممكن تغلب الخصوم لو وقفتهم قبل ما يحققوا مهمتهم، وده كلام عن سرعة الاكتشاف، مش عن دفاع مثالي.")],
}
def block(sid,lang):
    i=0 if lang=='en' else 2
    t='Quick check' if lang=='en' else 'اختبر نفسك'
    h='<div class="bs-quiz"'+(' dir="rtl"' if lang=='ar' else '')+'><div class="bs-quiz-t">'+t+'</div>'
    for q in Q[sid]: h+=f'<details><summary>{q[i]}</summary><p>{q[i+1]}</p></details>'
    return h+'</div>\n'
for f,lang in [('/tmp/repo/nsm-practice.html','en'),('/tmp/repo/nsm-practice-ar.html','ar')]:
    s=open(f,encoding='utf-8').read()
    if 'bs-quiz"' in s: print('skip',f); continue
    for sid in Q:
        m=re.search(r'<section[^>]*id="%s"'%sid,s); end=s.index('</section>',m.start()); seg=s[m.start():end]
        k=seg.rfind('<p class="bs-src">')
        if k<0: print('no src',sid,lang); k=len(seg)
        seg=seg[:k]+block(sid,lang)+seg[k:]
        s=s[:m.start()]+seg+s[end:]
    if lang=='en':
        s=s.replace('<link rel="stylesheet" href="book-notes.css?v=3">','<link rel="stylesheet" href="book-notes.css?v=3">\n    <link rel="stylesheet" href="bs-visuals.css?v=1">',1)
        s=s.replace('<span class="bs-kicker">Book notes</span>','<div class="bs-lang"><span class="is-on">English</span><a href="nsm-practice-ar.html">عربي</a></div><br><span class="bs-kicker">Book notes</span>',1)
        s=s.replace('<script src="nsm-book-notes.js?v=1"></script>','<script src="bs-visuals.js?v=1"></script>\n    <script src="nsm-book-notes.js?v=1"></script>',1)
    open(f,'w',encoding='utf-8').write(s); print('done',f)
