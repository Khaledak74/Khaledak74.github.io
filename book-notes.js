/* Margin notes for book summary pages.
   Wraps the first mention of a term in each section with a soft highlight
   and shows a note card on hover, focus or tap. Notes live in NOTES below. */
(function () {
    'use strict';
    // t = text to find (case-sensitive), n = explanation, c = optional "double-check" flag
    var NOTES = [
        { t: 'constituency', n: 'Everyone and everything the SOC is responsible for defending: its users, sites, systems, data and networks. Think of it as the SOC\'s "customers" plus all the stuff they own. For a bank SOC it is the bank\'s staff, branches and servers, not the whole internet.' },
        { t: 'CSIRT', n: 'Computer Security Incident Response Team. The older name for a team whose job is to receive incident reports, help handle them and share the lessons. A SOC borrows its three tests from this tradition.' },
        { t: 'fly-away response', n: 'Sending a response team to the affected site to work on the problem in person, instead of handling everything remotely.' },
        { t: 'fusing', n: 'Combining intelligence from several sources (feeds, reports, your own findings) into one picture, so you see what matters instead of separate lists.' },
        { t: 'tuning sensors', n: 'Adjusting what the sensors and detection rules report so you get fewer false alarms and still catch real attacks.' },
        { t: 'triage', n: 'Quickly sorting incoming alerts: is it real, how bad is it, what do we look at first. Same idea as triage in an emergency room.' },
        { t: 'Ground truth', n: 'Direct evidence of what really happened on a machine, such as a memory image or disk artifacts. Alerts and tools report on events; ground truth is the thing itself.' },
        { t: 'ground truth', n: 'Direct evidence of what really happened on a machine, such as a memory image or disk artifacts. Alerts and tools report on events; ground truth is the thing itself.' },
        { t: 'EDR', n: 'Endpoint Detection and Response. An agent on laptops and servers that records what runs (processes, files, network connections), raises alerts, and lets the SOC isolate the machine remotely.' },
        { t: 'Left of hack', n: 'Everything the attacker does before they get in: researching you, building tools, scanning. "Hack" here means the moment of break-in.' },
        { t: 'Right of hack', n: 'Everything after the attacker has a foothold: gaining more privileges, moving around, collecting data, stealing it, causing damage.' },
        { t: 'ATT&CK', n: 'MITRE\'s public catalogue of real attacker behaviours (tactics and techniques). It gives everyone one shared vocabulary, so you can say which techniques your detections cover.' },
        { t: 'situational awareness', n: 'Knowing what is happening around you, what it means, and what will probably happen next. The book borrows it from pilots: see, understand, predict.' },
        { t: 'baselines', n: 'A record of what "normal" looks like (usual logon times, usual traffic) so that unusual activity stands out.' },
        { t: 'asset count trap', n: 'Counting devices feels productive but tells you nothing about which ones matter. Rank assets by how much the mission depends on them instead.' },
        { t: 'charter', n: 'A short formal document, signed by the top executive, that says what the SOC is for, what it covers, what it is allowed to do, and who it works with. It is where the SOC\'s authority comes from.' },
        { t: 'ISSO', n: 'Information System Security Officer. The person responsible for the security of one specific system, as opposed to the SOC, which watches everything in scope.' },
        { t: 'CISO', n: 'Chief Information Security Officer. The executive who owns security strategy, policy and risk for the organisation. Sets the rules; the SOC runs the real-time defence.' },
        { t: 'CIO', n: 'Chief Information Officer. The executive in charge of IT. Many SOCs report to the CIO or the CISO.' },
        { t: 'tiering', n: 'Splitting analysts into levels. Tier 1 triages alerts, tier 2 investigates, tier 3 handles the hardest cases and hunting. Gives a clear career ladder but adds handoffs where context gets lost.' },
        { t: 'tierless', n: 'No fixed levels: each analyst owns an alert from start to finish. Keeps context together, but needs strong staff, real playbooks and a way to balance workload.' },
        { t: 'managed security service providers', n: 'MSSPs. Outside companies that run some or all of your monitoring for a fee. They can do the work, but you stay accountable for the result.' },
        { t: 'follow-the-sun', n: 'Staffing across time zones so the team whose daytime it is covers the shift. Gives 24-hour coverage without anyone working nights.' },
        { t: 'T-shaped', n: 'Broad knowledge across IT and security (the top of the T) plus real depth in one area (the stem).' },
        { t: 'true-positive ratio', n: 'Of all the alerts a detection raises, the share that were genuinely malicious. A low ratio means lots of noise for analysts.' },
        { t: 'patient zero', n: 'The first machine or account the attacker compromised. Finding it tells you how they got in.' },
        { t: 'kill chain', n: 'A model that breaks an intrusion into ordered stages, from research and delivery to reaching the goal. Stopping any stage breaks the chain.' },
        { t: 'Operational technology', n: 'OT. Systems that control physical equipment such as factory machines, power and water. Safety and uptime matter more than in normal IT.' },
        { t: 'indicators', n: 'Technical clues that point to an attack: an IP address, a domain, a file hash. Also called IOCs (indicators of compromise).' },
        { t: 'Diamond Model', n: 'A way to describe an intrusion by four linked parts: the adversary, their capability, their infrastructure and the victim. Pivot from one part to find the others.' },
        { t: 'TIP', n: 'Threat Intelligence Platform. Software that collects, stores and shares threat intelligence in one place.' },
        { t: 'Attribution', n: 'Working out who is behind an attack. The book says you do not need full certainty; linking activity to "the same group as before" is already useful.' },
        { t: 'attribution', n: 'Working out who is behind an attack. The book says you do not need full certainty; linking activity to "the same group as before" is already useful.' },
        { t: 'Flow data', n: 'A summary of network connections (who talked to whom, when, how much) without the contents. Like a phone bill rather than a recording.' },
        { t: 'layer seven metadata', n: 'Details from the application layer: which website, which DNS name, which file name. Tells you what was done, not only who connected.' },
        { t: 'full PCAP', n: 'Full packet capture: a complete copy of all network traffic. Lets you replay everything, but takes huge storage on busy links.' },
        { t: 'zero trust', n: 'A design where nothing is trusted just because it is inside the network. Every user and device is checked each time, so identity logs become very important.' },
        { t: 'command-and-control', n: 'C2. The channel an attacker uses to give orders to malware on a compromised machine and receive data back.' },
        { t: 'lateral movement', n: 'The attacker moving from the first compromised machine to others in the network, looking for more access.' },
        { t: 'exfiltration', n: 'Stealing data out of the network.' },
        { t: 'honeytokens', n: 'Fake credentials, files or records planted as bait. No real user should touch them, so any use is a strong alert.' },
        { t: 'behaviour-based', n: 'Detection that flags suspicious actions (for example a document spawning PowerShell). It can catch new attacks. The opposite is knowledge-based detection, which matches things already known to be bad.' },
        { t: 'SIEM', n: 'Security Information and Event Management. The central system that collects logs from everywhere, lets you search them and raises alerts. Splunk is an example.' },
        { t: 'UEBA', n: 'User and Entity Behaviour Analytics. Learns what normal looks like for each user or device and flags deviations.' },
        { t: 'SOAR', n: 'Security Orchestration, Automation and Response. Runs the repetitive steps for you (look up an IP, open a ticket, block a host) by linking your tools together.' },
        { t: 'swivel', n: 'Short for "swivel chair": turning between many consoles and retyping the same data in each. The strategy is to remove that.' },
        { t: 'enclave', n: 'A separated, protected part of the network. The SOC\'s own tools live in one so an attacker who breaches the company cannot easily reach them.' },
        { t: 'medians and percentiles', n: 'Median is the middle value, so one huge outlier does not distort it the way it distorts an average. A percentile (like the 90th) says "90% of cases were this fast or faster".' },
        { t: 'Threat hunting', n: 'Proactively searching your data for an attacker who has not triggered any alert, starting from an idea ("if they are here, what would it look like?").' },
        { t: 'hypothesis-driven', n: 'Starting from a specific guess you can test with data, rather than browsing logs and hoping to spot something.' },
        { t: 'Red teaming', n: 'A team that plays the attacker with real techniques to test your people, process and tools.' },
        { t: 'Purple teaming', n: 'Red and blue teams working together: the attacker runs a technique, the defenders check whether it was detected, and fix the gap straight away.' },
        { t: 'Breach and attack simulation', n: 'BAS. Software that automatically runs known attack techniques against your defences, again and again, to measure what is caught.' },
        { t: 'Deception', n: 'Planting fake assets and data so that an attacker who touches them reveals themselves.' },
        { t: 'Tabletop exercises', n: 'A discussion-based drill: the team talks through a made-up incident and decides who does what. No systems are touched.' },
        { t: 'playbooks', n: 'Step-by-step guides for handling a specific type of incident or alert, so the response is consistent no matter who is on shift.' },
        { t: 'SOPs', n: 'Standard Operating Procedures. Written routine steps for recurring tasks.' },
        { t: 'concept of operations', n: 'A document describing how the SOC will work day to day: services, roles, shifts, and how it interacts with others.' },
        { t: 'dispositions', n: 'Decides the final outcome of an alert, for example true positive, false positive or benign, and records it.' },
        { t: 'Tip-offs', n: 'Warnings that arrive from people instead of tools: a user who noticed something odd, the help desk, a partner or the police.' },
        { t: 'virtual tap', n: 'In the cloud you cannot plug a device into a cable, so a software feature copies the traffic to your sensor instead.' },
        { t: 'enrichment', n: 'Adding useful context to an alert automatically, such as who owns the host or whether the IP is known to be bad.' },
        { t: 'deduplication', n: 'Merging repeated copies of the same alert into one so the analyst sees it once.' },
        { t: 'network IDS', n: 'Intrusion Detection System. Watches network traffic and alerts on patterns known to be malicious.' },
        { t: 'call detail records', n: 'Phone company logs of calls and messages (who, when, how long), not the content.' },
        { t: 'insider threat', n: 'Risk from people who already have legitimate access, such as an employee misusing it on purpose or by mistake.' }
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
        if (gutter >= 300) {
            card.classList.add('is-margin');
            card.style.width = Math.min(300, gutter - 40) + 'px';
            card.style.left = (ar.right + 28 + sx) + 'px';
            card.style.top = (r.top + sy - 8) + 'px';
        } else {
            var w = Math.min(290, vw - 24);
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
        var head = document.createElement('div'); head.className = 'bn-head';
        head.appendChild(document.createTextNode('Note \u00b7 '));
        var t = document.createElement('span'); t.className = 'bn-term'; t.textContent = mk.textContent; head.appendChild(t);
        var body = document.createElement('div'); body.className = 'bn-body'; body.textContent = note.n;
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

    article.addEventListener('mouseover', function (e) {
        var mk = e.target.closest && e.target.closest('mark.bn');
        if (mk) show(mk);
    });
    article.addEventListener('mouseout', function (e) {
        var mk = e.target.closest && e.target.closest('mark.bn');
        if (mk) hide();
    });
    card.addEventListener('mouseenter', function () { clearTimeout(hideTimer); });
    card.addEventListener('mouseleave', function () { hide(); });
    article.addEventListener('focusin', function (e) {
        var mk = e.target.closest && e.target.closest('mark.bn');
        if (mk) show(mk);
    });
    article.addEventListener('focusout', function (e) {
        if (e.target.closest && e.target.closest('mark.bn')) hide();
    });
    article.addEventListener('click', function (e) {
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
