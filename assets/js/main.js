/* ==========================================================================
   Clara Joly · Portfolio : interactions, animations et transitions
   - Le défilement est celui de l'ordinateur ou du téléphone (aucun effet
     « glissé » ajouté), pour qu'il ne puisse jamais accrocher.
   - Si la bibliothèque d'animation (GSAP) ne se charge pas, ou si une
     animation plante, tout le contenu s'affiche normalement.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document.documentElement;
  var DATA = window.CJ || { cases: [], quotes: [], ui: { fr: {}, en: {} }, en: {} };
  var hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var animate = hasGSAP && !reduce;
  var smooth = reduce ? 'auto' : 'smooth';
  var PHONE = 640;                                            /* en dessous : menu à 3 barres */
  var WIDE = '(min-width: 1024px) and (min-height: 700px)';   /* au-dessus : dossiers à l'horizontale */
  var NARROW = '(max-width: 1023px), (max-height: 699px)';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } }
  };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  /* Historique du navigateur (protégé : certains navigateurs le refusent en ouvrant le fichier en local) */
  var hist = function (method, state, url) { try { history[method](state, '', url); } catch (e) { /* rien */ } };
  /* Bloque le défilement de la page quand le menu ou un dossier est ouvert */
  var lockScroll = function (on) {
    doc.style.overflow = on ? 'hidden' : '';
    document.body.style.overflow = on ? 'hidden' : '';
  };
  var refreshTimer = 0;
  var refreshSoon = function () {
    if (!hasGSAP) return;
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(function () { ScrollTrigger.refresh(); }, 200);
  };
  var circleFrom = function (el) {
    var r = el.getBoundingClientRect();
    var x = r.left + r.width / 2;
    var y = r.top + r.height / 2;
    return { x: x, y: y, r: Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) };
  };

  /* ---------- Langue (le français est dans la page, l'anglais dans content.js) ---------- */
  var I18N = {
    lang: doc.lang === 'en' ? 'en' : 'fr',
    texts: new Map(),
    attrs: new Map(),
    meta: {},
    init: function () {
      var self = this;
      $$('[data-i18n]').forEach(function (el) { self.texts.set(el, el.innerHTML); });
      $$('[data-i18n-attr]').forEach(function (el) {
        var map = {};
        el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
          var parts = pair.split(':');
          if (parts.length < 2) return;
          var attr = parts[0].trim();
          map[attr] = { key: parts[1].trim(), fr: el.getAttribute(attr) };
        });
        self.attrs.set(el, map);
      });
      var desc = $('meta[name="description"]');
      this.meta = { title: document.title, desc: desc ? desc.getAttribute('content') : '' };
    },
    t: function (key, fallback) {
      return this.lang === 'en' && DATA.en && DATA.en[key] != null ? DATA.en[key] : fallback;
    },
    apply: function (lang) {
      var self = this;
      this.lang = lang;
      document.dispatchEvent(new Event('cj:lang-before'));
      doc.lang = lang;
      this.texts.forEach(function (fr, el) {
        var next = self.t(el.getAttribute('data-i18n'), fr);
        if (el.innerHTML !== next) el.innerHTML = next;
      });
      this.attrs.forEach(function (map, el) {
        Object.keys(map).forEach(function (attr) { el.setAttribute(attr, self.t(map[attr].key, map[attr].fr)); });
      });
      document.title = this.t('meta.title', this.meta.title);
      var desc = $('meta[name="description"]');
      if (desc) desc.setAttribute('content', this.t('meta.desc', this.meta.desc));
      store.set('cj-lang', lang);
      document.dispatchEvent(new CustomEvent('cj:lang', { detail: lang }));
    },
    ui: function (key) { var ui = DATA.ui || {}; return (ui[this.lang] || ui.fr || {})[key] || ''; }
  };

  /* ---------- Grand rideau plein écran : couvre, change le contenu, découvre ---------- */
  var Wipe = {
    el: null, num: null, title: null, busy: false,
    init: function () {
      this.el = $('.wipe');
      if (!this.el) return;
      this.num = $('.wipe__num', this.el);
      this.title = $('.wipe__title', this.el);
    },
    run: function (label, title, middle) {
      var self = this;
      /* Sans animation (ou si un rideau est déjà en cours), on change directement */
      if (!animate || !this.el || this.busy) { middle(); return; }
      this.busy = true;
      this.num.textContent = label || '';
      this.title.textContent = title || '';
      this.el.classList.add('is-active');
      var tl = gsap.timeline({
        defaults: { ease: 'power4.inOut' },
        onComplete: function () {
          self.busy = false;
          self.el.classList.remove('is-active');
          gsap.set(self.el, { clearProps: 'transform' });
        }
      });
      tl.fromTo(this.el, { y: 0, yPercent: 100 }, { y: 0, yPercent: 0, duration: .55 })
        .fromTo([this.num, this.title], { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, ease: 'expo.out', stagger: .06 }, .3)
        .add(function () {
          try { middle(); } catch (e) { if (window.console) console.warn('[portfolio] rideau :', e); }
        }, .7)
        .to([this.num, this.title], { y: -30, autoAlpha: 0, duration: .3, ease: 'power2.in' }, .85)
        .to(this.el, { yPercent: -100, duration: .65 }, .95);
    }
  };

  /* ---------- Petit rideau de couleur qui dévoile une photo ---------- */
  function curtain(box, delay, keepTransform) {
    if (!animate || !box || box.querySelector(':scope > .curtain')) return;
    var c = document.createElement('span');
    c.className = 'curtain';
    c.setAttribute('aria-hidden', 'true');
    box.appendChild(c);
    var img = box.querySelector('img');
    var other = box.querySelector('.app, .type-num, .reel');
    var content = [img, other].filter(Boolean);
    if (img) img.style.transition = 'none'; /* évite que l'effet de survol gêne l'animation */
    gsap.set(content, { autoAlpha: 0 });
    var tl = gsap.timeline({
      delay: delay || 0,
      onComplete: function () {
        c.remove();
        /* On rend la main au CSS (zoom au survol), sauf pour la photo de l'édito qui garde son effet de profondeur */
        if (img) { if (!keepTransform) gsap.set(img, { clearProps: 'transform' }); img.style.transition = ''; }
      }
    });
    tl.fromTo(c, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: .55, ease: 'power4.inOut' })
      .add(function () { gsap.set(content, { autoAlpha: 1 }); c.style.transformOrigin = '100% 50%'; })
      .to(c, { scaleX: 0, duration: .7, ease: 'power4.inOut' });
    if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.4, ease: 'expo.out' }, '<');
  }

  /* Petite fenêtre de montage vidéo dessinée en CSS (CV vidéo en motion design) */
  function reelMarkup(file) {
    return '<div class="reel" aria-hidden="true"><div class="reel__bar"><i></i><i></i><i></i><span>' + esc(file) + '</span></div>' +
      '<div class="reel__screen"><span class="reel__title">C<em>V</em></span><span class="reel__play"></span></div>' +
      '<div class="reel__timeline"><i><b></b><b></b></i><i><b></b><b></b><b></b></i><i><b></b></i><span class="reel__head"></span></div></div>';
  }

  /* ---------- Bouton de langue ---------- */
  function initLangToggle() {
    var switching = false;
    $$('.lang-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (switching) return;
        var next = I18N.lang === 'fr' ? 'en' : 'fr';
        var apply = function () { I18N.apply(next); refreshSoon(); };
        if (animate && !doc.classList.contains('menu-open')) {
          switching = true;
          Wipe.run('', next === 'en' ? 'English' : 'Français', function () {
            apply();
            setTimeout(function () { switching = false; }, 800);
          });
        } else {
          apply();
        }
      });
    });
  }

  /* ---------- Thème : « Édition » (clair) / « Backstage » (sombre) ---------- */
  var Theme = {
    current: function () { return doc.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; },
    set: function (t) {
      this.apply(t);
      store.set('cj-theme', t);
    },
    apply: function (t) {
      doc.setAttribute('data-theme', t);
      $$('.theme-toggle').forEach(function (b) { b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false'); });
      var meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', t === 'dark' ? '#100D0B' : '#F4EEE6');
    },
    init: function () {
      var self = this;
      this.apply(this.current());
      $$('.theme-toggle').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          var next = self.current() === 'dark' ? 'light' : 'dark';
          if (!document.startViewTransition || reduce) { self.set(next); return; }
          var r = btn.getBoundingClientRect();
          var x = e.clientX || (r.left + r.width / 2);
          var y = e.clientY || (r.top + r.height / 2);
          var radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
          var vt = document.startViewTransition(function () { self.set(next); });
          vt.ready.then(function () {
            doc.animate(
              { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
              { duration: 850, easing: 'cubic-bezier(.7, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' }
            );
          }).catch(function () {});
        });
      });
    }
  };

  /* ---------- Liens internes (menu, boutons, flèche de retour en haut) ----------
     Le trajet est piloté par le script : la destination est recalculée à chaque
     image, donc une photo qui finit de charger en chemin ne coupe plus le défilement.
     Le visiteur reprend la main dès qu'il touche la molette, l'écran ou le clavier. */
  var scrollTween = null;
  var stopEvents = ['wheel', 'touchstart', 'keydown', 'mousedown'];
  function stopScroll() {
    if (scrollTween) { scrollTween.kill(); scrollTween = null; }
    stopEvents.forEach(function (ev) { window.removeEventListener(ev, stopScroll); });
  }
  function scrollToTarget(hash) {
    var target = hash === '#top' ? null : document.querySelector(hash);
    if (hash !== '#top' && !target) return;
    var destination = function () {
      var max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      if (!target) return 0;
      var margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      return Math.min(max, Math.max(0, target.getBoundingClientRect().top + window.scrollY - margin));
    };
    if (target) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
    stopScroll();
    if (!animate) { window.scrollTo({ top: destination(), behavior: smooth }); return; }
    var from = window.scrollY;
    var distance = Math.abs(destination() - from);
    if (distance < 2) return;
    var p = { t: 0 };
    scrollTween = gsap.to(p, {
      t: 1, duration: gsap.utils.clamp(.7, 1.5, .45 + distance / 4000), ease: 'power3.inOut',
      onUpdate: function () { window.scrollTo(0, from + (destination() - from) * p.t); },
      onComplete: stopScroll
    });
    stopEvents.forEach(function (ev) { window.addEventListener(ev, stopScroll, { passive: true }); });
  }

  function initAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var hash = a.getAttribute('href');
      if (!hash || hash.length < 2) return;
      if (hash !== '#top' && !document.querySelector(hash)) return;
      e.preventDefault();
      Menu.close();
      scrollToTarget(hash);
    });
  }

  /* ---------- Menu téléphone (bouton à 3 barres) : s'ouvre en cercle depuis le bouton ---------- */
  var Menu = {
    btn: null, el: null, closing: false,
    init: function () {
      var self = this;
      this.btn = $('.burger');
      this.el = $('#menu');
      if (!this.btn || !this.el) return;
      this.btn.addEventListener('click', function () { if (self.el.hidden || self.closing) self.open(); else self.close(true); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') self.close(true); });
      window.addEventListener('resize', function () { if (innerWidth > PHONE) self.close(false, true); });
    },
    open: function () {
      if (this.closing) { gsap.killTweensOf(this.el); this.closing = false; }
      this.el.hidden = false;
      this.btn.setAttribute('aria-expanded', 'true');
      doc.classList.add('menu-open');
      lockScroll(true);
      if (!animate) return;
      var c = circleFrom(this.btn);
      gsap.fromTo(this.el,
        { clipPath: 'circle(0px at ' + c.x + 'px ' + c.y + 'px)' },
        { clipPath: 'circle(' + c.r + 'px at ' + c.x + 'px ' + c.y + 'px)', duration: .75, ease: 'power4.inOut', clearProps: 'clipPath' });
      gsap.fromTo($$('#menu li a'), { yPercent: 110 }, { yPercent: 0, duration: .9, ease: 'expo.out', stagger: .06, delay: .2 });
      gsap.fromTo($('.menu__bottom', this.el), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .7, ease: 'expo.out', delay: .45 });
    },
    close: function (giveFocusBack, instant) {
      var self = this;
      if (!this.el || this.el.hidden || this.closing) return;
      this.btn.setAttribute('aria-expanded', 'false');
      doc.classList.remove('menu-open');
      if (!doc.classList.contains('case-open')) lockScroll(false);
      var finish = function () {
        self.el.hidden = true;
        self.closing = false;
        if (hasGSAP) gsap.set(self.el, { clearProps: 'clipPath' });
        if (giveFocusBack) self.btn.focus({ preventScroll: true });
      };
      if (!animate || instant) { finish(); return; }
      this.closing = true;
      var c = circleFrom(this.btn);
      gsap.fromTo(this.el,
        { clipPath: 'circle(' + c.r + 'px at ' + c.x + 'px ' + c.y + 'px)' },
        { clipPath: 'circle(0px at ' + c.x + 'px ' + c.y + 'px)', duration: .6, ease: 'power4.inOut', onComplete: finish });
    }
  };

  /* ---------- En-tête (toujours visible), progression, pastille, flèche, lien actif ---------- */
  function initScrollUI() {
    var header = $('.header');
    var progress = $('.progress');
    var avail = $('.avail');
    var toTop = $('.to-top');
    var hero = $('.hero');
    var contactVisible = false;
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (progress) progress.style.transform = 'scaleX(' + p + ')';
      if (avail && hero) avail.classList.toggle('is-visible', y > hero.offsetHeight * .75 && !contactVisible);
      if (toTop) {
        toTop.classList.toggle('is-visible', y > innerHeight * .8);
        toTop.style.setProperty('--p', p.toFixed(4));
      }
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();

    if ('IntersectionObserver' in window) {
      var contact = $('#contact');
      if (contact) {
        new IntersectionObserver(function (entries) {
          contactVisible = entries[0].isIntersecting;
          update();
        }, { threshold: .15 }).observe(contact);
      }
      var links = $$('.nav a');
      var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
      if (hero) sections.push(hero); /* sur la Une, aucun lien du menu n'est souligné */
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach(function (s) { spy.observe(s); });
    }
  }

  /* ---------- Missions dépliables du parcours ---------- */
  function initAccordions() {
    $$('.tl__toggle').forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      var setOpen = function (open) {
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel.classList.toggle('is-open', open);
        panel.inert = !open;
      };
      setOpen(btn.getAttribute('aria-expanded') === 'true');
      btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
      panel.addEventListener('transitionend', function (e) {
        if (e.propertyName === 'grid-template-rows') refreshSoon();
      });
    });
  }

  /* ---------- Copier l'e-mail ---------- */
  var toastTimer = 0;
  function toast(msg) {
    var t = $('.toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-visible'); }, 2600);
  }
  function initCopy() {
    $$('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy');
        var fallback = function () {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
          document.body.appendChild(ta);
          ta.select();
          var ok = false;
          try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
          ta.remove();
          toast(ok ? I18N.ui('copied') : I18N.ui('copyFail') + text);
        };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(function () { toast(I18N.ui('copied')); }, fallback);
        } else {
          fallback();
        }
      });
    });
  }

  /* ---------- Recommandations (affichées seulement s'il y en a) ---------- */
  function renderQuotes() {
    var section = $('#avis');
    var list = $('.quotes__list');
    var quotes = DATA.quotes || [];
    if (!section || !list || !quotes.length) return;
    var draw = function () {
      var L = I18N.lang;
      list.innerHTML = quotes.map(function (q) {
        var text = (q.text && (q.text[L] || q.text.fr)) || '';
        var role = (q.role && (q.role[L] || q.role.fr)) || '';
        return '<figure class="quote" data-reveal><blockquote>' + esc(text) + '</blockquote>' +
          '<figcaption><strong>' + esc(q.name) + '</strong><span>' + esc(role) + '</span></figcaption></figure>';
      }).join('');
    };
    draw();
    section.hidden = false;
    document.addEventListener('cj:lang', draw);
  }

  /* ---------- Études de cas ----------
     À l'ouverture, la photo du billet s'agrandit jusqu'à devenir la grande
     photo d'ouverture du dossier. Sans photo (Astonjob), un rideau affiche le titre. */
  var Case = {
    el: null, panel: null, content: null, current: -1, lastFocus: null, closing: false, swapping: false, flipping: false,
    init: function () {
      var self = this;
      this.el = $('#case');
      if (!this.el) return;
      this.panel = $('.case__panel', this.el);
      this.content = $('.case__content', this.el);

      $$('[data-case]').forEach(function (ticket) {
        ticket.addEventListener('click', function (e) {
          if (e.target.closest('a')) return;
          self.open(ticket.getAttribute('data-case'), ticket, true);
        });
      });
      $('.case__close', this.el).addEventListener('click', function () { self.requestClose(); });
      this.el.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { e.preventDefault(); self.requestClose(); }
        if (e.key === 'Tab') self.trap(e);
      });
      this.content.addEventListener('click', function (e) {
        if (e.target.closest('.case__next')) self.swap((self.current + 1) % DATA.cases.length);
      });
      window.addEventListener('popstate', function () {
        var id = self.idFromHash();
        if (id) self.open(id, null, false);
        else if (!self.el.hidden) self.close();
      });
      document.addEventListener('cj:lang', function () { if (!self.el.hidden) self.render(self.current); });

      /* En descendant dans un dossier, la grande photo glisse plus lentement que le texte et le titre s'efface */
      if (animate) {
        this.panel.addEventListener('scroll', function () {
          var opener = $('.case__opener', self.content);
          if (!opener) return;
          var h = opener.offsetHeight || 1;
          var y = Math.min(self.panel.scrollTop, h);
          var img = $('.case__opener-img', opener);
          var text = $('.case__opener-text', opener);
          if (img) gsap.set(img, { y: y * .4 });
          if (text) text.style.opacity = String(Math.max(0, 1 - y / (h * .75)));
        }, { passive: true });
      }

      /* Lien direct vers un dossier (…/#dossier-gala) : ouvert tout de suite, sans effet */
      var initial = this.idFromHash();
      if (initial) this.open(initial, null, false, true);
    },
    idFromHash: function () {
      var m = location.hash.match(/^#dossier-([\w-]+)$/);
      return m ? m[1] : null;
    },
    indexOf: function (id) {
      var index = -1;
      DATA.cases.forEach(function (c, i) { if (c.id === id) index = i; });
      return index;
    },
    /* Les dossiers pros et les projets d'école sont numérotés chacun de leur côté */
    place: function (index) {
      var group = DATA.cases[index].group || 'pro';
      var list = [];
      DATA.cases.forEach(function (c, i) { if ((c.group || 'pro') === group) list.push(i); });
      return { school: group === 'school', pos: list.indexOf(index) + 1, total: list.length };
    },
    label: function (index) {
      var c = DATA.cases[index];
      var t = c[I18N.lang] || c.fr;
      var p = this.place(index);
      return { num: I18N.ui(p.school ? 'schoolLabel' : 'caseLabel') + ' N°' + pad(p.pos), title: t.title };
    },
    show: function (index) {
      this.render(index);
      if (this.el.hidden) {
        this.el.hidden = false;
        doc.classList.add('case-open');
        lockScroll(true);
      }
      this.panel.scrollTop = 0;
    },
    focusClose: function () {
      var close = $('.case__close', this.el);
      setTimeout(function () { close.focus({ preventScroll: true }); }, 60);
    },
    open: function (id, trigger, push, instant) {
      var self = this;
      var index = this.indexOf(id);
      if (index < 0 || this.flipping) return;
      var wasHidden = this.el.hidden;
      if (wasHidden) this.lastFocus = trigger ? ($('.ticket__open', trigger) || trigger) : document.activeElement;
      if (push) hist('pushState', { cjCase: id }, '#dossier-' + id);

      if (instant || !wasHidden || !animate) {
        this.show(index);
        if (!instant) this.enter(.1, false);
        this.focusClose();
        return;
      }
      var media = trigger ? $('.ticket__media, .copy__media', trigger) : null;
      var img = media ? $('img', media) : null;
      if (img && img.complete && img.naturalWidth) { this.flipOpen(index, media, img); return; }
      var l = this.label(index);
      Wipe.run(l.num, l.title, function () { self.show(index); self.enter(.35, false); self.focusClose(); });
    },
    /* La photo du billet s'agrandit jusqu'à la photo d'ouverture du dossier */
    flipOpen: function (index, media, img) {
      var self = this;
      var from = media.getBoundingClientRect();
      if (from.width < 20 || from.bottom < 0 || from.top > innerHeight) {
        var l = this.label(index);
        Wipe.run(l.num, l.title, function () { self.show(index); self.enter(.35, false); self.focusClose(); });
        return;
      }
      this.flipping = true;
      var backdrop = document.createElement('div');
      backdrop.className = 'flip-backdrop';
      var clone = new Image();
      clone.className = 'flip-clone';
      clone.alt = '';
      clone.src = img.currentSrc || img.src;
      clone.style.cssText = 'top:' + from.top + 'px;left:' + from.left + 'px;width:' + from.width + 'px;height:' + from.height + 'px;border-radius:12px;object-position:' + getComputedStyle(img).objectPosition;
      document.body.appendChild(backdrop);
      document.body.appendChild(clone);

      this.show(index);
      this.el.style.visibility = 'hidden';
      /* Arrivée : la grande photo d'ouverture, ou l'affiche posée sur le fond pour les projets d'école */
      var opener = $('.case__opener', this.content);
      var target = $('[data-flip-target]', this.content) || $('.case__opener-img', this.content);
      var box = target || opener;
      var to = box ? box.getBoundingClientRect() : { top: 0, left: 0, width: innerWidth, height: innerHeight * .7 };
      var toPos = target ? getComputedStyle(target).objectPosition : '50% 50%';
      var toRadius = target && target.hasAttribute('data-flip-target') ? getComputedStyle(target).borderRadius : '0px';

      var finish = function () {
        clone.remove();
        backdrop.remove();
        self.flipping = false;
      };
      var tl = gsap.timeline({ onComplete: finish });
      tl.to(backdrop, { opacity: 1, duration: .55, ease: 'power2.out' }, 0)
        .to(clone, { top: to.top, left: to.left, width: to.width, height: to.height, borderRadius: toRadius, objectPosition: toPos, duration: 1, ease: 'expo.inOut' }, 0)
        .add(function () {
          self.el.style.visibility = '';
          self.enter(0, true);
          self.focusClose();
        }, 1)
        .to(clone, { autoAlpha: 0, duration: .35, ease: 'power1.out' }, 1.05);
      /* Sécurité : si l'onglet passe en arrière-plan pendant l'effet, on va directement à la fin */
      setTimeout(function () { if (self.flipping) tl.progress(1); }, 2500);
    },
    /* Apparition du contenu du dossier */
    enter: function (delay, viaFlip) {
      if (!animate) return;
      var inner = $('.case__inner', this.content);
      if (!inner) return;
      var opener = $('.case__opener', inner);
      var img = opener ? $('.case__opener-img', opener) : null;
      gsap.from($$('.case__opener-text > *', inner), { yPercent: 45, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: delay + .1 });
      if (img && !viaFlip) gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.6, ease: 'expo.out', delay: delay });
      var poster = opener ? $('.case__opener-poster', opener) : null;
      if (poster && !viaFlip) gsap.from(poster, { y: 60, autoAlpha: 0, duration: 1.2, ease: 'expo.out', delay: delay });
      /* La maquette d'écran flotte déjà en CSS : on la fait seulement apparaître en fondu */
      var mock = opener ? $('.app, .reel', opener) : null;
      if (mock) gsap.from(mock, { autoAlpha: 0, duration: 1, ease: 'power2.out', delay: delay + .15 });
      var wrap = $('.case__wrap', inner);
      if (wrap) gsap.from(wrap.children, { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: .07, delay: delay + .25 });
      $$('.case__shot', inner).forEach(function (box, i) { curtain(box, delay + .5 + i * .12); });
    },
    requestClose: function () {
      if (this.flipping) return;
      if (history.state && history.state.cjCase) history.back();
      else { this.close(); this.clearHash(); }
    },
    clearHash: function () {
      if (/^#dossier-/.test(location.hash)) hist('replaceState', null, location.pathname + location.search);
    },
    close: function () {
      var self = this;
      if (this.el.hidden || this.closing) return;
      this.closing = true;
      Wipe.run('', '', function () {
        self.el.hidden = true;
        self.closing = false;
        doc.classList.remove('case-open');
        if (!doc.classList.contains('menu-open')) lockScroll(false);
        if (self.lastFocus && self.lastFocus.focus) self.lastFocus.focus({ preventScroll: true });
      });
    },
    swap: function (index) {
      var self = this;
      if (this.swapping) return;
      this.swapping = true;
      var l = this.label(index);
      Wipe.run(l.num, l.title, function () {
        self.swapping = false;
        self.render(index);
        hist('replaceState', { cjCase: DATA.cases[index].id }, '#dossier-' + DATA.cases[index].id);
        self.panel.scrollTop = 0;
        self.enter(.35, false);
        $('.case__close', self.el).focus({ preventScroll: true });
      });
    },
    opener: function (c, t) {
      var text = '<div class="case__opener-text"><p class="mono case__cat">' + esc(t.cat) + '</p>' +
        '<h2 class="case__title" id="case-title">' + esc(t.title) + '</h2></div>';
      /* Affiche ou maquette affichée en entier, posée sur le fond (projets d'école) */
      if (c.image && c.fit === 'poster') {
        var tall = c.h > c.w ? ' case__opener--tall' : '';
        return '<header class="case__opener case__opener--plain case__opener--poster' + tall + '"><img class="case__opener-poster" data-flip-target src="' + esc(c.image) + '" width="' + (c.w || '') + '" height="' + (c.h || '') + '" alt="' + esc(t.alt) + '">' + text + '</header>';
      }
      if (c.reel) {
        return '<header class="case__opener case__opener--plain">' + reelMarkup('cv-video.mp4') + text + '</header>';
      }
      if (c.image) {
        var pos = c.pos ? ' style="object-position:' + esc(c.pos) + '"' : '';
        return '<header class="case__opener"><img class="case__opener-img" src="' + esc(c.image) + '" width="' + (c.w || '') + '" height="' + (c.h || '') + '" alt="' + esc(t.alt) + '"' + pos + '>' +
          '<div class="case__opener-shade" aria-hidden="true"></div>' + text + '</header>';
      }
      var visual = c.app
        ? '<div class="app" aria-hidden="true"><div class="app__bar"><i></i><i></i><i></i><span>astonjob</span></div><div class="app__body"><b></b><b></b><b></b><b></b><span class="app__btn"></span></div></div>'
        : '<span class="type-num" aria-hidden="true">' + (c.big || '') + '</span>';
      return '<header class="case__opener case__opener--plain">' + visual + text + '</header>';
    },
    gallery: function (c, L) {
      var shots = (c.gallery || []).map(function (g) {
        var alt = (g.alt && (g.alt[L] || g.alt.fr)) || '';
        var cap = (g.cap && (g.cap[L] || g.cap.fr)) || '';
        return '<figure class="case__shot"><img src="' + esc(g.src) + '" width="' + (g.w || '') + '" height="' + (g.h || '') + '" loading="lazy" alt="' + esc(alt) + '">' +
          (cap ? '<figcaption class="mono">' + esc(cap) + '</figcaption>' : '') + '</figure>';
      }).join('');
      var title = (c.galleryTitle && (c.galleryTitle[L] || c.galleryTitle.fr)) || I18N.ui('gallery');
      var fit = c.galleryFit === 'natural' ? ' case__gallery--natural' : '';
      return shots ? '<section class="case__gallery-wrap"><h3 class="mono case__gallery-title">' + esc(title) + '</h3><div class="case__gallery' + fit + '">' + shots + '</div></section>' : '';
    },
    render: function (index) {
      this.current = index;
      var c = DATA.cases[index];
      var L = I18N.lang;
      var t = c[L] || c.fr;
      var next = DATA.cases[(index + 1) % DATA.cases.length];
      var nt = next[L] || next.fr;
      var facts = (t.facts || []).map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('');
      var list = (t.contribution || []).map(function (li) { return '<li>' + esc(li) + '</li>'; }).join('');
      var videoLabel = /youtu\.?be/.test(c.video || '') ? I18N.ui('videoYt') : I18N.ui('video');
      var video = c.video ? '<a class="btn btn--primary" href="' + esc(c.video) + '" target="_blank" rel="noopener">' + esc(videoLabel) + ' <span aria-hidden="true">↗</span></a>' : '';
      this.content.innerHTML =
        '<article class="case__inner">' +
          this.opener(c, t) +
          '<div class="case__wrap">' +
            '<p class="case__summary">' + esc(t.summary) + '</p>' +
            '<div class="case__grid">' +
              '<div class="case__facts"><p class="mono facts__title">' + esc(I18N.ui('facts')) + '</p><dl class="facts">' + facts + '</dl></div>' +
              '<div class="case__body">' +
                '<h3>' + esc(I18N.ui('project')) + '</h3><p>' + esc(t.context) + '</p>' +
                '<h3>' + esc(I18N.ui('contribution')) + '</h3><ol class="case__list">' + list + '</ol>' +
                video +
              '</div>' +
            '</div>' +
            this.gallery(c, L) +
            '<button class="case__next" type="button"><span><small>' + esc(I18N.ui('next')) + '</small><strong>' + esc(nt.title) + '</strong></span><span class="arrow" aria-hidden="true">→</span></button>' +
          '</div>' +
        '</article>';
      var p = this.place(index);
      var idx = $('.case__index', this.el);
      if (idx) idx.textContent = pad(p.pos) + ' / ' + pad(p.total);
      var crumb = $('.case__crumb [data-i18n]', this.el);
      if (crumb) crumb.textContent = p.school ? I18N.ui('schoolCrumb') : I18N.t('case.crumb', 'Les dossiers');
    },
    trap: function (e) {
      var focusables = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', this.el).filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };

  /* ==========================================================================
     Animations (uniquement si GSAP est chargé et que le visiteur n'a pas
     demandé à réduire les animations)
     ========================================================================== */

  /* Entrée de la Une : le nom en 3D, le portrait et les textes */
  function intro() {
    var masthead = $('.masthead');
    var chars = [];
    if (window.SplitText && masthead) {
      chars = SplitText.create(masthead, { type: 'chars', charsClass: 'char' }).chars;
    }
    var bits = $$('[data-hero]');
    var portrait = $('.hero__figure') || $('.hero__portrait');

    gsap.set(chars, { rotateX: -95, yPercent: 35, autoAlpha: 0, transformOrigin: '50% 100%' });
    gsap.set(bits, { autoAlpha: 0, y: 26 });
    if (portrait) gsap.set(portrait, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06, transformOrigin: '50% 100%' });
    doc.classList.remove('pre');

    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    var start = .15;
    tl.from('.header', { yPercent: -100, duration: 1, clearProps: 'transform' }, start)
      .to(chars, {
        rotateX: 0, yPercent: 0, autoAlpha: 1, duration: 1.2, stagger: .045,
        onComplete: function () {
          /* Le nom est arrivé : on retire toute transformation, pour que Safari affiche les lettres comme du texte normal */
          gsap.set(chars, { clearProps: 'transform' });
          if (masthead) masthead.classList.add('is-settled');
          safe(function () { initMasthead(chars); }, 'nom');
        }
      }, start);
    if (portrait) {
      tl.to(portrait, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.1, ease: 'expo.out', clearProps: 'clipPath,transform' }, start + .1)
        .add(function () { portrait.classList.add('is-in'); }, start + .3);
    }
    tl.to(bits, { autoAlpha: 1, y: 0, duration: .8, stagger: .07, clearProps: 'transform' }, start + .3);
  }

  /* Le nom après l'arrivée : sur ordinateur, les lettres s'envolent au défilement et sautillent au survol.
     Sur téléphone et tablette, le nom tient sur deux lignes au-dessus de la photo : il reste immobile, bien lisible. */
  function initMasthead(chars) {
    var hero = $('.hero');
    if (!chars.length || !hero) return;
    gsap.matchMedia().add('(min-width: 901px)', function () {
      gsap.to(chars, {
        /* Les cases des lettres sont plus hautes (voir le CSS) : on garde le même mouvement qu'avant */
        yPercent: function (i) { return -(28 + ((i * 47) % 64)) * .62; },
        rotate: function (i) { return (i % 2 ? 1 : -1) * (3 + (i % 3) * 3); },
        ease: 'none', force3D: false, /* en 2D : évite que Safari dessine les lettres par-dessus la photo */
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .6 }
      });
    });
    if (!finePointer) return;
    chars.forEach(function (c) {
      var yTo = gsap.quickTo(c, 'y', { duration: .55, ease: 'power3' });
      c.addEventListener('pointerenter', function () { c.classList.add('is-hot'); yTo(-parseFloat(getComputedStyle(c).fontSize) * .1); });
      c.addEventListener('pointerleave', function () { c.classList.remove('is-hot'); yTo(0); });
    });
  }

  /* Titres révélés ligne par ligne, avec une légère bascule (refaits après un changement de langue) */
  var splits = new Map();
  function createSplit(el) {
    if (!window.SplitText) return;
    var rec = splits.get(el) || { revealed: false, split: null };
    rec.split = SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true,
      onSplit: function (self) {
        if (rec.revealed) return;
        return gsap.from(self.lines, {
          yPercent: 110, rotate: 2.5, transformOrigin: '0% 0%', duration: 1.2, ease: 'expo.out', stagger: .09,
          scrollTrigger: { trigger: el, start: 'top 90%', once: true, onEnter: function () { rec.revealed = true; } }
        });
      }
    });
    splits.set(el, rec);
  }
  function initSplits() {
    $$('[data-split]').forEach(createSplit);
    document.addEventListener('cj:lang-before', function () {
      splits.forEach(function (rec) { if (rec.split) rec.split.revert(); });
    });
    document.addEventListener('cj:lang', function () {
      splits.forEach(function (rec, el) { createSplit(el); });
    });
  }

  /* « En une phrase » : les mots s'illuminent au fil du défilement */
  function initManifesto() {
    var el = $('.manifesto__text');
    if (!el || !window.SplitText) return;
    var rec = { split: null, tween: null };
    var build = function () {
      rec.split = SplitText.create(el, { type: 'words', wordsClass: 'w' });
      rec.tween = gsap.fromTo(rec.split.words, { opacity: .14 }, {
        opacity: 1, ease: 'none', stagger: .12,
        scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: .4 }
      });
    };
    build();
    document.addEventListener('cj:lang-before', function () {
      if (rec.tween) { if (rec.tween.scrollTrigger) rec.tween.scrollTrigger.kill(); rec.tween.kill(); rec.tween = null; }
      if (rec.split) { rec.split.revert(); rec.split = null; }
    });
    document.addEventListener('cj:lang', build);
  }

  /* Apparitions au défilement */
  function initReveals() {
    var items = $$('[data-reveal]:not([data-reveal="image"])');
    gsap.set(items, { autoAlpha: 0, y: 34 });
    ScrollTrigger.batch(items, {
      start: 'top 92%', once: true,
      onEnter: function (batch) {
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .07, overwrite: true, clearProps: 'transform' });
      }
    });

    /* Photo de l'édito : dévoilée par le petit rideau */
    $$('[data-reveal="image"]').forEach(function (fig) {
      var frame = $('.frame', fig) || fig;
      var img = $('img', frame);
      if (img) gsap.set(img, { autoAlpha: 0 });
      ScrollTrigger.create({ trigger: fig, start: 'top 85%', once: true, onEnter: function () { curtain(frame, 0, true); } });
    });

    $$('[data-speed]').forEach(function (el) {
      var s = parseFloat(el.getAttribute('data-speed')) || .1;
      gsap.fromTo(el, { yPercent: -s * 40 }, {
        yPercent: s * 40, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }

  /* Le trait des étiquettes (« 01 — L'édito »…) se dessine */
  function initKickers() {
    ScrollTrigger.batch($$('.kicker'), {
      start: 'top 92%', once: true,
      onEnter: function (batch) { batch.forEach(function (k) { k.classList.add('is-in'); }); }
    });
  }

  /* La Une : léger effet de profondeur au défilement */
  function initHeroParallax() {
    var hero = $('.hero');
    if (!hero) return;
    gsap.to('.hero__stage', { yPercent: 7, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* Chiffres façon machine à sous : chaque chiffre défile jusqu'à sa valeur */
  function initOdometers() {
    $$('[data-count]').forEach(function (el) {
      var target = String(el.getAttribute('data-count'));
      if (!/^\d+$/.test(target)) return;
      el.classList.add('is-odo');
      el.innerHTML = '<span class="sr-only">' + target + '</span>';
      var strips = target.split('').map(function (digit) {
        var col = document.createElement('span');
        col.className = 'odo';
        col.setAttribute('aria-hidden', 'true');
        var strip = document.createElement('span');
        strip.className = 'odo__strip';
        for (var n = 0; n < 20; n++) {
          var s = document.createElement('span');
          s.textContent = n % 10;
          strip.appendChild(s);
        }
        strip.setAttribute('data-final', String(-(10 + parseInt(digit, 10)) * 5));
        col.appendChild(strip);
        el.appendChild(col);
        return strip;
      });
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: function () {
          strips.forEach(function (strip, i) {
            gsap.fromTo(strip, { yPercent: 0 }, { yPercent: parseFloat(strip.getAttribute('data-final')), duration: 1.6 + i * .3, ease: 'power4.out', delay: i * .08 });
          });
        }
      });
    });
    $$('.bar i').forEach(function (bar) {
      gsap.from(bar, { scaleX: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: bar, start: 'top 95%', once: true } });
    });
  }

  /* Frise du parcours */
  function initTimeline() {
    var progress = $('.timeline__progress');
    var timeline = $('.timeline');
    if (progress && timeline) {
      gsap.fromTo(progress, { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: timeline, start: 'top 62%', end: 'bottom 62%', scrub: .4 }
      });
    }
    $$('.tl').forEach(function (item) {
      ScrollTrigger.create({
        trigger: item, start: 'top 62%',
        onEnter: function () { item.classList.add('is-active'); },
        onLeaveBack: function () { item.classList.remove('is-active'); }
      });
      gsap.from(item.querySelector('.tl__card'), {
        x: 40, autoAlpha: 0, duration: 1.1, ease: 'expo.out', clearProps: 'transform',
        scrollTrigger: { trigger: item, start: 'top 90%', once: true }
      });
    });
  }

  /* Les dossiers : défilement horizontal sur ordinateur, apparition classique ailleurs */
  var casesTrack = null;
  function initCases() {
    var section = $('.cases');
    var pin = section ? $('.cases__pin', section) : null;
    var track = section ? $('.cases__track', section) : null;
    if (!section || !pin || !track) return;
    var tickets = $$('.ticket', track);
    var bar = $('.cases__bar span', section);
    var medias = function () { return $$('.ticket__media img, .ticket__media .app', track); };
    var mm = gsap.matchMedia();

    mm.add(WIDE, function () {
      section.classList.add('is-horizontal');
      casesTrack = track;
      tickets.forEach(function (t) { t.classList.add('is-ready'); });
      gsap.set(medias(), { autoAlpha: 0 });
      var distance = function () { return Math.max(0, track.scrollWidth - innerWidth); };
      var tween = gsap.to(track, {
        x: function () { return -distance(); }, ease: 'none',
        scrollTrigger: {
          trigger: pin, pin: true, start: 'top top', end: function () { return '+=' + distance(); },
          scrub: .7, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: function (self) { if (bar) bar.style.transform = 'scaleX(' + self.progress.toFixed(4) + ')'; }
        }
      });
      /* Les premiers billets se dévoilent à l'arrivée sur la section, les suivants en glissant */
      ScrollTrigger.create({
        trigger: pin, start: 'top 70%', once: true,
        onEnter: function () {
          tickets.forEach(function (t, i) {
            if (t.getBoundingClientRect().left < innerWidth * .95) curtain($('.ticket__media', t), .1 + i * .15);
          });
        }
      });
      tickets.forEach(function (t) {
        ScrollTrigger.create({
          trigger: t, containerAnimation: tween, start: 'left 92%', once: true,
          onEnter: function () { curtain($('.ticket__media', t), 0); }
        });
      });
      return function () {
        section.classList.remove('is-horizontal');
        casesTrack = null;
        $$('.curtain', section).forEach(function (c) { c.remove(); });
        if (bar) bar.style.transform = '';
      };
    });

    mm.add(NARROW, function () {
      gsap.set(tickets, { autoAlpha: 0, y: 70, rotate: function (i) { return i % 2 ? 1.4 : -1.4; } });
      gsap.set(medias(), { autoAlpha: 0 });
      ScrollTrigger.batch(tickets, {
        start: 'top 92%', once: true,
        onEnter: function (batch) {
          gsap.to(batch, {
            autoAlpha: 1, y: 0, rotate: 0, duration: 1.1, ease: 'expo.out', stagger: .1, clearProps: 'transform',
            onComplete: function () { batch.forEach(function (t) { t.classList.add('is-ready'); }); }
          });
          batch.forEach(function (t, i) { curtain($('.ticket__media', t), .25 + i * .1); });
        }
      });
      /* Téléphone : la barre sous les billets montre où l'on en est en faisant glisser */
      var viewport = $('.cases__viewport', section);
      var onSwipe = function () {
        if (!bar || !viewport) return;
        var total = viewport.scrollWidth;
        var p = total > 0 ? Math.min(1, (viewport.scrollLeft + viewport.clientWidth) / total) : 1;
        bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      };
      if (viewport) { viewport.addEventListener('scroll', onSwipe, { passive: true }); onSwipe(); }
      return function () {
        $$('.curtain', section).forEach(function (c) { c.remove(); });
        if (viewport) viewport.removeEventListener('scroll', onSwipe);
        if (bar) bar.style.transform = '';
      };
    });
  }

  /* À l'école : les copies se posent sur le bureau l'une après l'autre, puis le tampon « EFAP » s'abat */
  function initSchool() {
    var copies = $$('.copy');
    if (!copies.length) return;
    var stamps = $$('.copy__stamp');
    gsap.set(copies, { autoAlpha: 0, y: 90, rotate: function (i) { return [-5, 4, -3][i % 3]; } });
    gsap.set(stamps, { autoAlpha: 0, scale: 2.6, rotate: -26 });
    gsap.set($$('.copy__media img, .copy__media .reel'), { autoAlpha: 0 });
    ScrollTrigger.batch(copies, {
      start: 'top 88%', once: true,
      onEnter: function (batch) {
        gsap.to(batch, {
          autoAlpha: 1, y: 0, rotate: 0, duration: 1.2, ease: 'expo.out', stagger: .14, clearProps: 'transform',
          onComplete: function () { batch.forEach(function (c) { c.classList.add('is-ready'); }); }
        });
        batch.forEach(function (c, i) {
          curtain($('.copy__media', c), .25 + i * .14);
          var stamp = $('.copy__stamp', c);
          if (stamp) gsap.to(stamp, { autoAlpha: 1, scale: 1, rotate: 0, duration: .42, ease: 'power4.in', delay: .85 + i * .14 });
        });
      }
    });
  }

  /* Hors-champ : les mots glissent avec le défilement */
  function initPassions() {
    var section = $('.passions');
    if (!section) return;
    $$('.passions__row').forEach(function (row) {
      var dir = parseFloat(row.getAttribute('data-dir')) || -1;
      gsap.fromTo(row, { xPercent: dir < 0 ? 0 : -18 }, {
        xPercent: dir < 0 ? -18 : 0, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: .6 }
      });
    });
  }

  /* Bandeaux : défilent toujours dans le même sens, accélèrent et penchent un peu quand on fait défiler la page.
     Sur ordinateur, la galerie des dossiers penche aussi légèrement. */
  function initMarquees() {
    var anims = [];
    $$('.marquee__track').forEach(function (track) {
      if (!track.getAnimations) return;
      var a = track.getAnimations()[0];
      if (a) anims.push(a);
    });
    var skews = $$('.marquee__group').map(function (g) { return gsap.quickTo(g, 'skewX', { duration: .5, ease: 'power3' }); });
    var lastY = window.scrollY;
    var boost = 0;
    var vel = 0;
    var rate = 1;
    var trackSkew = 0;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      var d = y - lastY;
      boost = Math.min(boost + Math.abs(d) / 120, 3);
      vel = gsap.utils.clamp(-60, 60, vel * .5 + d);
      lastY = y;
    }, { passive: true });
    gsap.ticker.add(function () {
      boost *= .9;
      vel *= .88;
      if (Math.abs(vel) < .05) vel = 0;
      var target = 1 + boost;
      rate += (target - rate) * .1;
      if (Math.abs(rate - 1) < .002) rate = 1;
      anims.forEach(function (a) { if (a.playbackRate !== rate) a.playbackRate = rate; });
      var skew = gsap.utils.clamp(-7, 7, -vel * .18);
      skews.forEach(function (fn) { fn(skew); });
      if (casesTrack) {
        var ts = gsap.utils.clamp(-3, 3, -vel * .06);
        if (Math.abs(ts - trackSkew) > .01) { trackSkew = ts; gsap.set(casesTrack, { skewX: ts }); }
      }
    });
  }

  /* Projecteur du mode Backstage et boutons aimantés (ordinateur uniquement).
     Le curseur reste celui de l'ordinateur : pas de cercle qui suit la souris. */
  function initPointer() {
    if (!finePointer) return;
    var spot = $('.spotlight');
    var raf = 0;
    var mx = 0;
    var my = 0;
    if (spot) {
      window.addEventListener('pointermove', function (e) {
        mx = e.clientX; my = e.clientY;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          spot.style.setProperty('--mx', mx + 'px');
          spot.style.setProperty('--my', my + 'px');
          raf = 0;
        });
      }, { passive: true });
    }
    if (!animate) return;
    $$('[data-magnetic]').forEach(function (el) {
      var bx = gsap.quickTo(el, 'x', { duration: .6, ease: 'power3' });
      var by = gsap.quickTo(el, 'y', { duration: .6, ease: 'power3' });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        bx((e.clientX - r.left - r.width / 2) * .28);
        by((e.clientY - r.top - r.height / 2) * .38);
      });
      el.addEventListener('pointerleave', function () { bx(0); by(0); });
    });
  }

  /* Statistiques de visite Vercel (anonymes, sans cookies) : seulement en ligne */
  function analytics() {
    if (!/^https?:$/.test(location.protocol) || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    var s = document.createElement('script');
    s.defer = true;
    s.src = '/_vercel/insights/script.js';
    document.head.appendChild(s);
  }

  /* ---------- Garde-fous : si une animation plante, on affiche tout ---------- */
  var failed = false;
  function safe(fn, name) {
    try { fn(); } catch (err) {
      failed = true;
      if (window.console && console.warn) console.warn('[portfolio] ' + name + ' :', err);
    }
  }
  function revealAll() {
    doc.classList.remove('pre');
    $$('.curtain, .flip-clone, .flip-backdrop').forEach(function (c) { c.remove(); });
    $$('.kicker').forEach(function (k) { k.classList.add('is-in'); });
    $$('.ticket, .copy').forEach(function (t) { t.classList.add('is-ready'); });
    var fig = $('.hero__figure');
    if (fig) fig.classList.add('is-in');
    var mast = $('.masthead');
    if (mast) mast.classList.add('is-settled');
    var wipe = $('.wipe');
    if (wipe) wipe.classList.remove('is-active');
    var caseEl = $('#case');
    if (caseEl) caseEl.style.visibility = '';
    if (!hasGSAP) return;
    try {
      gsap.killTweensOf('*');
      gsap.set($$('[data-reveal], [data-hero], .header, .ticket, .tl__card, .hero__figure, .masthead .char, .line, .manifesto .w, .frame, .frame img, .ticket__media img, .ticket__media .app, .copy, .copy__stamp, .copy__media img, .copy__media .reel, .case__opener-poster, .case__opener .app, .case__opener .reel, .case__opener-text > *, .case__wrap > *, .case__shot img, .wipe, #menu'), {
        clearProps: 'opacity,visibility,transform,clipPath'
      });
      $$('.odo__strip').forEach(function (s) { gsap.set(s, { yPercent: parseFloat(s.getAttribute('data-final')) || 0 }); });
    } catch (e) { /* rien */ }
  }

  /* ---------- Démarrage ---------- */
  function boot() {
    clearTimeout(window.__cjSafety);
    safe(function () { I18N.init(); if (I18N.lang === 'en') I18N.apply('en'); }, 'langue');
    safe(function () { Theme.init(); }, 'thème');
    safe(function () { Wipe.init(); }, 'rideau');
    safe(function () { Menu.init(); }, 'menu');
    safe(initLangToggle, 'bouton de langue');
    safe(initAnchors, 'liens');
    safe(initScrollUI, 'en-tête');
    safe(initAccordions, 'missions');
    safe(initCopy, 'copie');
    safe(renderQuotes, 'recommandations');
    safe(function () { Case.init(); }, 'dossiers');
    safe(analytics, 'statistiques');

    if (!animate) {
      doc.classList.remove('pre');
      $$('.tl').forEach(function (item) { item.classList.add('is-active'); });
      safe(initPointer, 'souris');
      return;
    }

    doc.classList.add('anim');
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });

    var fontsReady = document.fonts && document.fonts.ready
      ? Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 800); })])
      : Promise.resolve();

    fontsReady.then(function () {
      safe(intro, 'intro');
      safe(initSplits, 'titres');
      safe(initManifesto, 'phrase');
      safe(initReveals, 'apparitions');
      safe(initKickers, 'étiquettes');
      safe(initHeroParallax, 'profondeur');
      safe(initOdometers, 'compteurs');
      safe(initTimeline, 'frise');
      safe(initCases, 'billets');
      safe(initSchool, 'école');
      safe(initPassions, 'passions');
      safe(initMarquees, 'bandeaux');
      safe(initPointer, 'souris');
      if (failed) { revealAll(); return; }
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      /* Recalcule les positions quand les photos ou les polices finissent de charger */
      window.addEventListener('load', refreshSoon);
      if (document.fonts) {
        if (document.fonts.ready) document.fonts.ready.then(refreshSoon);
        if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', refreshSoon);
      }
      $$('img[loading="lazy"]').forEach(function (img) {
        if (!img.complete) img.addEventListener('load', refreshSoon, { once: true });
      });
    }).catch(revealAll);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
