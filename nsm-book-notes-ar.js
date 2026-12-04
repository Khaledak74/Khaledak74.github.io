/* Margin notes for book summary pages.
   Wraps the first mention of a term in each section with a soft highlight
   and shows a note card on hover, focus or tap. Notes live in NOTES below. NSM book edition. */
(function () {
    'use strict';
    // put every English run in its own isolated left-to-right span so it never glues to Arabic
    function rich(el, text) {
        var re = /[A-Za-z][A-Za-z0-9]*(?:[ \-\/.+'\u2019][A-Za-z0-9]+)*/g, last = 0, m;
        while ((m = re.exec(text))) {
            if (m.index > last) { var gap = text.slice(last, m.index); if (last > 0 && gap === ' \u0648 ') { var sp2 = document.createElement('span'); sp2.className = 'sep'; sp2.textContent = '\u0648'; el.appendChild(sp2); } else el.appendChild(document.createTextNode(gap)); }
            var sp = document.createElement('span'); sp.className = 'ltr'; sp.textContent = m[0]; el.appendChild(sp);
            last = m.index + m[0].length;
        }
        if (last < text.length) el.appendChild(document.createTextNode(text.slice(last)));
    }
    var NOTES = [
        { t: "pcap", n: "file بيشيل packets الـ network الخام ال اتلقطت، واحدة ورا التانية. \"Packet capture\". بتفتحه في Wireshark أو Tcpdump عشان تشوف بالظبط ال عدّى على السلك." },
        { t: "full content", n: "كل packet متسجّلة كاملة، headers وداتا. أكتر نوع دليل تفصيلاً، وأغلاه في مساحة الـ disk." },
        { t: "session data", n: "سجل قصير لمحادثة واحدة بين جهازين: مين، أنهي ports، بدأت إمتى، كام byte. مبيحتفظش بالمحتوى." },
        { t: "transaction data", n: "سجل للطلبات والردود جوه protocol، مثلاً كل HTTP request وردّه، أو كل DNS question وإجابته." },
        { t: "extracted content", n: "files أو objects اتسحبت من traffic الـ network واتحفظت، زي برنامج متنزّل أو صورة، عشان تفحصها لوحدها." },
        { t: "alert data", n: "ال أداة detection بتكتبه لما rule تطابق. بيقولك تبص فين. مش بيثبت إن هجوم حصل." },
        { t: "metadata", n: "داتا عن داتا. هنا غالباً معناها معلومات عن address أو domain، زي مين مالكه، مش الـ traffic نفسه." },
        { t: "NSM", n: "Network Security Monitoring. جمع وتحليل داتا الـ network عشان تكتشف المتسللين وترد عليهم، على افتراض إن المنع هيفشل أحياناً." },
        { t: "sensor", n: "جهاز بيراقب traffic الـ network ويسجّله أو يحلله. بيسمع بس. مش قاعد في الطريق ويعمل block." },
        { t: "tap", n: "جهاز hardware بيتحط في كابل network بيعدّي الـ traffic وكمان بيطلّع نسخة للـ sensor. اختصار \"test access point\"." },
        { t: "SPAN", n: "Switch Port ANalyzer. خاصية في الـ switch بتنسخ traffic بعض الـ ports لـ port تاني الـ sensor بيسمع عليه. أرخص من الـ tap بس أسهل في الغلط في الـ configuration." },
        { t: "NAT", n: "Network Address Translation. جهاز بيعيد كتابة الـ private internal addresses لـ address عام واحد. بيخبّي المصدر الحقيقي للـ traffic عن أي حاجة برّاه." },
        { t: "DMZ", n: "segment منفصلة بين الإنترنت والـ network الداخلية، بتتحط فيها الـ servers ال الناس العامة لازم توصلها (web وmail)." },
        { t: "Security Onion", n: "Linux distribution مجانية بتجمّع أدوات الـ NSM ال في الكتاب (Snort أو Suricata، وBro، وSguil، وELSA وغيرهم)، فبتركّب حاجة واحدة بدل عشرة. بتتختصر SO." },
        { t: "Snort", n: "intrusion detection system مفتوحة المصدر. بتقرا الـ traffic وبترفع alert لما packet تطابق واحدة من الـ rules بتاعتها." },
        { t: "Suricata", n: "intrusion detection system مفتوحة المصدر تانية، بديل لـ Snort. بتقدر تستخدم كتير من نفس الـ rules." },
        { t: "Bro", n: "أداة تحليل network (اسمها دلوقتي Zeek). مش بتطابق rules أساساً. بتكتب logs مقروءة بال بتشوفه: connections وDNS وHTTP وfiles." },
        { t: "Sguil", n: "console للـ analyst في الـ NSM. بيوري alerts لايف، وبيخليك تعمل pivot لـ session data وتسحب الـ packets ورا الـ alert." },
        { t: "ELSA", n: "Enterprise Log Search and Archive. أداة web للبحث في كميات logs كبيرة بسرعة، وفيها داتا Bro وSnort في Security Onion." },
        { t: "Squert", n: "واجهة web بتقرا نفس alert database ال Sguil بيقراها وبتعرضها في browser." },
        { t: "Snorby", n: "web console لـ IDS alerts، مع dashboard وworkflow للتصنيف، من نفس عيلة Squert." },
        { t: "Argus", n: "أداة بتحوّل الـ traffic لـ session records. بتعمل query عليهم بالـ client بتاعها Ra، وده السبب إن الكتاب بيسميها session data تقدر تنقّب فيها." },
        { t: "PRADS", n: "Passive Real-time Asset Detection System. بتسجّل بهدوء أنهي hosts وservices بتشوفها، وبتكتب session records. في Security Onion حلّت مكان أدوات أقدم." },
        { t: "Tcpdump", n: "أداة command-line بتلقط packets وتطبعها. الطريقة القياسية لتسجيل pcap من terminal." },
        { t: "Tshark", n: "نسخة Wireshark بالـ command-line. كويسة للـ scripts ولسحب fields معينة من pcap." },
        { t: "Wireshark", n: "packet analyser بواجهة رسومية. بتفتح pcap وتقرا كل packet، وتتبع stream، أو تعمل export لـ objects." },
        { t: "NetworkMiner", n: "أداة بتقرا pcap وبتسرد الـ hosts والـ files والـ credentials ال بتلاقيها، بدل ما تعرض packets خام." },
        { t: "Xplico", n: "أداة بتعيد بناء traffic الـ network للحاجات ال الناس عملتها: صفحات web وemails ومكالمات VoIP." },
        { t: "Capinfos", n: "أمر صغير بيطبع ملخص pcap: عدد packets والحجم والمدة. شغّله الأول عشان تتأكد إن الـ trace هي ال انت فاكرها." },
        { t: "CapMe", n: "أداة web في Security Onion بتسحب packets الـ alert وتعرضها كـ transcript، من غير ما تفتح Sguil." },
        { t: "BPF", n: "Berkeley Packet Filter. تعبير قصير زي \"host 10.0.0.5 and port 80\" بيقول لأداة الـ capture تحتفظ بأنهي packets." },
        { t: "IDS", n: "Intrusion Detection System. برنامج بيراقب الـ traffic وبيرفع alert لما حاجة تطابق نمط وحش معروف." },
        { t: "IOC", n: "Indicator of Compromise. دليل ملموس بيشاور على اختراق، زي domain name أو IP address أو file hash." },
        { t: "C2", n: "Command and control. القناة ال المتسلل بيبعت بيها أوامر لجهاز مخترق ويستقبل داتا راجعة." },
        { t: "CIRT", n: "Computer Incident Response Team. الناس ال بتكتشف وبتحقق وبتحتوي security incidents." },
        { t: "kill chain", n: "موديل بيقسّم الاختراق لمراحل، من أول بحث لحد الوصول للهدف. بيساعدك تقرر تجمع أنهي دليل في كل مرحلة." },
        { t: "hash", n: "بصمة بطول ثابت محسوبة من داتا. نفس الـ file بيدّي دايماً نفس الـ hash، و file مختلف تقريباً عمره ما بيدّي نفسه." },
        { t: "MD5", n: "دالة hash بتدّي بصمة من 32 حرف. مبقتش آمنة للأسرار، بس لسه مستخدمة على نطاق واسع لتعريف الـ files." },
        { t: "checksum", n: "رقم محسوب من packet header عشان المستقبِل يكتشف التلف. الوحش معناه إن الـ header مش مطابق للـ checksum بتاعه." },
        { t: "hexadecimal", n: "عدّ بـ base 16، بالأرقام من 0 لـ 9 والحروف من a لـ f. الـ hashes والـ checksums بتتكتب كده." },
        { t: "proxy", n: "server بيعمل web requests نيابة عن الـ users. الموقع بيشوف الـ proxy مش الـ user، فالـ proxy بيغيّر ال الـ sensor يقدر يشوفه." },
        { t: "offloading", n: "إنك تسيب كارت الـ network يحسب الـ checksums في hardware. capture متاخدة قبل ما الكارت يعملها بتوري checksums صفر باينة غلط بس مش غلط." },
        { t: "X-Forwarded-For", n: "HTTP header الـ proxy ممكن يضيفه. بيشيل address الـ client الحقيقي، فالـ server أو الـ log لسه يقدر يعرف مين طلب." },
        { t: "Metasploit", n: "framework مجاني بيتستخدم لاختبار exploits وتنفيذها. المهاجمين بيستخدموه كمان." },
        { t: "Meterpreter", n: "الـ payload بتاع Metasploit للتحكم عن بعد. لما يشتغل على ضحية بيدّي المهاجم console بأوامر كتير، عبر الـ network." },
        { t: "keylogger", n: "برنامج بيسجّل كل key بيتضغط، عشان يسرق passwords ورسايل." },
        { t: "phishing", n: "خداع شخص عشان يفتح file أو link خبيث، عادةً بـ email، فجهازه هو ال بيشغّل code المهاجم." },
        { t: "watering hole", n: "اختراق موقع الأهداف بتزوره أصلاً، وبعدين الاستنّي لحد ما يجوا. أصعب في الملاحظة من email مباشر." },
        { t: "covert channel", n: "طريقة مخفية لنقل داتا جوه protocol شكله عادي، زي داتا مخبّية جوه DNS queries." },
        { t: "backdoor", n: "مدخل متعمّد لـ system بيتجنّب الـ login العادي. المتسللين بيركّبوه عشان يرجعوا." },
        { t: "exfiltration", n: "نقل الداتا المسروقة برّه network الضحية للمهاجم." },
        { t: "payload", n: "الجزء من الهجوم ال بيعمل الضرر أو بيدّي التحكم، عكس الجزء ال بيدخّله الجهاز." },
        { t: "containment", n: "تحديد ال المتسلل يقدر يعمله، مثلاً بفصل الجهاز، قبل التنضيف الكامل. الـ short-term containment هو الخطوة السريعة الأولى." },
        { t: "remediation", n: "إصلاح المشكلة الأساسية بعد اختراق: شيل وصول المتسلل وقفل الثغرة." },
        { t: "VirusTotal", n: "خدمة مجانية بتفحص file أو hash ضد محركات antivirus كتير وبتوري النتايج وأول مرة اتشاف إمتى." },
        { t: "Team Cymru", n: "مجموعة بحث أمني غير ربحية. الـ Malware Hash Registry بتاعها بيخليك تفحص file hash لـ malware معروف بـ DNS." },
        { t: "APT1", n: "اسم Mandiant حطته لمجموعة ربطتها بوحدة عسكرية صينية. report 2013 بتاعها نشر indicators المدافعين يقدروا يحمّلوها في أدواتهم." },
        { t: "PulledPork", n: "أداة بتنزّل rule sets لـ Snort أو Suricata وبتطبّق ضبطك، فتحديثات الـ rules متكتبش فوق تغييراتك." },
        { t: "OSSEC", n: "host-based intrusion detection system. بتشتغل على كمبيوتر وبتراقب logs وfiles الجهاز ده، مش الـ network." },
        { t: "PF_RING", n: "kernel module في Linux بيسرّع packet capture عشان كذا process يشاركوا capture interface واحدة." },
        { t: "policy script", n: "script مكتوب بلغة Bro بتقول لـ Bro يسجّل أو يلاحظ إيه. بتضيف تغييراتك في الـ site file، مش في الـ scripts ال جاية معاه." },
        { t: "cron", n: "الـ scheduler بتاع Linux. بيشغّل أمر في مواعيد معينة، مثلاً تنضيف الـ disk كل ساعة." },
        { t: "UTC", n: "Coordinated Universal Time. وقت مرجعي واحد من غير توقيت صيفي. الـ sensors بتسجّل بيه عشان records من أماكن مختلفة تتظبط مع بعض." },
        { t: "NIC", n: "Network Interface Card. الـ hardware (أو الجهاز الافتراضي) ال بيوصّل الكمبيوتر بـ network." },
        { t: "tcpflow", n: "أداة بتعيد تجميع كل TCP stream من pcap في file لوحده، فتقرا المحادثة كنص." },
        { t: "three-way handshake", n: "الطريقة ال TCP بيفتح بيها connection: SYN وSYN-ACK وACK. لو أداة فوّتته، ممكن تفتكر داتا بعده حاجة غريبة." },
        { t: "pivot", n: "الانتقال من دليل للدليل التاني المرتبط بيه، مثلاً من alert لـ session data لنفس الـ address." }
    ];

    var BOOK = { l: 'Book: About the Author (No Starch Press, 2013)', u: 'https://nostarch.com/nsm' };
    var AUTHORS = [
        { t: 'Richard Bejtlich', i: 'RB',
          role: 'Chief Security Officer at Mandiant (as of the 2013 book)',
          bio: 'Began his security career in 1997 as a military intelligence officer at the Air Force Computer Emergency Response Team. Later worked in incident response and intrusion analysis at several companies, then as Director of Incident Response at General Electric, where he built and led the 40-member GE-CIRT. Graduate of Harvard University and the United States Air Force Academy. Earlier books: The Tao of Network Security Monitoring, Extrusion Detection, and Real Digital Forensics (as co-author).',
          later: 'Mandiant was acquired by FireEye in 2013, where he became Chief Security Strategist. Corelight\'s leadership page now lists him as Strategist and Author in Residence.',
          src: [BOOK, { l: 'Corelight leadership page', u: 'https://corelight.com/company/leadership' }] }
    ];

    var article = document.querySelector('.bs-article');
    if (!article || !document.createTreeWalker) return;

    var SKIP = { A: 1, SVG: 1, SCRIPT: 1, STYLE: 1, MARK: 1, H1: 1, H2: 1, H3: 1, H4: 1, SUP: 1, BUTTON: 1, TEXT: 1 };
    function skipped(node) {
        for (var el = node.parentNode; el && el !== article; el = el.parentNode) {
            if (SKIP[el.nodeName.toUpperCase()]) return true;
            if (el.classList && (el.classList.contains('bs-point-label') || el.classList.contains('bs-note-label') || el.classList.contains('bs-kicker'))) return true;
        }
        return false;
    }
    function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

    var sections = article.querySelectorAll('section');
    var used = {};
    var idc = 0;
    var data = {};

    Array.prototype.forEach.call(sections, function (sec) {
        var doneHere = {};
        NOTES.forEach(function (note) {
            var key = note.n;
            if (doneHere[key] || (used[key] || 0) >= 2) return;
            var re = new RegExp('(^|[^A-Za-z0-9])(' + esc(note.t) + ')(?![A-Za-z0-9])');
            var w = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT, null);
            var node;
            while ((node = w.nextNode())) {
                if (skipped(node)) continue;
                var m = re.exec(node.nodeValue);
                if (!m) continue;
                var start = m.index + m[1].length;
                var mid = node.splitText(start);
                mid.splitText(note.t.length);
                var mk = document.createElement('mark');
                mk.className = 'bn';
                mk.tabIndex = 0;
                var id = 'bn' + (++idc);
                mk.setAttribute('data-bn', id);
                mid.parentNode.replaceChild(mk, mid);
                mk.appendChild(mid);
                data[id] = note;
                doneHere[key] = 1;
                used[key] = (used[key] || 0) + 1;
                break;
            }
        });
    });


    var byline = document.querySelector('.bs-byline');
    if (byline) {
        AUTHORS.forEach(function (a) {
            var w = document.createTreeWalker(byline, NodeFilter.SHOW_TEXT, null), node;
            while ((node = w.nextNode())) {
                var idx = node.nodeValue.indexOf(a.t);
                if (idx < 0) continue;
                var mid = node.splitText(idx); mid.splitText(a.t.length);
                var mk = document.createElement('mark');
                mk.className = 'bn bn-author'; mk.tabIndex = 0;
                var id = 'bn' + (++idc);
                mk.setAttribute('data-bn', id);
                mid.parentNode.replaceChild(mk, mid); mk.appendChild(mid);
                data[id] = a;
                break;
            }
        });
    }

    // --- card ---
    var card = document.createElement('div');
    card.id = 'bn-card';
    card.setAttribute('role', 'tooltip');
    document.body.appendChild(card);
    var current = null, hideTimer = null;

    function place(mk) {
        var r = mk.getBoundingClientRect();
        var ar = article.getBoundingClientRect();
        var sx = window.pageXOffset, sy = window.pageYOffset;
        var vw = document.documentElement.clientWidth;
        var gutter = vw - ar.right;
        card.classList.remove('is-margin');
        if (gutter >= 300 && !mk.classList.contains('bn-author')) {
            card.classList.add('is-margin');
            card.style.width = Math.min(300, gutter - 40) + 'px';
            card.style.left = (ar.right + 28 + sx) + 'px';
            card.style.top = (r.top + sy - 8) + 'px';
        } else {
            var w = Math.min(mk.classList.contains('bn-author') ? 360 : 290, vw - 24);
            card.style.width = w + 'px';
            var left = Math.max(12, Math.min(r.left, vw - w - 12));
            card.style.left = (left + sx) + 'px';
            card.style.top = (r.bottom + sy + 8) + 'px';
            var h = card.offsetHeight;
            if (r.bottom + 8 + h > window.innerHeight && r.top - 8 - h > 0) {
                card.style.top = (r.top + sy - 8 - h) + 'px';
            }
        }
    }
    function show(mk) {
        clearTimeout(hideTimer);
        if (current && current !== mk) current.classList.remove('is-open');
        var note = data[mk.getAttribute('data-bn')];
        card.innerHTML = '';
        card.classList.toggle('is-author', !!note.bio);
        if (note.bio) {
            var top = document.createElement('div'); top.className = 'bn-person';
            var av = document.createElement('div'); av.className = 'bn-avatar'; av.setAttribute('aria-hidden', 'true'); if (note.photo) { var im = document.createElement('img'); im.src = note.photo; im.alt = ''; im.width = 44; im.height = 44; av.appendChild(im); av.classList.add('has-photo'); } else { av.textContent = note.i; }
            var who = document.createElement('div');
            var nm = document.createElement('div'); nm.className = 'bn-name'; nm.textContent = note.t;
            var rl = document.createElement('div'); rl.className = 'bn-role'; rl.textContent = note.role;
            who.appendChild(nm); who.appendChild(rl); top.appendChild(av); top.appendChild(who);
            var bd = document.createElement('div'); bd.className = 'bn-body'; bd.textContent = note.bio;
            card.appendChild(top); card.appendChild(bd);
            if (note.photo && note.credit) { var cr = document.createElement('div'); cr.className = 'bn-credit'; cr.textContent = note.credit; top.querySelector('.bn-role').parentNode.appendChild(cr); }
            if (note.later) { var lt = document.createElement('div'); lt.className = 'bn-later'; lt.textContent = note.later; card.appendChild(lt); }
            var sc = document.createElement('div'); sc.className = 'bn-src'; sc.appendChild(document.createTextNode('المصادر: '));
            note.src.forEach(function (x, k) {
                if (k) sc.appendChild(document.createTextNode(' \u00b7 '));
                var a = document.createElement('a'); a.href = x.u; a.target = '_blank'; a.rel = 'noopener'; a.textContent = x.l; sc.appendChild(a);
            });
            card.appendChild(sc);
            card.id = 'bn-card';
            mk.setAttribute('aria-describedby', 'bn-card');
            mk.classList.add('is-open');
            current = mk;
            place(mk);
            card.classList.add('is-visible');
            return;
        }
        var head = document.createElement('div'); head.className = 'bn-head';
        head.appendChild(document.createTextNode('ملاحظة \u00b7 '));
        var t = document.createElement('span'); t.className = 'bn-term'; t.textContent = mk.textContent; head.appendChild(t);
        var body = document.createElement('div'); body.className = 'bn-body'; rich(body, note.n);
        card.appendChild(head); card.appendChild(body);
                card.id = 'bn-card';
        mk.setAttribute('aria-describedby', 'bn-card');
        mk.classList.add('is-open');
        current = mk;
        place(mk);
        card.classList.add('is-visible');
    }
    function hide(now) {
        clearTimeout(hideTimer);
        hideTimer = setTimeout(function () {
            card.classList.remove('is-visible');
            if (current) { current.classList.remove('is-open'); current = null; }
        }, now ? 0 : 140);
    }

    document.addEventListener('mouseover', function (e) {
        var mk = e.target.closest && e.target.closest('mark.bn');
        if (mk) show(mk);
    });
    document.addEventListener('mouseout', function (e) {
        var mk = e.target.closest && e.target.closest('mark.bn');
        if (mk) hide();
    });
    card.addEventListener('mouseenter', function () { clearTimeout(hideTimer); });
    card.addEventListener('mouseleave', function () { hide(); });
    document.addEventListener('focusin', function (e) {
        var mk = e.target.closest && e.target.closest('mark.bn');
        if (mk) show(mk);
    });
    document.addEventListener('focusout', function (e) {
        if (e.target.closest && e.target.closest('mark.bn')) hide();
    });
    document.addEventListener('click', function (e) {
        var mk = e.target.closest && e.target.closest('mark.bn');
        if (!mk) return;
        if (current === mk && card.classList.contains('is-visible') && window.matchMedia('(hover: none)').matches) hide(true);
        else show(mk);
    });
    document.addEventListener('click', function (e) {
        if (!e.target.closest('mark.bn') && !e.target.closest('#bn-card')) hide(true);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(true); });
    window.addEventListener('resize', function () { if (current) place(current); });
})();
