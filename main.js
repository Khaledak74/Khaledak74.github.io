/* ============================================
   MOTAW3 PORTFOLIO - MAIN SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // --- Preview-host fixup: htmlpreview rewrites cross-page hash links (page.html#filter)
    // back to the current page, so the target page + filter never load. Rebuild them there.
    if (location.hostname === 'htmlpreview.github.io') {
        var HASH_TARGET = { labs: 'blue-team.html', projects: 'blue-team.html', rules: 'detections.html', blog: 'research.html', 'sdn-nfv': 'research.html' };
        var RAW_BASE = 'https://raw.githubusercontent.com/Khaledak74/Khaledak74.github.io/blog-cards/';
        document.querySelectorAll('a[href*="#"]').forEach(function (a) {
            var m = (a.getAttribute('href') || '').match(/#([\w-]+)$/);
            if (m && HASH_TARGET[m[1]]) {
                a.href = 'https://htmlpreview.github.io/?' + RAW_BASE + HASH_TARGET[m[1]] + '#' + m[1];
            }
        });
    }

    // --- Navbar scroll effect ---
    const navbar = document.querySelector('.navbar');

    function handleScroll() {
        if (window.scrollY > 10) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on load

    // --- Mobile menu toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');

            // Animate hamburger to X
            const spans = hamburger.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // --- Active nav link highlighting ---
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });

    // --- Smooth reveal on scroll ---
    const revealElements = document.querySelectorAll('.card, .blog-item, .skill-item, .cert-card, .contact-method, .contact-card');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        revealObserver.observe(el);
    });

    // --- Typing effect for hero (optional) ---
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle && !sessionStorage.getItem('heroAnimated')) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 80);
            }
        }

        setTimeout(typeWriter, 300);
        sessionStorage.setItem('heroAnimated', 'true');
    }

    // --- Console easter egg ---
    console.log('%c🔒 SOC Analyst Portfolio', 'color: #39d0d8; font-size: 20px; font-weight: bold;');
    console.log('%cBuilt with curiosity & caffeine', 'color: #8b949e; font-size: 12px;');
});

/* --- Page transition: simple smooth fade between pages ---
   Departure fades the page out briefly; arrival uses the page-fade-in
   animation already on body. Skipped for reduced-motion users. */
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var a = e.target.closest ? e.target.closest('a[href]') : null;
        if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
        var href = a.getAttribute('href');
        if (!href || href.charAt(0) === '#' || /^(mailto:|tel:)/i.test(href)) return;
        if (/^(https?:)/i.test(href)) {
            try {
                var u = new URL(href, location.href);
                if (u.origin !== location.origin || u.pathname === location.pathname) return;
            } catch (err) { return; }
        }
        e.preventDefault();
        document.body.classList.add('page-exit');
        setTimeout(function () { location.href = href; }, 160);
    });
})();

/* --- Figure lightbox: one eased zoom on article figures; click, the button, or Esc closes --- */
(function () {
    var overlay = null, opener = null;
    function close() {
        if (!overlay) return;
        var o = overlay;
        overlay = null;
        o.classList.remove('open');
        document.documentElement.classList.remove('lb-open');
        document.removeEventListener('keydown', onKey);
        setTimeout(function () { o.remove(); }, 300);
        if (opener && opener.focus) { try { opener.focus({ preventScroll: true }); } catch (err) { opener.focus(); } }
        opener = null;
    }
    function onKey(e) { if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); } }
    document.addEventListener('click', function (e) {
        var img = e.target.closest ? e.target.closest('.post-content .figure img, [data-zoom]') : null;
        if (!img || overlay) return;
        e.preventDefault();
        opener = img;
        overlay = document.createElement('div');
        overlay.className = 'lightbox';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Screenshot');
        var big = document.createElement('img');
        big.src = img.currentSrc || img.src;
        big.alt = img.alt || '';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lightbox-close';
        btn.setAttribute('aria-label', 'Close the screenshot');
        btn.textContent = '\u00d7';
        overlay.appendChild(big);
        overlay.appendChild(btn);
        document.body.appendChild(overlay);
        document.documentElement.classList.add('lb-open');
        requestAnimationFrame(function () { if (overlay) overlay.classList.add('open'); });
        overlay.addEventListener('click', function (ev) {
            if (ev.target === overlay || ev.target === btn || ev.target === big) close();
        });
        document.addEventListener('keydown', onKey);
        try { btn.focus({ preventScroll: true }); } catch (err) { btn.focus(); }
    });
})();

