/* GoatCounter: private per-page visit counts for this site.
 *
 * This file is the only place the GoatCounter site code lives. Every page loads
 * this one file, so switching the counter on is one edit here and nothing else.
 *
 * To switch it on: replace the placeholder below with the site code from your
 * GoatCounter dashboard (goatcounter.com -> your site -> Settings -> the code
 * in the snippet, e.g. 'khaled'). Until then this file does nothing at all: no
 * request, no cookie, nothing added to the page.
 */
(function () {
    'use strict';

    var SITE_CODE = 'REPLACE_WITH_GOATCOUNTER_SITE_CODE';

    // Inert until the real code is in place.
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
