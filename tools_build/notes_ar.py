import re, json
AR = {
'Tip-offs': 'تحذيرات بتيجي من ناس مش من tools: user لاحظ حاجة غريبة، أو الـ help desk، أو شريك، أو الشرطة.',
'virtual tap': 'في الـ cloud مينفعش توصّل جهاز في كابل، فبيستخدموا feature software بينسخ الـ traffic لـ sensor بتاعك.',
'enrichment': 'إضافة context مفيد للـ alert أوتوماتيك، زي مين صاحب الـ host أو هل الـ IP معروف إنه وحش.',
'deduplication': 'دمج النسخ المتكررة من نفس الـ alert في واحدة عشان الـ analyst يشوفها مرة واحدة.',
'network IDS': 'Intrusion Detection System. بيراقب traffic الـ network وبيطلّع alert على أنماط معروفة إنها خبيثة.',
'call detail records': 'سجلات شركة الاتصالات للمكالمات والرسايل (مين، امتى، قد إيه)، من غير المحتوى.',
'insider threat': 'خطر من ناس عندهم وصول شرعي أصلاً، زي موظف بيسيء استخدامه عمداً أو بالغلط.',
'constituency': 'كل الناس وكل الحاجات ال الـ SOC مسؤول عن الدفاع عنها: الـ users والـ sites والـ systems والداتا والـ networks. فكر فيها كـ "عملاء" الـ SOC وكل ال يملكوه. في SOC بتاع بنك هي موظفين البنك وفروعه وسيرفراته، مش الإنترنت كله.',
'CSIRT': 'Computer Security Incident Response Team. الاسم القديم لفريق شغله يستقبل بلاغات الـ incidents ويساعد في التعامل معاها ويشارك الدروس. الـ SOC بيستعير تلات اختبارات من التقليد ده.',
'fly-away response': 'إنك تبعت فريق response لمكان الأزمة يشتغل على المشكلة بنفسه، بدل ما تتعامل مع كل حاجة remote.',
'fusing': 'دمج intelligence من أكتر من مصدر (feeds وتقارير ونتايجك إنت) في صورة واحدة، عشان تشوف المهم بدل قوايم منفصلة.',
'tuning sensors': 'تعديل ال الـ sensors والـ detection rules بتبلّغ عنه عشان تقل الإنذارات الكدابة وتفضل تمسك الهجمات الحقيقية.',
'triage': 'فرز الـ alerts الداخلة بسرعة: حقيقي ولا لأ، خطير قد إيه، نبص على إيه الأول. نفس فكرة الـ triage في الطوارئ.',
'Ground truth': 'دليل مباشر على ال حصل فعلاً على جهاز، زي memory image أو disk artifacts. الـ alerts والـ tools بتبلّغ عن أحداث؛ الـ ground truth هو الحاجة نفسها.',
'ground truth': 'دليل مباشر على ال حصل فعلاً على جهاز، زي memory image أو disk artifacts. الـ alerts والـ tools بتبلّغ عن أحداث؛ الـ ground truth هو الحاجة نفسها.',
'EDR': 'Endpoint Detection and Response. agent على اللابتوبات والسيرفرات بيسجّل ال بيشتغل (processes وfiles وnetwork connections)، وبيطلّع alerts، وبيسمح للـ SOC يعزل الجهاز remote.',
'Left of hack': 'كل ال المهاجم بيعمله قبل ما يدخل: بيدوّر عليك، وبيبني أدواته، وبيعمل scanning. "الـ hack" هنا يعني لحظة الاختراق.',
'Right of hack': 'كل ال بعد ما المهاجم يثبّت قدمه: ياخد صلاحيات أكتر، يتحرك جوه، يجمع داتا، يسرقها، يعمل ضرر.',
'ATT&CK': 'كتالوج MITRE العام لسلوكيات المهاجمين الحقيقية (tactics وtechniques). بيدي الكل مفردات مشتركة، فتقدر تقول أنهي techniques الـ detections بتاعتك بتغطيها.',
'situational awareness': 'إنك تعرف إيه ال بيحصل حواليك، ومعناه إيه، ومن المحتمل يحصل إيه بعده. الكتاب مستعيرها من الطيارين: تشوف، تفهم، تتوقع.',
'baselines': 'سجل لشكل "الطبيعي" (مواعيد logon المعتادة، traffic معتاد) عشان أي نشاط غير عادي يبان.',
'asset count trap': 'عدّ الأجهزة بيحسّسك إنك بتنجز بس مبيقولكش أنهي واحد فيهم مهم. رتّب الـ assets حسب قد إيه الـ mission معتمدة عليها.',
'charter': 'وثيقة رسمية قصيرة، موقّعة من أعلى مسؤول تنفيذي، بتقول الـ SOC موجود ليه، وبيغطي إيه، ومسموح له يعمل إيه، وبيشتغل مع مين. ده مصدر صلاحية الـ SOC.',
'ISSO': 'Information System Security Officer. الشخص المسؤول عن أمن system معينة واحدة، عكس الـ SOC ال بيراقب كل ال في الـ scope.',
'CISO': 'Chief Information Security Officer. المدير التنفيذي ال بيملك استراتيجية الأمن والـ policy والـ risk للمؤسسة. هو بيحط القواعد؛ والـ SOC بيشغّل الدفاع real-time.',
'CIO': 'Chief Information Officer. المدير التنفيذي المسؤول عن الـ IT. كتير من الـ SOCs بتتبع الـ CIO أو الـ CISO.',
'tiering': 'تقسيم الـ analysts لمستويات. Tier 1 بيعمل triage للـ alerts، وtier 2 بيحقق، وtier 3 بيتعامل مع أصعب الحالات والـ hunting. بيدي سلم وظيفي واضح بس بيضيف handoffs الـ context بيضيع فيها.',
'tierless': 'مفيش مستويات ثابتة: كل analyst بيملك الـ alert من أولها لآخرها. بيحافظ على الـ context مع بعض، بس محتاج staff قوي وplaybooks حقيقية وطريقة توزع الحمل.',
'managed security service providers': 'MSSPs. شركات من بره بتشغّل جزء أو كل الـ monitoring بتاعك مقابل فلوس. ممكن تعمل الشغل، بس إنت اللي فاضل مسؤول عن النتيجة.',
'follow-the-sun': 'توزيع الـ staffing عبر time zones، فالفريق ال عنده النهار هو ال بيغطي الـ shift. بيدي تغطية 24 ساعة من غير ما حد يشتغل ليل.',
'T-shaped': 'معرفة واسعة في الـ IT والـ security (أعلى حرف T) مع عمق حقيقي في مجال واحد (الساق).',
'true-positive ratio': 'من كل الـ alerts ال detection بتطلّعها، النسبة ال كانت خبيثة فعلاً. نسبة قليلة معناها noise كتير على الـ analysts.',
'patient zero': 'أول جهاز أو حساب المهاجم اخترقه. لما تلاقيه بتعرف دخل إزاي.',
'kill chain': 'موديل بيقسم الاختراق لمراحل مرتبة، من البحث والـ delivery لحد الوصول للهدف. لو وقفت أي مرحلة، السلسلة بتتكسر.',
'Operational technology': 'OT. systems بتتحكم في معدات فيزيائية زي ماكينات المصانع والكهرباء والمياه. السلامة والـ uptime أهم من الـ IT العادي.',
'indicators': 'دلايل تقنية بتشاور على هجوم: عنوان IP، domain، file hash. بيتسموا كمان IOCs (indicators of compromise).',
'Diamond Model': 'طريقة تصف بيها اختراق بأربع أجزاء مترابطة: المهاجم، والـ capability بتاعته، والـ infrastructure بتاعته، والضحية. بتعمل pivot من جزء لتاني عشان تلاقي الباقي.',
'TIP': 'Threat Intelligence Platform. برنامج بيجمع ويخزّن ويشارك الـ threat intelligence في مكان واحد.',
'Attribution': 'معرفة مين ورا الهجوم. الكتاب بيقول مش محتاج يقين كامل؛ ربط النشاط بـ "نفس المجموعة من قبل" مفيد لوحده.',
'attribution': 'معرفة مين ورا الهجوم. الكتاب بيقول مش محتاج يقين كامل؛ ربط النشاط بـ "نفس المجموعة من قبل" مفيد لوحده.',
'Flow data': 'ملخص لاتصالات الـ network (مين كلّم مين، امتى، قد إيه) من غير المحتوى. زي فاتورة التليفون مش تسجيل المكالمة.',
'layer seven metadata': 'تفاصيل من الـ application layer: أنهي موقع، أنهي اسم DNS، أنهي اسم ملف. بتقولك اتعمل إيه، مش بس مين اتصل.',
'full PCAP': 'Full packet capture: نسخة كاملة من كل traffic الـ network. بتسمحلك تعيد تشغيل كل حاجة، بس بتاخد storage ضخم على الـ links المزدحمة.',
'zero trust': 'تصميم مفيهوش حاجة بتتصدّق بس عشان جوه الـ network. كل user وجهاز بيتفحص كل مرة، فـ identity logs بتبقى مهمة جداً.',
'command-and-control': 'C2. القناة ال المهاجم بيدّي بيها أوامر للـ malware على جهاز مخترق وبياخد منها داتا.',
'lateral movement': 'المهاجم بيتحرك من أول جهاز اخترقه لأجهزة تانية في الـ network وهو بيدوّر على وصول أكتر.',
'exfiltration': 'سرقة داتا برّه الـ network.',
'honeytokens': 'credentials أو ملفات أو سجلات مزيفة متحطة كطُعم. مفيش user حقيقي المفروض يلمسها، فأي استخدام ليها alert قوي.',
'behaviour-based': 'detection بيطلّع إنذار على أفعال مشبوهة (مثلاً مستند بيشغّل PowerShell). ممكن يمسك هجمات جديدة. عكسه knowledge-based detection ال بيطابق حاجات معروفة إنها وحشة.',
'SIEM': 'Security Information and Event Management. النظام المركزي ال بيجمع logs من كل مكان، ويسمحلك تدوّر فيها، ويطلّع alerts. Splunk مثال.',
'UEBA': 'User and Entity Behaviour Analytics. بيتعلم الطبيعي لكل user أو جهاز وبيعلّم على الانحراف.',
'SOAR': 'Security Orchestration, Automation and Response. بيشغّل الخطوات المتكررة بدالك (دوّر على IP، افتح ticket، اعمل block لـ host) بربط أدواتك ببعض.',
'swivel': 'اختصار "swivel chair": تلف بين consoles كتير وتعيد كتابة نفس الداتا في كل واحدة. الاستراتيجية هي إنك تشيل ده.',
'enclave': 'جزء منفصل ومحمي من الـ network. أدوات الـ SOC نفسه بتعيش في واحدة عشان مهاجم اخترق الشركة ميوصلهاش بسهولة.',
'medians and percentiles': 'الـ median هو القيمة ال في النص، فقيمة شاذة ضخمة مبتشوّهوش زي ما بتشوّه المتوسط. والـ percentile (زي التسعين) بيقول "90% من الحالات كانت بالسرعة دي أو أسرع".',
'Threat hunting': 'تدوّر استباقياً في داتاك على مهاجم لسه مطلعش أي alert، وإنت بادئ من فكرة ("لو هو هنا، شكله هيبقى إيه؟").',
'hypothesis-driven': 'تبدأ من تخمين محدد تقدر تختبره بالداتا، بدل ما تتصفح logs وتتمنى تلاحظ حاجة.',
'Red teaming': 'فريق بيلعب دور المهاجم بـ techniques حقيقية عشان يختبر ناسك وـ process وأدواتك.',
'Purple teaming': 'الـ red والـ blue بيشتغلوا سوا: المهاجم بيشغّل technique، والمدافعين بيشوفوا اتكشفت ولا لأ، وبيصلّحوا الفجوة على طول.',
'Breach and attack simulation': 'BAS. برنامج بيشغّل techniques هجوم معروفة أوتوماتيك ضد دفاعاتك، مرة ورا مرة، عشان يقيس ال بيتمسك.',
'Deception': 'زرع assets وداتا مزيفة، فالمهاجم ال يلمسها يكشف نفسه.',
'Tabletop exercises': 'تمرين بالنقاش: الفريق بيمشي على incident متألف ويقرر مين بيعمل إيه. من غير ما يتلمس أي system.',
'playbooks': 'أدلة خطوة بخطوة للتعامل مع نوع incident أو alert معين، فالـ response بتبقى متسقة مهما كان مين في الـ shift.',
'SOPs': 'Standard Operating Procedures. خطوات روتينية مكتوبة لمهام بتتكرر.',
'concept of operations': 'وثيقة بتوصف الـ SOC هيشتغل إزاي يوم بيوم: الـ services والأدوار والـ shifts وتعامله مع غيره.',
'dispositions': 'بيحدد النتيجة النهائية للـ alert، مثلاً true positive أو false positive أو benign، وبيسجلها.',
}
def build():
    src = open('/tmp/repo/book-notes.js', encoding='utf-8').read()
    a = src.index('var NOTES = [')
    e = src.index('\n    ];', a) + len('\n    ];')
    ts = re.findall(r"\{ t: '(.*?)', n:", src[a:e])
    missing = [t for t in ts if t not in AR]
    assert not missing, missing
    items = ',\n        '.join('{ t: %s, n: %s }' % (json.dumps(t, ensure_ascii=False), json.dumps(AR[t], ensure_ascii=False)) for t in ts)
    new = 'var NOTES = [\n        ' + items + '\n    ];'
    out = src[:a] + new + src[e:]
    out = out.replace("'Note \\u00b7 '", "'ملاحظة \\u00b7 '").replace("'Sources: '", "'المصادر: '")
    open('/tmp/repo/book-notes-ar.js', 'w', encoding='utf-8').write(out)
    print(len(ts), 'notes')
build()