/* --- Hero photo dissolve: play the Luffy clip while shown; tap toggles on touch --- */
(function () {
    var clip = document.getElementById('hero-clip');
    if (!clip) return;
    var vid = clip.querySelector('.hero-luffy');
    if (!vid) return;
    function play() { if (vid.paused) { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); } }
    function pause() { if (!vid.paused) vid.pause(); }
    clip.addEventListener('mouseenter', play);
    clip.addEventListener('mouseleave', pause);
    clip.addEventListener('click', function () {
        clip.classList.toggle('show-luffy');
        if (clip.classList.contains('show-luffy')) play(); else pause();
    });
})();

/* --- Copy email button --- */
(function () {
    document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
        var label = btn.textContent;
        function done() {
            btn.textContent = 'Copied \u2713';
            btn.classList.add('copied');
            setTimeout(function () { btn.textContent = label; btn.classList.remove('copied'); }, 1600);
        }
        function fallback() {
            var ta = document.createElement('textarea');
            ta.value = btn.getAttribute('data-copy-email');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); done(); } catch (err) {}
            document.body.removeChild(ta);
        }
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(btn.getAttribute('data-copy-email')).then(done).catch(fallback);
            } else { fallback(); }
        });
    });
})();

/* explain-on-tap: one open at a time, keyboard accessible, harmless with JS off.
   The aside moves below the paragraph that holds the term, so opening one never
   splits the sentence; closing puts it back exactly where it came from. */
(function () {
  function asideFor(btn) {
    if (btn.__exBody) return btn.__exBody;
    var body = btn.parentNode.querySelector('.ex-body');
    if (body) {
      btn.__exBody = body;
      btn.__exHome = { parent: body.parentNode, next: body.nextSibling };
    }
    return body;
  }
  function close(btn) {
    var body = asideFor(btn);
    btn.setAttribute('aria-expanded', 'false');
    if (!body) return;
    var back = body.querySelector('.ex-body-term');
    if (back) back.parentNode.removeChild(back);
    body.classList.remove('ex-body--below');
    if (btn.__exHome && btn.__exHome.parent) {
      btn.__exHome.parent.insertBefore(body, btn.__exHome.next || null);
    }
    body.hidden = true;
  }
  function open(btn) {
    var body = asideFor(btn);
    if (!body) return;
    var host = btn.closest ? btn.closest('p, li, h2, h3, h4, h5, blockquote, figcaption, td') : null;
    if (host && host.parentNode) {
      host.parentNode.insertBefore(body, host.nextSibling);
      body.classList.add('ex-body--below');
      var back = document.createElement('button');
      back.type = 'button';
      back.className = 'ex-body-term';
      back.textContent = btn.textContent.trim();
      back.setAttribute('aria-label', 'Close the note on ' + btn.textContent.trim());
      back.__exBtn = btn;
      body.insertBefore(back, body.firstChild);
    }
    body.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
  }
  function closeAll(except) {
    var openList = document.querySelectorAll('.ex-term[aria-expanded="true"]');
    for (var i = 0; i < openList.length; i++) if (openList[i] !== except) close(openList[i]);
  }
  document.addEventListener('click', function (e) {
    var back = e.target.closest ? e.target.closest('.ex-body-term') : null;
    if (back) {
      var target = back.__exBtn;
      closeAll(null);
      if (target) target.focus();
      return;
    }
    var btn = e.target.closest ? e.target.closest('.ex-term') : null;
    closeAll(btn);
    if (!btn) return;
    if (btn.getAttribute('aria-expanded') === 'true') close(btn); else open(btn);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll(null);
  });
})();

/* Timeline spine: one scroll listener, one custom property, no layout reads per frame */
(function () {
  var tl = document.querySelector('.timeline');
  if (!tl) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce && reduce.matches) return;

  var items = Array.prototype.slice.call(tl.querySelectorAll('.tl-item'));
  if (!items.length) return;

  var top = 0, height = 1, centers = [], ticking = false, litIndex = -2;

  function measure() {
    var box = tl.getBoundingClientRect();
    top = box.top + window.pageYOffset;
    height = Math.max(box.height, 1);
    centers = items.map(function (el) {
      var b = el.getBoundingClientRect();
      return b.top + window.pageYOffset + Math.min(b.height * 0.35, 70) - top;
    });
  }

  function paint() {
    ticking = false;
    var readLine = window.pageYOffset + window.innerHeight * 0.62;
    var p = (readLine - top) / height;
    p = p < 0 ? 0 : p > 1 ? 1 : p;
    tl.style.setProperty('--tl-progress', p.toFixed(4));

    var front = p * height, best = 1e9, bestIndex = -1;
    for (var i = 0; i < centers.length; i++) {
      var d = Math.abs(centers[i] - front);
      if (d < best) { best = d; bestIndex = i; }
    }
    var next = best <= 80 ? bestIndex : -1;
    if (next !== litIndex) {
      litIndex = next;
      for (var j = 0; j < items.length; j++) items[j].classList.toggle('is-lit', j === next);
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(paint); }
  }

  measure();
  paint();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); paint(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); paint(); });
})();
