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
            const expanded = navLinks.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', String(expanded));

            // Animate hamburger to X
            const spans = hamburger.querySelectorAll('span');
            if (expanded) {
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
                hamburger.setAttribute('aria-expanded', 'false');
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

    /* A restored page keeps its inline styles, but anything that was mid-reveal
       when it left must not come back hidden. */
    window.addEventListener('pageshow', function (e) {
        if (!e.persisted) return;
        revealElements.forEach(function (el) {
            var r = el.getBoundingClientRect();
            if (r.top < window.innerHeight && r.bottom > 0) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
        handleScroll();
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
    /* Back/forward cache: a page saved while it was fading out comes back at
       opacity 0, so it reads as blank until a reload. Clear the exit class
       before that restore paints. */
    window.addEventListener('pageshow', function () {
        var b = document.body;
        if (!b || !b.classList.contains('page-exit')) return;
        b.style.transition = 'none';
        b.classList.remove('page-exit');
        requestAnimationFrame(function () { b.style.transition = ''; });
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

/* One floating card, shared by the term markers and the margin notes.
   It is appended to the body, positioned in page coordinates, and holds the
   real content node while it is open. */
var FloatCard = (function () {
  var card = document.createElement('div');
  card.className = 'ex-card';
  card.id = 'ex-card';
  card.setAttribute('role', 'note');
  var head = document.createElement('span');
  head.className = 'ex-card-head';
  var slot = document.createElement('div');
  card.appendChild(head);
  card.appendChild(slot);
  document.body.appendChild(card);

  var state = null, ticking = false;

  function place() {
    ticking = false;
    if (!state) return;
    var r = state.anchor.getBoundingClientRect();
    var host = state.host;
    var hr = host ? host.getBoundingClientRect() : r;
    var vw = window.innerWidth, vh = window.innerHeight, gap = 12;
    var cw = card.offsetWidth, ch = card.offsetHeight;
    var left = Math.min(Math.max(r.left, gap), Math.max(gap, vw - cw - gap));
    var below = hr.bottom + 10, above = hr.top - ch - 10, top;
    if (below + ch <= vh - gap) top = below;
    else if (above >= gap) top = above;
    else top = Math.max(gap, Math.min(below, vh - ch - gap));
    card.style.left = Math.round(left + window.pageXOffset) + 'px';
    card.style.top = Math.round(top + window.pageYOffset) + 'px';
    card.style.maxHeight = (vh - 2 * gap) + 'px';
  }
  function queue() { if (!ticking) { ticking = true; window.requestAnimationFrame(place); } }

  function show(anchor, host, headNodes, content, onHide) {
    if (state) hide();
    head.innerHTML = '';
    for (var i = 0; i < headNodes.length; i++) head.appendChild(headNodes[i]);
    if (content.parentNode !== slot) slot.appendChild(content);
    content.hidden = false;
    state = { anchor: anchor, host: host, content: content, onHide: onHide };
    card.classList.add('is-visible');
    place();
    window.requestAnimationFrame(place);
  }
  function hide() {
    if (!state) return;
    var st = state;
    state = null;
    card.classList.remove('is-visible');
    st.content.hidden = true;
    if (st.onHide) st.onHide();
  }
  function isOpenFor(anchor) { return !!(state && state.anchor === anchor); }

  var closeTimer = null;
  function scheduleClose() {
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = setTimeout(function () { closeTimer = null; hide(); }, 200);
  }
  function cancelClose() {
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
  }
  card.addEventListener('mouseenter', cancelClose);
  card.addEventListener('mouseleave', function () { if (state) scheduleClose(); });

  document.addEventListener('click', function (e) {
    if (!state) return;
    var t = e.target;
    if (card.contains(t)) return;
    if (t.closest && (t.closest('.ex-term') || t.closest('.iw-chip'))) return;
    hide();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !state) return;
    var a = state.anchor;
    hide();
    if (a && a.focus) a.focus();
  });
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);

  return { show: show, hide: hide, isOpenFor: isOpenFor, queue: queue, scheduleClose: scheduleClose, cancelClose: cancelClose };
})();

/* explain-on-tap: the term keeps its place, the card floats above the content */
(function () {
  function bodyOf(btn) {
    if (btn.__exBody) return btn.__exBody;
    var b = btn.parentNode.querySelector('.ex-body');
    if (!b) return null;
    btn.__exBody = b;
    btn.__exHome = { parent: b.parentNode, next: b.nextSibling };
    return b;
  }
  function open(btn) {
    var body = bodyOf(btn);
    if (!body) return;
    if (!body.id) body.id = 'ex-note-' + Math.random().toString(36).slice(2, 7);
    var label = document.createElement('span');
    label.textContent = 'Note';
    var sep = document.createElement('span');
    sep.className = 'ex-card-sep';
    sep.textContent = '\u00b7';
    var term = document.createElement('span');
    term.className = 'ex-card-term';
    term.textContent = btn.textContent.trim();
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-describedby', body.id);
    FloatCard.show(btn, btn.closest('p, li, h2, h3, h4, h5, blockquote, figcaption, td'), [label, sep, term], body, function () {
      btn.setAttribute('aria-expanded', 'false');
      btn.removeAttribute('aria-describedby');
      if (btn.__exHome && btn.__exHome.parent) {
        btn.__exHome.parent.insertBefore(body, btn.__exHome.next || null);
      }
      body.hidden = true;
    });
  }
  document.addEventListener('click', function (e) {
    var term = e.target.closest ? e.target.closest('.ex-term') : null;
    if (!term) return;
    if (FloatCard.isOpenFor(term)) { FloatCard.hide(); return; }
    open(term);
  });

  /* Hover opens the card, but only after a short intent delay, and never from a
     hover that happens while the page is scrolling under a still pointer. */
  var hoverTimer = null, lastScroll = 0, lastTouch = 0;
  window.addEventListener('scroll', function () { lastScroll = Date.now(); }, { passive: true });
  document.addEventListener('touchstart', function () { lastTouch = Date.now(); }, { passive: true });
  function mousePointer(e) {
    if (e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return false;
    return Date.now() - lastTouch > 600;
  }

  document.addEventListener('mouseover', function (e) {
    if (!mousePointer(e)) return;
    var term = e.target.closest ? e.target.closest('.ex-term') : null;
    if (!term) return;
    if (e.relatedTarget && term.contains(e.relatedTarget)) return;
    if (hoverTimer) clearTimeout(hoverTimer);
    if (FloatCard.isOpenFor(term)) { FloatCard.cancelClose(); return; }
    hoverTimer = setTimeout(function () {
      hoverTimer = null;
      if (Date.now() - lastScroll < 250) return;
      if (FloatCard.isOpenFor(term)) return;
      open(term);
    }, 120);
  });
  document.addEventListener('mouseout', function (e) {
    if (!mousePointer(e)) return;
    var term = e.target.closest ? e.target.closest('.ex-term') : null;
    if (!term) return;
    if (e.relatedTarget && term.contains(e.relatedTarget)) return;
    if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
    if (FloatCard.isOpenFor(term)) FloatCard.scheduleClose();
  });
})();

/* Margin notes: in the right margin on wide screens, a chip and the shared card
   when there is no margin. */
(function () {
  var notes = [].slice.call(document.querySelectorAll('.iw-note'));
  if (!notes.length) return;
  var pc = document.querySelector('.post-content');
  if (!pc) return;
  var GAP = 24, MIN = 200, STACK = 14;

  notes.forEach(function (note) {
    var chip = note.parentNode.querySelector('.iw-chip[data-iw="' + note.getAttribute('data-iw') + '"]');
    note.__chip = chip;
    if (chip) chip.__note = note;
  });

  function layout() {
    var pcRect = pc.getBoundingClientRect();
    var avail = window.innerWidth - pcRect.right - GAP - 12;
    var collapsed = avail < MIN;
    document.body.classList.toggle('iw-collapsed', collapsed);
    if (collapsed) {
      notes.forEach(function (n) { n.style.top = ''; n.style.width = ''; });
      return;
    }
    var width = Math.min(260, avail), lastBottom = -100000;
    notes.forEach(function (n) {
      var host = n.previousElementSibling;
      while (host && host.classList && host.classList.contains('iw-note')) host = host.previousElementSibling;
      if (!host) return;
      var hostTop = host.getBoundingClientRect().top - pcRect.top;
      n.style.width = width + 'px';
      var top = Math.max(hostTop, lastBottom + STACK);
      n.style.top = Math.round(top) + 'px';
      lastBottom = top + n.offsetHeight;
    });
  }
  layout();
  window.addEventListener('load', layout);
  window.addEventListener('pageshow', layout);
  window.addEventListener('resize', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  document.addEventListener('click', function (e) {
    var chip = e.target.closest ? e.target.closest('.iw-chip') : null;
    if (!chip) return;
    var note = chip.__note;
    if (!note) return;
    if (FloatCard.isOpenFor(chip)) { FloatCard.hide(); return; }
    var label = document.createElement('span');
    label.textContent = 'In the wild';
    var sep = document.createElement('span');
    sep.className = 'ex-card-sep';
    sep.textContent = '\u00b7';
    var date = document.createElement('span');
    date.className = 'ex-card-term';
    date.textContent = chip.getAttribute('data-date') || '';
    var home = { parent: note.parentNode, next: note.nextSibling };
    chip.setAttribute('aria-expanded', 'true');
    FloatCard.show(chip, chip.closest('p'), [label, sep, date], note, function () {
      chip.setAttribute('aria-expanded', 'false');
      home.parent.insertBefore(note, home.next || null);
      note.hidden = true;
    });
  });
})();

/* Timeline spine: one scroll listener, one custom property, no layout reads per frame */
(function () {
  var tl = document.querySelector('.timeline');
  if (!tl) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = !!(reduce && reduce.matches);

  var items = Array.prototype.slice.call(tl.querySelectorAll('.tl-item'));
  if (!items.length) return;

  var top = 0, height = 1, rows = [], ticking = false, litIndex = -2, nowIndex = -2;

  function measure() {
    var box = tl.getBoundingClientRect();
    top = box.top + window.pageYOffset;
    height = Math.max(box.height, 1);
    rows = items.map(function (el) {
      var b = el.getBoundingClientRect();
      var t = b.top + window.pageYOffset - top;
      return { top: t, bottom: t + b.height, node: t + Math.min(b.height * 0.35, 70) };
    });
  }

  function paint() {
    ticking = false;
    var readLine = window.pageYOffset + window.innerHeight * 0.62;
    var p = (readLine - top) / height;
    p = p < 0 ? 0 : p > 1 ? 1 : p;
    /* the fill is feedback, not motion: it runs with reduced motion too */
    tl.style.setProperty('--tl-progress', p.toFixed(4));

    /* cumulative: every node the reader has passed stays lit */
    var front = readLine - top, upto = 0, now = 0;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].node <= front) upto = i;
      if (rows[i].top <= front) now = i;
    }
    /* the row you are on is lit too, so it never reads as ahead of the line */
    if (now > upto) upto = now;
    if (upto !== litIndex) {
      litIndex = upto;
      for (var j = 0; j < items.length; j++) items[j].classList.toggle('is-lit', j <= upto);
    }
    if (now !== nowIndex) {
      nowIndex = now;
      for (var k = 0; k < items.length; k++) items[k].classList.toggle('is-now', k === now);
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(paint); }
  }

  measure();
  paint();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); paint(); });
  window.addEventListener('load', function () { measure(); paint(); });
  /* the spine has to be in the right state the moment a restored page paints */
  window.addEventListener('pageshow', function () { measure(); paint(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); paint(); });
  if (window.ResizeObserver) { new ResizeObserver(function () { measure(); paint(); }).observe(tl); }
})();
