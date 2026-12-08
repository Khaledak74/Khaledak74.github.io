/* GoatCounter: private per-page visit counts for this site.
 *
 * This file is the only place the GoatCounter site code lives. Every page loads
 * this one file, so changing sites or turning the counter off is one edit here
 * and nothing else.
 *
 * The dashboard is https://khaledak74.goatcounter.com/ (sign in with the
 * account email). Nothing on the page shows a counter or a badge; the numbers
 * are visible only inside that dashboard.
 *
 * Own visits: open https://khaledak74.github.io/#toggle-goatcounter once in your
 * browser to stop counting your own page views in that browser.
 */
(function () {
    'use strict';

    var SITE_CODE = 'khaledak74';

    // Safety net: if the code is ever blanked or left as the placeholder, do
    // nothing at all (no request, no cookie, nothing added to the page).
    if (!/^[a-z0-9][a-z0-9-]{0,62}$/i.test(SITE_CODE) || SITE_CODE.indexOf('REPLACE_') === 0) return;

    var endpoint = 'https://' + SITE_CODE + '.goatcounter.com/count';

    // count.js reads the endpoint from the script tag below; this is the same
    // value set in advance so it works even if the tag is not found.
    window.goatcounter = window.goatcounter || {};
    window.goatcounter.endpoint = endpoint;

    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', endpoint);
    (document.head || document.documentElement).appendChild(s);
})();
