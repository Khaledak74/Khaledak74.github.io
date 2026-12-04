/* Margin notes for book summary pages.
   Wraps the first mention of a term in each section with a soft highlight
   and shows a note card on hover, focus or tap. Notes live in NOTES below. */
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
    // t = text to find (case-sensitive), n = explanation, c = optional "double-check" flag
    var NOTES = [
        { t: "constituency", n: "كل الناس وكل الحاجات ال الـ SOC مسؤول عن الدفاع عنها: الـ users والـ sites والـ systems والداتا والـ networks. فكر فيها كـ \"عملاء\" الـ SOC وكل ال يملكوه. في SOC بتاع بنك هي موظفين البنك وفروعه وسيرفراته، مش الإنترنت كله." },
        { t: "CSIRT", n: "Computer Security Incident Response Team. الاسم القديم لفريق شغله يستقبل بلاغات الـ incidents ويساعد في التعامل معاها ويشارك الدروس. الـ SOC بيستعير تلات اختبارات من التقليد ده." },
        { t: "fly-away response", n: "إنك تبعت فريق response لمكان الأزمة يشتغل على المشكلة بنفسه، بدل ما تتعامل مع كل حاجة remote." },
        { t: "fusing", n: "دمج intelligence من أكتر من مصدر (feeds وتقارير ونتايجك إنت) في صورة واحدة، عشان تشوف المهم بدل قوايم منفصلة." },
        { t: "tuning sensors", n: "تعديل ال الـ sensors والـ detection rules بتبلّغ عنه عشان تقل الإنذارات الكدابة وتفضل تمسك الهجمات الحقيقية." },
        { t: "triage", n: "فرز الـ alerts الداخلة بسرعة: حقيقي ولا لأ، خطير قد إيه، نبص على إيه الأول. نفس فكرة الـ triage في الطوارئ." },
        { t: "Ground truth", n: "دليل مباشر على ال حصل فعلاً على جهاز، زي memory image أو disk artifacts. الـ alerts والـ tools بتبلّغ عن أحداث؛ الـ ground truth هو الحاجة نفسها." },
        { t: "ground truth", n: "دليل مباشر على ال حصل فعلاً على جهاز، زي memory image أو disk artifacts. الـ alerts والـ tools بتبلّغ عن أحداث؛ الـ ground truth هو الحاجة نفسها." },
        { t: "EDR", n: "Endpoint Detection and Response. agent على اللابتوبات والسيرفرات بيسجّل ال بيشتغل (processes وfiles وnetwork connections)، وبيطلّع alerts، وبيسمح للـ SOC يعزل الجهاز remote." },
        { t: "Left of hack", n: "كل ال المهاجم بيعمله قبل ما يدخل: بيدوّر عليك، وبيبني أدواته، وبيعمل scanning. \"الـ hack\" هنا يعني لحظة الاختراق." },
        { t: "Right of hack", n: "كل ال بعد ما المهاجم يثبّت قدمه: ياخد صلاحيات أكتر، يتحرك جوه، يجمع داتا، يسرقها، يعمل ضرر." },
        { t: "ATT&CK", n: "كتالوج MITRE العام لسلوكيات المهاجمين الحقيقية (tactics وtechniques). بيدي الكل مفردات مشتركة، فتقدر تقول أنهي techniques الـ detections بتاعتك بتغطيها." },
        { t: "situational awareness", n: "إنك تعرف إيه ال بيحصل حواليك، ومعناه إيه، ومن المحتمل يحصل إيه بعده. الكتاب مستعيرها من الطيارين: تشوف، تفهم، تتوقع." },
        { t: "baselines", n: "سجل لشكل \"الطبيعي\" (مواعيد logon المعتادة، traffic معتاد) عشان أي نشاط غير عادي يبان." },
        { t: "asset count trap", n: "عدّ الأجهزة بيحسّسك إنك بتنجز بس مبيقولكش أنهي واحد فيهم مهم. رتّب الـ assets حسب قد إيه الـ mission معتمدة عليها." },
        { t: "charter", n: "وثيقة رسمية قصيرة، موقّعة من أعلى مسؤول تنفيذي، بتقول الـ SOC موجود ليه، وبيغطي إيه، ومسموح له يعمل إيه، وبيشتغل مع مين. ده مصدر صلاحية الـ SOC." },
        { t: "ISSO", n: "Information System Security Officer. الشخص المسؤول عن أمن system معينة واحدة، عكس الـ SOC ال بيراقب كل ال في الـ scope." },
        { t: "CISO", n: "Chief Information Security Officer. المدير التنفيذي ال بيملك استراتيجية الأمن والـ policy والـ risk للمؤسسة. هو بيحط القواعد؛ والـ SOC بيشغّل الدفاع real-time." },
        { t: "CIO", n: "Chief Information Officer. المدير التنفيذي المسؤول عن الـ IT. كتير من الـ SOCs بتتبع الـ CIO أو الـ CISO." },
        { t: "tiering", n: "تقسيم الـ analysts لمستويات. Tier 1 بيعمل triage للـ alerts، وtier 2 بيحقق، وtier 3 بيتعامل مع أصعب الحالات والـ hunting. بيدي سلم وظيفي واضح بس بيضيف handoffs الـ context بيضيع فيها." },
        { t: "tierless", n: "مفيش مستويات ثابتة: كل analyst بيملك الـ alert من أولها لآخرها. بيحافظ على الـ context مع بعض، بس محتاج staff قوي وplaybooks حقيقية وطريقة توزع الحمل." },
        { t: "managed security service providers", n: "MSSPs. شركات من بره بتشغّل جزء أو كل الـ monitoring بتاعك مقابل فلوس. ممكن تعمل الشغل، بس إنت اللي فاضل مسؤول عن النتيجة." },
        { t: "follow-the-sun", n: "توزيع الـ staffing عبر time zones، فالفريق ال عنده النهار هو ال بيغطي الـ shift. بيدي تغطية 24 ساعة من غير ما حد يشتغل ليل." },
        { t: "T-shaped", n: "معرفة واسعة في الـ IT والـ security (أعلى حرف T) مع عمق حقيقي في مجال واحد (الساق)." },
        { t: "true-positive ratio", n: "من كل الـ alerts ال detection بتطلّعها، النسبة ال كانت خبيثة فعلاً. نسبة قليلة معناها noise كتير على الـ analysts." },
        { t: "patient zero", n: "أول جهاز أو حساب المهاجم اخترقه. لما تلاقيه بتعرف دخل إزاي." },
        { t: "kill chain", n: "موديل بيقسم الاختراق لمراحل مرتبة، من البحث والـ delivery لحد الوصول للهدف. لو وقفت أي مرحلة، السلسلة بتتكسر." },
        { t: "Operational technology", n: "OT. systems بتتحكم في معدات فيزيائية زي ماكينات المصانع والكهرباء والمياه. السلامة والـ uptime أهم من الـ IT العادي." },
        { t: "indicators", n: "دلايل تقنية بتشاور على هجوم: عنوان IP، domain، file hash. بيتسموا كمان IOCs (indicators of compromise)." },
        { t: "Diamond Model", n: "طريقة تصف بيها اختراق بأربع أجزاء مترابطة: المهاجم، والـ capability بتاعته، والـ infrastructure بتاعته، والضحية. بتعمل pivot من جزء لتاني عشان تلاقي الباقي." },
        { t: "TIP", n: "Threat Intelligence Platform. برنامج بيجمع ويخزّن ويشارك الـ threat intelligence في مكان واحد." },
        { t: "Attribution", n: "معرفة مين ورا الهجوم. الكتاب بيقول مش محتاج يقين كامل؛ ربط النشاط بـ \"نفس المجموعة من قبل\" مفيد لوحده." },
        { t: "attribution", n: "معرفة مين ورا الهجوم. الكتاب بيقول مش محتاج يقين كامل؛ ربط النشاط بـ \"نفس المجموعة من قبل\" مفيد لوحده." },
        { t: "Flow data", n: "ملخص لاتصالات الـ network (مين كلّم مين، امتى، قد إيه) من غير المحتوى. زي فاتورة التليفون مش تسجيل المكالمة." },
        { t: "layer seven metadata", n: "تفاصيل من الـ application layer: أنهي موقع، أنهي اسم DNS، أنهي اسم ملف. بتقولك اتعمل إيه، مش بس مين اتصل." },
        { t: "full PCAP", n: "Full packet capture: نسخة كاملة من كل traffic الـ network. بتسمحلك تعيد تشغيل كل حاجة، بس بتاخد storage ضخم على الـ links المزدحمة." },
        { t: "zero trust", n: "تصميم مفيهوش حاجة بتتصدّق بس عشان جوه الـ network. كل user وجهاز بيتفحص كل مرة، فـ identity logs بتبقى مهمة جداً." },
        { t: "command-and-control", n: "C2. القناة ال المهاجم بيدّي بيها أوامر للـ malware على جهاز مخترق وبياخد منها داتا." },
        { t: "lateral movement", n: "المهاجم بيتحرك من أول جهاز اخترقه لأجهزة تانية في الـ network وهو بيدوّر على وصول أكتر." },
        { t: "exfiltration", n: "سرقة داتا برّه الـ network." },
        { t: "honeytokens", n: "credentials أو ملفات أو سجلات مزيفة متحطة كطُعم. مفيش user حقيقي المفروض يلمسها، فأي استخدام ليها alert قوي." },
        { t: "behaviour-based", n: "detection بيطلّع إنذار على أفعال مشبوهة (مثلاً مستند بيشغّل PowerShell). ممكن يمسك هجمات جديدة. عكسه knowledge-based detection ال بيطابق حاجات معروفة إنها وحشة." },
        { t: "SIEM", n: "Security Information and Event Management. النظام المركزي ال بيجمع logs من كل مكان، ويسمحلك تدوّر فيها، ويطلّع alerts. Splunk مثال." },
        { t: "UEBA", n: "User and Entity Behaviour Analytics. بيتعلم الطبيعي لكل user أو جهاز وبيعلّم على الانحراف." },
        { t: "SOAR", n: "Security Orchestration, Automation and Response. بيشغّل الخطوات المتكررة بدالك (دوّر على IP، افتح ticket، اعمل block لـ host) بربط أدواتك ببعض." },
        { t: "swivel", n: "اختصار \"swivel chair\": تلف بين consoles كتير وتعيد كتابة نفس الداتا في كل واحدة. الاستراتيجية هي إنك تشيل ده." },
        { t: "enclave", n: "جزء منفصل ومحمي من الـ network. أدوات الـ SOC نفسه بتعيش في واحدة عشان مهاجم اخترق الشركة ميوصلهاش بسهولة." },
        { t: "medians and percentiles", n: "الـ median هو القيمة ال في النص، فقيمة شاذة ضخمة مبتشوّهوش زي ما بتشوّه المتوسط. والـ percentile (زي التسعين) بيقول \"90% من الحالات كانت بالسرعة دي أو أسرع\"." },
        { t: "Threat hunting", n: "تدوّر استباقياً في داتاك على مهاجم لسه مطلعش أي alert، وإنت بادئ من فكرة (\"لو هو هنا، شكله هيبقى إيه؟\")." },
        { t: "hypothesis-driven", n: "تبدأ من تخمين محدد تقدر تختبره بالداتا، بدل ما تتصفح logs وتتمنى تلاحظ حاجة." },
        { t: "Red teaming", n: "فريق بيلعب دور المهاجم بـ techniques حقيقية عشان يختبر ناسك وـ process وأدواتك." },
        { t: "Purple teaming", n: "الـ red والـ blue بيشتغلوا سوا: المهاجم بيشغّل technique، والمدافعين بيشوفوا اتكشفت ولا لأ، وبيصلّحوا الفجوة على طول." },
        { t: "Breach and attack simulation", n: "BAS. برنامج بيشغّل techniques هجوم معروفة أوتوماتيك ضد دفاعاتك، مرة ورا مرة، عشان يقيس ال بيتمسك." },
        { t: "Deception", n: "زرع assets وداتا مزيفة، فالمهاجم ال يلمسها يكشف نفسه." },
        { t: "Tabletop exercises", n: "تمرين بالنقاش: الفريق بيمشي على incident متألف ويقرر مين بيعمل إيه. من غير ما يتلمس أي system." },
        { t: "playbooks", n: "أدلة خطوة بخطوة للتعامل مع نوع incident أو alert معين، فالـ response بتبقى متسقة مهما كان مين في الـ shift." },
        { t: "SOPs", n: "Standard Operating Procedures. خطوات روتينية مكتوبة لمهام بتتكرر." },
        { t: "concept of operations", n: "وثيقة بتوصف الـ SOC هيشتغل إزاي يوم بيوم: الـ services والأدوار والـ shifts وتعامله مع غيره." },
        { t: "dispositions", n: "بيحدد النتيجة النهائية للـ alert، مثلاً true positive أو false positive أو benign، وبيسجلها." },
        { t: "Tip-offs", n: "تحذيرات بتيجي من ناس مش من tools: user لاحظ حاجة غريبة، أو الـ help desk، أو شريك، أو الشرطة." },
        { t: "virtual tap", n: "في الـ cloud مينفعش توصّل جهاز في كابل، فبيستخدموا feature software بينسخ الـ traffic لـ sensor بتاعك." },
        { t: "enrichment", n: "إضافة context مفيد للـ alert أوتوماتيك، زي مين صاحب الـ host أو هل الـ IP معروف إنه وحش." },
        { t: "deduplication", n: "دمج النسخ المتكررة من نفس الـ alert في واحدة عشان الـ analyst يشوفها مرة واحدة." },
        { t: "network IDS", n: "Intrusion Detection System. بيراقب traffic الـ network وبيطلّع alert على أنماط معروفة إنها خبيثة." },
        { t: "call detail records", n: "سجلات شركة الاتصالات للمكالمات والرسايل (مين، امتى، قد إيه)، من غير المحتوى." },
        { t: "insider threat", n: "خطر من ناس عندهم وصول شرعي أصلاً، زي موظف بيسيء استخدامه عمداً أو بالغلط." }
    ];


    // Author cards. Facts come from the book's own "About the Authors" page (2022)
    // and the public profiles listed in src. Nothing else is added.
    var BOOK = { l: 'Book: About the Authors (MITRE, 2022)', u: 'https://www.mitre.org/sites/default/files/2022-04/11-strategies-of-a-world-class-cybersecurity-operations-center.pdf' };
    var AUTHORS = [
        { t: 'Kathryn Knerler', photo: 'data:image/jpeg;base64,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', i: 'KK',
          role: 'Cybersecurity architect, MITRE Labs (as of the 2022 book)',
          bio: 'Decades in cybersecurity: cyber analysis, incident response and network security architecture. Specialises in cyber threat intelligence and in advising executives on threat defence strategy. Before MITRE she went from incident responder to Program Director of the Computer Incident Advisory Capability (CIAC) at Lawrence Livermore National Laboratory. Holds a B.S. in Electrical Engineering, an M.S. in Cybersecurity and an MBA.',
          later: 'Later served as the Intelligence Community Chief Information Security Officer at ODNI (per a Potomac Officers Club speaker bio).',
          src: [BOOK, { l: 'Potomac Officers Club bio', u: 'https://www.potomacofficersclub.com/speakers/kathryn-knerler/' }] },
        { t: 'Ingrid Parker', photo: 'data:image/jpeg;base64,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', i: 'IP',
          role: 'Chief Engineer, Homeland Security Enterprise Division, MITRE (as of the 2022 book)',
          bio: 'Roles from hands-on analysis up to working with the CISOs of large federal agencies. Before MITRE she was a malware, forensic and cyber threat intelligence analyst at Northrop Grumman, and served in the U.S. Army as a systems administrator and network engineer. Holds a B.F.A. in Graphic Design and an M.A. in Information Management.',
          later: 'Her SANS profile lists her at Red Canary, working in threat intelligence and hunting.',
          src: [BOOK, { l: 'SANS profile', u: 'https://www.sans.org/profiles/ingrid-parker' }] },
        { t: 'Carson Zimmerman', photo: 'data:image/jpeg;base64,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', i: 'CZ',
          role: 'Leads an investigations team at Microsoft (as of the 2022 book)',
          bio: 'Nearly 20 years in cybersecurity as of 2022. At Microsoft he led a team defending the M365 platform. Before that he was at MITRE, specialising in SOC architecture, consulting and engineering, starting as a tier 1 SOC analyst. Author of the first edition, Ten Strategies of a World-Class Cybersecurity Operations Center. Holds a B.S. in Computer Engineering and an M.S. in Information Systems.',
          later: 'His SANS profile lists him as Chief Architect of Microsoft\'s Security Operations Center.',
          src: [BOOK, { l: 'SANS profile', u: 'https://www.sans.org/profiles/carson-zimmerman' }] }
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
            if (note.photo) { var cr = document.createElement('div'); cr.className = 'bn-credit'; cr.textContent = 'Photo: SANS Blue Team Summit 2023 (Blueprint Live)'; top.querySelector('.bn-role').parentNode.appendChild(cr); }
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
