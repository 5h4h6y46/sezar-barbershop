
/*!
 * SEZAR COOKIE SYSTEM
 * Compact Cookie Banner + Consent Mode V2
 * GA4 + Microsoft Clarity + Events + Core Web Vitals + PWA
 */
(function () {
  'use strict';

  /* ========== CONFIG ========== */
  var CONFIG = {
    GA_ID: 'G-X3JE9N1DK0',
    CLARITY_ID: 'yz8hmnaj4f',
    COOKIE_NAME: 'sezar_consent',
    COOKIE_DAYS: 180,
    PRIVACY_URL: '',

    SCHEMA: {
      enabled: false,
      type: 'BarberShop',
      name: 'آرایشگاه مردانه سزار',
      url: 'https://www.sezarbarber.ir/',
      telephone: '+989374676943',
      image: 'https://www.sezarbarber.ir/logo.jpg',
      priceRange: '$$',
      address: {
        streetAddress: 'آدرس دقیق',
        addressLocality: 'شهر',
        addressRegion: 'استان',
        addressCountry: 'IR'
      },
      openingHours: ['Sa-Th 09:00-21:00'],
      sameAs: []
    }
  };

  var w = window, d = document;

  /* ========== GOOGLE CONSENT MODE V2 ========== */

  w.dataLayer = w.dataLayer || [];

  function gtag() {
    w.dataLayer.push(arguments);
  }

  w.gtag = w.gtag || gtag;

  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500
  });

  gtag('set', 'ads_data_redaction', true);

  var gaLoaded = false;
  var clarityLoaded = false;
  var trackingStarted = false;
  var vitalsStarted = false;

  /* ========== COOKIE STORAGE ========== */

  function setCookie(name, value, days) {
    var expires = new Date(
      Date.now() + days * 86400000
    ).toUTCString();

    d.cookie =
      name + '=' + encodeURIComponent(value) +
      ';expires=' + expires +
      ';max-age=' + (days * 86400) +
      ';path=/;SameSite=Lax' +
      (location.protocol === 'https:' ? ';Secure' : '');
  }

  function getCookie(name) {
    var match = d.cookie.match(
      new RegExp('(?:^|; )' + name + '=([^;]*)')
    );

    return match ? decodeURIComponent(match[1]) : null;
  }

  function readConsent() {
    try {
      var c = JSON.parse(getCookie(CONFIG.COOKIE_NAME));
      if (!c || typeof c.analytics !== 'boolean') return null;
      return c;
    } catch (e) {
      return null;
    }
  }

  /* ========== SCRIPT LOADER ========== */

  function loadScript(src) {
    var s = d.createElement('script');
    s.async = true;
    s.src = src;
    d.head.appendChild(s);
  }

  function loadGA() {
    if (gaLoaded || !CONFIG.GA_ID) return;
    gaLoaded = true;

    loadScript(
      'https://www.googletagmanager.com/gtag/js?id=' +
      CONFIG.GA_ID
    );

    gtag('js', new Date());

    gtag('config', CONFIG.GA_ID, {
      anonymize_ip: true,
      transport_type: 'beacon'
    });
  }

  function loadClarity() {
    if (clarityLoaded || !CONFIG.CLARITY_ID) return;
    clarityLoaded = true;

    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () {
        (c[a].q = c[a].q || []).push(arguments);
      };

      t = l.createElement(r);
      t.async = 1;
      t.src = 'https://www.clarity.ms/tag/' + i;

      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);

    })(w, d, 'clarity', 'script', CONFIG.CLARITY_ID);
  }

  /* ========== CONSENT CONTROL ========== */

  function applyConsent(c) {
    var allowed = !!(c && c.analytics);

    gtag('consent', 'update', {
      analytics_storage: allowed ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });

    if (allowed) {
      loadGA();
      loadClarity();

      if (w.clarity) w.clarity('consent');

      startTracking();

    } else if (clarityLoaded && w.clarity) {
      w.clarity('consent', false);
    }
  }

  function saveConsent(analytics) {
    var choice = {
      analytics: !!analytics,
      t: Date.now()
    };

    setCookie(
      CONFIG.COOKIE_NAME,
      JSON.stringify(choice),
      CONFIG.COOKIE_DAYS
    );

    applyConsent(choice);
    closeBanner();

    // PWA is independent of analytics consent
    installChipLater();
  }

  /* ========== ANALYTICS EVENTS ========== */

  function ev(name, params) {
    var c = readConsent();

    if (c && c.analytics) {
      gtag('event', name, params || {});
    }
  }

  function startTracking() {
    if (trackingStarted) return;
    trackingStarted = true;

    /* Link clicks */
    d.addEventListener('click', function (e) {
      var a = e.target.closest &&
        e.target.closest('a[href]');

      if (!a) return;

      var h = a.getAttribute('href') || '';

      if (/^tel:/i.test(h)) {
        ev('click_call', { link_url: h });

      } else if (/sezar\.html/i.test(h)) {
        ev('click_booking', {
          link_url: h,
          page_path: location.pathname
        });

      } else if (/kish\.html/i.test(h)) {
        ev('click_kish_branch', {
          link_url: h,
          page_path: location.pathname
        });

      } else if (/^bale:/i.test(h)) {
        ev('click_bale', { link_url: h });

      } else if (/wa\.me|whatsapp/i.test(h)) {
        ev('click_whatsapp', { link_url: h });

      } else if (/t\.me|telegram/i.test(h)) {
        ev('click_telegram', { link_url: h });

      } else if (/instagram\.com/i.test(h)) {
        ev('click_instagram', { link_url: h });

      } else if (/maps\.google|goo\.gl\/maps|neshan|balad|google\.com\/maps/i.test(h)) {
        ev('click_map', { link_url: h });

      } else if (
        /^https?:\/\//i.test(h) &&
        a.hostname !== location.hostname
      ) {
        ev('click_outbound', { link_url: h });
      }

    }, { passive: true });

    /* Scroll depth */
    var marks = [25, 50, 75, 90];
    var fired = {};
    var ticking = false;

    w.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;

      w.requestAnimationFrame(function () {
        ticking = false;

        var height =
          d.documentElement.scrollHeight - w.innerHeight;

        if (height <= 0) return;

        var percent = Math.round(
          (w.scrollY / height) * 100
        );

        marks.forEach(function (m) {
          if (percent >= m && !fired[m]) {
            fired[m] = true;

            ev('scroll_depth', {
              percent: m,
              page_path: location.pathname
            });
          }
        });
      });

    }, { passive: true });

    /* Active time */
    [30, 60].forEach(function (seconds) {
      w.setTimeout(function () {
        if (!d.hidden) {
          ev('engaged_' + seconds + 's', {
            page_path: location.pathname
          });
        }
      }, seconds * 1000);
    });

    startWebVitals();
  }

  /* ========== CORE WEB VITALS ========== */

  function startWebVitals() {
    if (vitalsStarted || !w.PerformanceObserver) return;
    vitalsStarted = true;

    var lcp = 0;
    var cls = 0;
    var inp = 0;
    var sent = false;

    function observe(type, callback, extra) {
      try {
        var observer = new PerformanceObserver(function (list) {
          list.getEntries().forEach(callback);
        });

        var options = {
          type: type,
          buffered: true
        };

        if (extra) {
          Object.assign(options, extra);
        }

        observer.observe(options);

      } catch (e) {}
    }

    observe('largest-contentful-paint', function (e) {
      lcp = e.renderTime || e.loadTime || e.startTime;
    });

    observe('layout-shift', function (e) {
      if (!e.hadRecentInput) cls += e.value;
    });

    observe('event', function (e) {
      if (e.interactionId && e.duration > inp) {
        inp = e.duration;
      }
    }, { durationThreshold: 40 });

    function sendVitals() {
      if (sent) return;
      sent = true;

      var path = location.pathname;

      if (lcp) {
        ev('web_vitals', {
          metric_name: 'LCP',
          metric_value: Math.round(lcp),
          page_path: path
        });
      }

      ev('web_vitals', {
        metric_name: 'CLS',
        metric_value: Math.round(cls * 1000) / 1000,
        page_path: path
      });

      if (inp) {
        ev('web_vitals', {
          metric_name: 'INP',
          metric_value: Math.round(inp),
          page_path: path
        });
      }
    }

    d.addEventListener('visibilitychange', function () {
      if (d.visibilityState === 'hidden') sendVitals();
    });

    w.addEventListener('pagehide', sendVitals);
  }

  /* ========== OPTIONAL LOCAL BUSINESS SCHEMA ========== */

  function injectSchema() {
    var s = CONFIG.SCHEMA;

    if (!s || !s.enabled) return;

    var scripts = d.querySelectorAll(
      'script[type="application/ld+json"]'
    );

    for (var i = 0; i < scripts.length; i++) {
      if (/LocalBusiness|BarberShop|HairSalon/i.test(
        scripts[i].textContent
      )) return;
    }

    var data = {
      '@context': 'https://schema.org',
      '@type': s.type,
      name: s.name,
      url: s.url,
      telephone: s.telephone,
      image: s.image,
      priceRange: s.priceRange,
      address: Object.assign(
        { '@type': 'PostalAddress' },
        s.address
      ),
      openingHours: s.openingHours,
      sameAs: s.sameAs
    };

    var el = d.createElement('script');
    el.type = 'application/ld+json';
    el.textContent = JSON.stringify(data);
    d.head.appendChild(el);
  }

  /* ========== COMPACT COOKIE BANNER ========== */

  var CSS = `
    #szc-banner {
      position:fixed!important;
      left:14px!important;
      right:14px!important;
      bottom:14px!important;
      width:auto!important;
      max-width:410px!important;
      margin:0 auto!important;
      padding:14px!important;
      background:#101010!important;
      color:#fff!important;
      border:1px solid #454545!important;
      border-radius:13px!important;
      z-index:2147483000!important;
      direction:rtl!important;
      text-align:right!important;
      font-family:Vazirmatn,Tahoma,Arial,sans-serif!important;
      font-size:13px!important;
      line-height:1.8!important;
      box-shadow:0 5px 24px rgba(0,0,0,.25)!important;
      box-sizing:border-box!important;
      animation:szc-in .25s ease-out!important;
    }

    #szc-banner * {
      box-sizing:border-box!important;
      font-family:inherit!important;
      text-shadow:none!important;
    }

    #szc-banner .szc-head {
      display:flex!important;
      align-items:center!important;
      gap:7px!important;
      margin-bottom:4px!important;
      color:#fff!important;
      font-size:14px!important;
      font-weight:700!important;
    }

    #szc-banner .szc-text {
      margin:0 0 10px!important;
      color:#c8c8c8!important;
      font-size:12px!important;
      line-height:1.9!important;
    }

    #szc-banner a {
      color:#ddd!important;
      text-decoration:underline!important;
    }

    #szc-banner .szc-actions {
      display:flex!important;
      gap:8px!important;
      align-items:center!important;
    }

    #szc-banner button {
      flex:1!important;
      min-width:0!important;
      min-height:39px!important;
      padding:7px 10px!important;
      border:1px solid #555!important;
      border-radius:8px!important;
      background:#222!important;
      color:#fff!important;
      font-size:12px!important;
      font-weight:600!important;
      cursor:pointer!important;
      margin:0!important;
    }

    #szc-banner button.szc-primary {
      background:#eee!important;
      color:#111!important;
      border-color:#eee!important;
    }

    #szc-banner .szc-settings-link {
      display:block!important;
      width:100%!important;
      padding:7px 0 0!important;
      border:0!important;
      background:transparent!important;
      color:#aaa!important;
      font-size:11px!important;
      text-align:center!important;
      cursor:pointer!important;
    }

    #szc-banner #szc-prefs {
      display:none;
      margin:0 0 10px!important;
      padding:8px 0!important;
      border-top:1px solid #383838!important;
      border-bottom:1px solid #383838!important;
    }

    #szc-banner .szc-option {
      display:flex!important;
      align-items:center!important;
      gap:9px!important;
      margin:5px 0!important;
      color:#ddd!important;
      font-size:12px!important;
    }

    #szc-banner input {
      width:17px!important;
      height:17px!important;
      margin:0!important;
      accent-color:#ddd!important;
    }

    @keyframes szc-in {
      from { opacity:0; transform:translateY(8px); }
      to { opacity:1; transform:translateY(0); }
    }

    @media(max-width:360px) {
      #szc-banner {
        left:9px!important;
        right:9px!important;
        bottom:9px!important;
        padding:11px!important;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #szc-banner { animation:none!important; }
    }
  `;

  function closeBanner() {
    var b = d.getElementById('szc-banner');
    if (b) b.remove();
  }

  function showBanner() {
    if (d.getElementById('szc-banner')) return;

    if (!d.getElementById('szc-style')) {
      var style = d.createElement('style');
      style.id = 'szc-style';
      style.textContent = CSS;
      d.head.appendChild(style);
    }

    var current = readConsent() || {};

    var banner = d.createElement('div');
    banner.id = 'szc-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'تنظیمات کوکی');

    var head = d.createElement('div');
    head.className = 'szc-head';
    head.textContent = '🍪 تنظیمات حریم خصوصی';

    var paragraph = d.createElement('p');
    paragraph.className = 'szc-text';
    paragraph.textContent =
      'برای بهبود تجربه شما، از ابزارهای تحلیل بازدید استفاده می‌کنیم. انتخاب با شماست.';

    if (CONFIG.PRIVACY_URL) {
      var privacy = d.createElement('a');
      privacy.href = CONFIG.PRIVACY_URL;
      privacy.textContent = 'حریم خصوصی';
      paragraph.appendChild(d.createTextNode(' '));
      paragraph.appendChild(privacy);
    }

    var prefs = d.createElement('div');
    prefs.id = 'szc-prefs';

    var essential = d.createElement('label');
    essential.className = 'szc-option';

    var essentialInput = d.createElement('input');
    essentialInput.type = 'checkbox';
    essentialInput.checked = true;
    essentialInput.disabled = true;

    essential.appendChild(essentialInput);
    essential.appendChild(
      d.createTextNode('ضروری (همیشه فعال)')
    );

    var analytics = d.createElement('label');
    analytics.className = 'szc-option';

    var analyticsInput = d.createElement('input');
    analyticsInput.type = 'checkbox';
    analyticsInput.id = 'szc-an';
    analyticsInput.checked = !!current.analytics;

    analytics.appendChild(analyticsInput);
    analytics.appendChild(
      d.createTextNode('تحلیلی (GA4 و Clarity)')
    );

    prefs.appendChild(essential);
    prefs.appendChild(analytics);

    var actions = d.createElement('div');
    actions.className = 'szc-actions';

    var accept = d.createElement('button');
    accept.className = 'szc-primary';
    accept.textContent = 'پذیرش';

    var reject = d.createElement('button');
    reject.textContent = 'فقط ضروری';

    var settings = d.createElement('button');
    settings.className = 'szc-settings-link';
    settings.textContent = 'تنظیمات بیشتر';

    actions.appendChild(accept);
    actions.appendChild(reject);

    banner.appendChild(head);
    banner.appendChild(paragraph);
    banner.appendChild(prefs);
    banner.appendChild(actions);
    banner.appendChild(settings);

    d.body.appendChild(banner);

    accept.onclick = function () {
      saveConsent(true);
    };

    reject.onclick = function () {
      saveConsent(false);
    };

    settings.onclick = function () {
      if (prefs.style.display !== 'block') {
        prefs.style.display = 'block';
        settings.textContent = 'ذخیره انتخاب‌ها';
      } else {
        saveConsent(analyticsInput.checked);
      }
    };
  }

  /* ========== PWA INSTALL ========== */

  var deferredInstall = null;

  w.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
  });

  function isStandalone() {
    return (
      (w.matchMedia &&
       w.matchMedia('(display-mode: standalone)').matches) ||
      w.navigator.standalone === true
    );
  }

  function pwaSkip() {
    try {
      var dismissed = +localStorage.getItem(
        'sezar_pwa_dismiss'
      );

      return (
        localStorage.getItem('sezar_pwa') === 'done' ||
        (dismissed &&
         Date.now() - dismissed < 30 * 86400000)
      );
    } catch (e) {
      return false;
    }
  }

  function removeChip() {
    var chip = d.getElementById('szc-install');
    if (chip) chip.remove();
  }

  w.addEventListener('appinstalled', function () {
    ev('pwa_installed');

    try {
      localStorage.setItem('sezar_pwa', 'done');
    } catch (e) {}

    removeChip();
  });

  function installChipLater() {
    if (isStandalone() || pwaSkip()) return;

    w.setTimeout(function () {
      if (
        d.getElementById('szc-install') ||
        d.getElementById('szc-banner')
      ) return;

      var ios = /iphone|ipad|ipod/i.test(
        navigator.userAgent
      );

      if (!deferredInstall && !ios) return;

      var style = d.getElementById('szc-style2');

      if (!style) {
        style = d.createElement('style');
        style.id = 'szc-style2';

        style.textContent = `
          #szc-install {
            position:fixed!important;
            left:12px!important;
            bottom:12px!important;
            max-width:290px!important;
            padding:11px!important;
            background:#111!important;
            color:#fff!important;
            border:1px solid #555!important;
            border-radius:11px!important;
            z-index:2147482000!important;
            direction:rtl!important;
            font-family:Vazirmatn,Tahoma,Arial,sans-serif!important;
            font-size:12px!important;
            line-height:1.8!important;
            box-shadow:0 5px 20px rgba(0,0,0,.3)!important;
          }

          #szc-install p {
            margin:0 0 7px!important;
            color:#fff!important;
          }

          #szc-install button {
            padding:6px 12px!important;
            margin-left:5px!important;
            border:1px solid #555!important;
            border-radius:7px!important;
            background:#222!important;
            color:#fff!important;
            font-size:12px!important;
            cursor:pointer!important;
          }

          #szc-install button.szc-p {
            background:#eee!important;
            color:#111!important;
          }
        `;

        d.head.appendChild(style);
      }

      var chip = d.createElement('div');
      chip.id = 'szc-install';

      var message = d.createElement('p');
      message.textContent =
        ios
          ? '📲 برای دسترسی سریع، در سافاری Share و سپس Add to Home Screen را انتخاب کنید.'
          : '📲 سایت سزار را روی گوشی خود نصب کنید.';

      var close = d.createElement('button');
      close.textContent = ios ? 'بستن' : 'بعداً';

      chip.appendChild(message);

      if (!ios && deferredInstall) {
        var install = d.createElement('button');
        install.className = 'szc-p';
        install.textContent = 'نصب';

        install.onclick = function () {
          if (!deferredInstall) return;

          var promptEvent = deferredInstall;
          deferredInstall = null;

          promptEvent.prompt();

          promptEvent.userChoice.then(function (result) {
            ev('pwa_install_choice', {
              outcome: result && result.outcome
            });

            removeChip();
          }).catch(function () {
            removeChip();
          });
        };

        chip.appendChild(install);
      }

      chip.appendChild(close);
      d.body.appendChild(chip);

      ev('pwa_prompt_shown');

      close.onclick = function () {
        try {
          localStorage.setItem(
            'sezar_pwa_dismiss',
            String(Date.now())
          );
        } catch (e) {}

        removeChip();
      };

    }, 8000);
  }

  /* ========== INITIALIZATION ========== */

  function init() {
    injectSchema();

    var consent = readConsent();

    if (consent) {
      applyConsent(consent);
      installChipLater();

    } else {
      var show = function () {
        showBanner();
      };

      if (w.requestIdleCallback) {
        w.requestIdleCallback(show, { timeout: 2500 });
      } else {
        w.setTimeout(show, 1200);
      }
    }

    d.addEventListener('click', function (e) {
      var target = e.target.closest &&
        e.target.closest('[data-cookie-settings]');

      if (target) {
        e.preventDefault();
        showBanner();
      }
    });
  }

  if (d.readyState === 'loading') {
    d.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
