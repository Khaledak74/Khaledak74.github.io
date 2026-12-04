/* Motion helper for the added figures.
   ?still   -> freeze every animated figure at its finished state (used for previews/screenshots)
   ?t=3     -> freeze at 3 seconds
   Users with "reduce motion" also get the finished, frozen state. */
(function () {
    'use strict';
    var q = location.search;
    var still = /[?&]still\b/.test(q);
    var tm = /[?&]t=([0-9.]+)/.exec(q);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!(still || tm || reduce)) return;
    function freeze() {
        var list = document.querySelectorAll('svg.bs-anim');
        Array.prototype.forEach.call(list, function (s) {
            if (!s.pauseAnimations) return;
            var d = parseFloat(s.getAttribute('data-dur')) || 8;
            s.pauseAnimations();
            s.setCurrentTime(tm ? parseFloat(tm[1]) : d * 0.9);
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', freeze); else freeze();
})();
