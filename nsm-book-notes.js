/* Margin notes for book summary pages.
   Wraps the first mention of a term in each section with a soft highlight
   and shows a note card on hover, focus or tap. Notes live in NOTES below. NSM book edition. */
(function () {
    'use strict';
    var NOTES = [
        { t: "pcap", n: "A file that holds raw captured network packets, one after another. \"Packet capture\". You open it in Wireshark or Tcpdump to see exactly what crossed the wire." },
        { t: "full content", n: "Every packet recorded in full, headers and data. The most detailed kind of evidence and the most expensive in disk space." },
        { t: "session data", n: "A short record of one conversation between two machines: who, which ports, when it started, how many bytes. It does not keep the content." },
        { t: "transaction data", n: "A record of the requests and replies inside a protocol, for example each HTTP request and its response, or each DNS question and answer." },
        { t: "extracted content", n: "Files or objects pulled out of network traffic and saved, such as a downloaded program or an image, so you can inspect them on their own." },
        { t: "alert data", n: "What a detection tool writes when a rule matches. It tells you where to look. It does not prove that an attack happened." },
        { t: "metadata", n: "Data about data. Here it usually means facts about an address or a domain, such as who owns it, rather than the traffic itself." },
        { t: "NSM", n: "Network Security Monitoring. Collecting and analysing network data to detect intruders and respond to them, on the assumption that prevention will sometimes fail." },
        { t: "sensor", n: "A machine that watches network traffic and records or analyses it. It listens. It does not sit in the path and block anything." },
        { t: "tap", n: "A hardware device placed in a network cable that passes traffic through and also outputs a copy for a sensor. Short for \"test access point\"." },
        { t: "SPAN", n: "Switch Port ANalyzer. A switch feature that copies traffic from some ports to another port where a sensor listens. Cheaper than a tap but easier to misconfigure." },
        { t: "NAT", n: "Network Address Translation. A device rewrites private internal addresses into one public address. It hides the real source of traffic from anything outside it." },
        { t: "DMZ", n: "A separate network segment between the internet and the inside network, where servers that the public must reach (web, mail) are placed." },
        { t: "Security Onion", n: "A free Linux distribution that bundles the NSM tools used in this book (Snort or Suricata, Bro, Sguil, ELSA and more), so you install one thing instead of ten. Often shortened to SO." },
        { t: "Snort", n: "An open-source intrusion detection system. It reads traffic and raises an alert when a packet matches one of its rules." },
        { t: "Suricata", n: "Another open-source intrusion detection system, an alternative to Snort. It can use many of the same rules." },
        { t: "Bro", n: "A network analysis tool (now called Zeek). It does not mainly match rules. It writes readable logs of what it sees: connections, DNS, HTTP, files." },
        { t: "Sguil", n: "An analyst console for NSM. It shows alerts live, lets you pivot to session data and pull the packets behind an alert." },
        { t: "ELSA", n: "Enterprise Log Search and Archive. A web tool for searching large amounts of logs quickly, including Bro and Snort data in Security Onion." },
        { t: "Squert", n: "A web interface that reads the same alert database as Sguil and shows it in a browser." },
        { t: "Snorby", n: "A web console for IDS alerts, with a dashboard and classification workflow, in the same family as Squert." },
        { t: "Argus", n: "A tool that turns traffic into session records. You query them with its Ra client, which is why the book calls it session data you can mine." },
        { t: "PRADS", n: "Passive Real-time Asset Detection System. Quietly notes which hosts and services it sees, and writes session records. In Security Onion it replaced older tools." },
        { t: "Tcpdump", n: "A command-line tool that captures and prints packets. The standard way to record a pcap from a terminal." },
        { t: "Tshark", n: "The command-line version of Wireshark. Good for scripts and for pulling chosen fields out of a pcap." },
        { t: "Wireshark", n: "A graphical packet analyser. You open a pcap and read each packet, follow a stream, or export objects." },
        { t: "NetworkMiner", n: "A tool that reads a pcap and lists the hosts, files and credentials it finds, instead of showing raw packets." },
        { t: "Xplico", n: "A tool that rebuilds network traffic into the things people did: web pages, emails, VoIP calls." },
        { t: "Capinfos", n: "A small command that prints a summary of a pcap: number of packets, size, time span. Run it first to check that a trace is what you think it is." },
        { t: "CapMe", n: "A web tool in Security Onion that pulls the packets for an alert and shows them as a transcript, without opening Sguil." },
        { t: "BPF", n: "Berkeley Packet Filter. A short expression such as \"host 10.0.0.5 and port 80\" that tells a capture tool which packets to keep." },
        { t: "IDS", n: "Intrusion Detection System. Software that watches traffic and raises an alert when something matches a known bad pattern." },
        { t: "IOC", n: "Indicator of Compromise. A concrete clue that points to an intrusion, such as a domain name, an IP address, or a file hash." },
        { t: "C2", n: "Command and control. The channel an intruder uses to send orders to a compromised machine and to receive data back." },
        { t: "CIRT", n: "Computer Incident Response Team. The people who detect, investigate and contain security incidents." },
        { t: "kill chain", n: "A model that splits an intrusion into stages, from first research to reaching the goal. It helps you decide what evidence to collect at each stage." },
        { t: "hash", n: "A fixed-length fingerprint computed from data. The same file always gives the same hash, and a different file almost never does." },
        { t: "MD5", n: "A hash function that gives a 32-character fingerprint. Not safe for secrets any more, but still widely used to identify files." },
        { t: "checksum", n: "A number computed from a packet header so the receiver can detect damage. A bad one means the header does not match its checksum." },
        { t: "hexadecimal", n: "Counting in base 16, with the digits 0 to 9 and the letters a to f. Hashes and checksums are written this way." },
        { t: "proxy", n: "A server that makes web requests on behalf of users. The website sees the proxy, not the user, so a proxy changes what a sensor can see." },
        { t: "offloading", n: "Letting the network card calculate checksums in hardware. A capture taken before the card does it shows zero checksums that look wrong but are not." },
        { t: "X-Forwarded-For", n: "An HTTP header a proxy can add. It carries the real client address, so the server or a log can still tell who asked." },
        { t: "Metasploit", n: "A free framework used to test and carry out exploits. Attackers use it too." },
        { t: "Meterpreter", n: "Metasploit's remote-control payload. Once it runs on a victim it gives the attacker a console with many commands, over the network." },
        { t: "keylogger", n: "A program that records every key pressed, to steal passwords and messages." },
        { t: "phishing", n: "Tricking a person into opening a malicious file or link, usually by email, so their own computer runs the attacker's code." },
        { t: "watering hole", n: "Compromising a website that the targets already visit, then waiting for them to come. Harder to notice than a direct email." },
        { t: "covert channel", n: "A hidden way to move data inside a protocol that looks normal, such as data tucked inside DNS queries." },
        { t: "backdoor", n: "A deliberate way into a system that avoids the normal login. Intruders install one so they can come back." },
        { t: "exfiltration", n: "Moving stolen data out of the victim network to the attacker." },
        { t: "payload", n: "The part of an attack that does the damage or gives control, as opposed to the part that gets it into the machine." },
        { t: "containment", n: "Limiting what an intruder can do, for example by cutting the machine off, before the full clean-up. Short-term containment is the fast first step." },
        { t: "remediation", n: "Fixing the underlying problem after an intrusion: removing the intruder's access and closing the hole." },
        { t: "VirusTotal", n: "A free service that checks a file or hash against many antivirus engines and shows the results and when it was first seen." },
        { t: "Team Cymru", n: "A non-profit security research group. Its Malware Hash Registry lets you check a file hash for known malware using DNS." },
        { t: "APT1", n: "A name Mandiant gave to a group it linked to a Chinese military unit. Its 2013 report published indicators that defenders could load into their tools." },
        { t: "PulledPork", n: "A tool that downloads rule sets for Snort or Suricata and applies your tuning, so rule updates do not overwrite your changes." },
        { t: "OSSEC", n: "A host-based intrusion detection system. It runs on a computer and watches logs and files on that machine, not the network." },
        { t: "PF_RING", n: "A Linux kernel module that speeds up packet capture so several processes can share one capture interface." },
        { t: "policy script", n: "A script written in Bro's language that tells Bro what to log or notice. You add your own changes in the site file, not in the shipped scripts." },
        { t: "cron", n: "The Linux scheduler. It runs a command at set times, for example the hourly disk cleanup." },
        { t: "UTC", n: "Coordinated Universal Time. A single reference time with no daylight saving. Sensors log in it so that records from different places line up." },
        { t: "NIC", n: "Network Interface Card. The hardware (or virtual device) that connects a computer to a network." },
        { t: "tcpflow", n: "A tool that reassembles each TCP stream from a pcap into its own file, so you can read the conversation as text." },
        { t: "three-way handshake", n: "How TCP opens a connection: SYN, SYN-ACK, ACK. If a tool misses it, it can mistake later data for something odd." },
        { t: "pivot", n: "Moving from one piece of evidence to the next related one, for example from an alert to the session data for the same address." }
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
            var sc = document.createElement('div'); sc.className = 'bn-src'; sc.appendChild(document.createTextNode('Sources: '));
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
