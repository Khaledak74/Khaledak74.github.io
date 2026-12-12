/* Blog contents index: sticky left contents built from the post's own
   headings, with a scroll-synced progress line and active item. Also
   makes in-page links jump smoothly under the fixed header without the
   site's page-fade, and highlights only the target. */
document.addEventListener('DOMContentLoaded', function () {
    var post = document.querySelector('.post-content');
    if (!post) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* the inline Contents box is replaced by the sticky index */
    var oldToc = post.querySelector('nav.toc');
    if (oldToc) oldToc.remove();
    post.querySelectorAll('a[onclick]').forEach(function (a) { a.removeAttribute('onclick'); });

    var heads = [].filter.call(post.querySelectorAll('h2'), function (h) {
        return (h.textContent || '').trim().length > 1 && !h.closest('.figure');
    });
    if (!heads.length) return;

    var layout = document.createElement('div');
    layout.className = 'bt-layout';
    post.parentNode.insertBefore(layout, post);
    var aside = document.createElement('aside');
    aside.className = 'bt-toc';
    layout.appendChild(aside);
    layout.appendChild(post);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bt-toggle';
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = 'Contents';
    aside.appendChild(btn);
    var title = document.createElement('div');
    title.className = 'bt-title';
    title.textContent = 'Contents';
    aside.appendChild(title);
    var nav = document.createElement('nav');
    nav.id = 'bt-nav';
    aside.appendChild(nav);

    var links = heads.map(function (h, i) {
        if (!h.id) h.id = 'section-' + (i + 1);
        var a = document.createElement('a');
        a.href = '#' + h.id;
        var num = document.createElement('span');
        num.className = 'bt-num';
        num.textContent = (i + 1 < 10 ? '0' : '') + (i + 1);
        a.appendChild(num);
        a.appendChild(document.createTextNode((h.textContent || '').trim()));
        nav.appendChild(a);
        if (h.hasAttribute('data-toc-subs')) {
            var sib = h.nextElementSibling;
            while (sib && sib.tagName !== 'H2') {
                if (sib.tagName === 'H3') {
                    if (!sib.id) sib.id = 'section-' + (i + 1) + '-sub';
                    var sa = document.createElement('a');
                    sa.className = 'bt-sub';
                    sa.href = '#' + sib.id;
                    sa.appendChild(document.createTextNode((sib.textContent || '').trim()));
                    nav.appendChild(sa);
                }
                sib = sib.nextElementSibling;
            }
        }
        return a;
    });

    var fill = document.createElement('span');
    fill.className = 'bt-progress';
    fill.setAttribute('aria-hidden', 'true');
    nav.appendChild(fill);

    btn.addEventListener('click', function () {
        var open = aside.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    function linkMid(a) { return a.offsetTop + a.offsetHeight / 2; }

    var active = -1;
    function update() {
        var line = window.innerHeight * 0.38;
        var idx = 0;
        for (var i = 0; i < heads.length; i++) {
            if (heads[i].getBoundingClientRect().top <= line) idx = i;
        }
        if (idx !== active) {
            if (active >= 0) links[active].classList.remove('is-active');
            links[idx].classList.add('is-active');
            active = idx;
        }
        var top = heads[idx].getBoundingClientRect().top;
        var nextTop = idx + 1 < heads.length
            ? heads[idx + 1].getBoundingClientRect().top
            : heads[idx].getBoundingClientRect().bottom;
        var f = Math.min(Math.max((line - top) / Math.max(nextTop - top, 1), 0), 1);
        var y0 = linkMid(links[idx]);
        var y1 = idx + 1 < links.length ? linkMid(links[idx + 1]) : links[idx].offsetTop + links[idx].offsetHeight;
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) { y0 = y1; f = 0; }
        var h = Math.round(y0 + f * (y1 - y0));
        fill.style.height = Math.min(h, nav.offsetHeight) + 'px';
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () { ticking = false; update(); });
    }, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    if ('ResizeObserver' in window) new ResizeObserver(function () { update(); }).observe(nav);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
    [150, 600, 1500].forEach(function (t) { setTimeout(update, t); });
    update();

    /* in-page jumps */
    function norm(u) { return (u || '').replace(/^https?:/, '').split('#')[0]; }
    var here = norm(location.href);

    function flash(el) {
        el.classList.remove('bt-flash');
        void el.offsetWidth;
        el.classList.add('bt-flash');
        setTimeout(function () { el.classList.remove('bt-flash'); }, 2000);
    }

    document.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a') : null;
        if (!a) return;
        var href = a.getAttribute('href') || '';
        var i = href.indexOf('#');
        if (i < 0) return;
        var base = norm(href.slice(0, i));
        if (base !== '' && base !== here) return;
        var t = document.getElementById(decodeURIComponent(href.slice(i + 1)));
        if (!t) return;
        e.preventDefault();
        function jump(smooth) {
            var y = t.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo({ top: Math.max(y, 0), behavior: smooth && !reduce ? 'smooth' : 'auto' });
        }
        jump(true);
        /* images above the target can still be loading and shift it; correct once they settle */
        [450, 1000, 1800].forEach(function (d) {
            setTimeout(function () {
                if (Math.abs(t.getBoundingClientRect().top - 96) > 40) jump(false);
            }, d);
        });
        setTimeout(function () { flash(t); }, reduce ? 0 : 400);
    }, true);
});
