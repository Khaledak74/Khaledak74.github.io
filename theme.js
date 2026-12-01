/* Theme: dark by default, light on request. The choice is remembered in
   localStorage. Runs in the head so the page paints in the right theme,
   then adds a moon / sun toggle to the header. */
(function () {
    var KEY = 'motaw3-theme';
    var root = document.documentElement;

    function stored() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }

    function apply(theme) {
        if (theme === 'light') {
            root.setAttribute('data-theme', 'light');
        } else {
            root.removeAttribute('data-theme');
        }
    }

    apply(stored() === 'light' ? 'light' : 'dark');

    var MOON = '<svg class="tt-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/><path d="M16.5 3.2v2M15.5 4.2h2"/><path d="M20.4 7.6v1.4M19.7 8.3h1.4"/></svg>';
    var SUN = '<svg class="tt-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/></svg>';

    function build() {
        var navbar = document.querySelector('.navbar .container') || document.querySelector('.navbar');
        if (!navbar || navbar.querySelector('.theme-toggle')) return;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'theme-toggle';
        btn.innerHTML = MOON + SUN;
        btn.setAttribute('aria-label', 'Switch to light mode');
        btn.setAttribute('title', 'Switch to light mode');

        function label() {
            var light = root.getAttribute('data-theme') === 'light';
            btn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
            btn.setAttribute('title', light ? 'Switch to dark mode' : 'Switch to light mode');
            btn.setAttribute('aria-pressed', light ? 'true' : 'false');
        }
        label();

        btn.addEventListener('click', function () {
            var light = root.getAttribute('data-theme') === 'light';
            root.classList.add('theme-switching');
            apply(light ? 'dark' : 'light');
            try { localStorage.setItem(KEY, light ? 'dark' : 'light'); } catch (e) {}
            label();
            setTimeout(function () { root.classList.remove('theme-switching'); }, 400);
        });

        /* sit at the right end of the header, before the mobile hamburger */
        var burger = navbar.querySelector('.hamburger');
        if (burger && burger.parentNode === navbar && navbar.lastElementChild === burger) {
            navbar.insertBefore(btn, burger);
        } else {
            navbar.appendChild(btn);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', build);
    } else {
        build();
    }
})();
