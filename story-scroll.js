/* story-scroll.js — typewriter na sumusunod sa scroll.
   Pababa ng scroll: nagta-type ang teksto pagpasok sa screen.
   Pataas / paglabas sa screen: nagba-backspace (binubura mula sa dulo). Walang pin, tuloy-tuloy ang scroll. */
(function () {
  "use strict";

  /* ===== MGA SETTING (dito palitan ang bilis) =====
     TYPE_CPS  = ilang LETRA kada SEGUNDO ang nagta-type.  Mas MABABA = mas MABAGAL.  (hal. 30 = mabagal, 70 = katamtaman, 120 = mabilis)
     ERASE_CPS = ilang letra kada segundo ang nabubura.    Mas mababa = mas mabagal mawala. */
  var TYPE_CPS = 120;
  var ERASE_CPS = 70;

  function init() {
    // sariling minimal na style, para gumana kahit wala ang sroll.css
    var st = document.createElement("style");
    st.textContent = ".tc{opacity:0}.tc.is-typed{opacity:1}.tc.is-current{position:relative}" +
      ".tc.is-current::after{content:'';position:absolute;right:-2px;top:.15em;width:2px;height:1em;background:currentColor;pointer-events:none;animation:sst-caret 1s steps(1) infinite}" +
      "@keyframes sst-caret{50%{opacity:0}}";
    document.head.appendChild(st);

    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var seg = (typeof Intl !== "undefined" && Intl.Segmenter) ? new Intl.Segmenter("en", { granularity: "grapheme" }) : null;
    var graphemes = function (s) { return seg ? Array.from(seg.segment(s), function (x) { return x.segment; }) : Array.from(s); };
    var sel = ".head h2, .head h3, .t, .rt, p, .cen, .cry, figcaption, .foot em, .sig";
    var root = document.querySelector(".paper") || document.body;

    /* 1) hatiin sa letra (inline span, walang pagbabago sa layout) */
    var items = [];
    Array.prototype.slice.call(root.querySelectorAll(sel)).filter(function (el) { return !el.closest(".btn"); }).forEach(function (el) {
      if (!el.textContent.trim()) return;
      var chars = [], nodes = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) if (n.nodeValue) nodes.push(n);
      nodes.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          graphemes(part).forEach(function (g) {
            var sp = document.createElement("span"); sp.className = "tc"; sp.textContent = g;
            frag.appendChild(sp); chars.push(sp);
          });
        });
        node.parentNode.replaceChild(frag, node);
      });
      items.push({ el: el, chars: chars, shown: 0, target: 0 });
    });

    if (reduce) { items.forEach(function (it) { it.chars.forEach(function (c) { c.classList.add("is-typed"); }); }); return; }

    var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
    var active = false, looping = false, caretEl = null;

    /* 2) kalkulahin ang target na bilang ng letra mula sa posisyon sa screen
          - Pumapasok: ang teksto ay natatapos i-type pagdating ng ibaba nito sa screen
            (kaya ang anumang buong nakikita ay buo ring naka-type).
          - Lumalabas sa itaas: nabubura lang kapag halos wala na sa screen (mas mabagal mawala).
          - Dulo ng pahina (hal. baybayin sa ibaba, lalo na sa mobile): laging buo ang nasa screen. */
    function computeTargets() {
      var vh = window.innerHeight;
      var doc = document.documentElement;
      var atBottom = (window.pageYOffset || doc.scrollTop || 0) + vh >= doc.scrollHeight - 6;
      items.forEach(function (it) {
        var r = it.el.getBoundingClientRect();
        var enterSpan = Math.max(Math.min(r.height, vh * 0.45), 1);  // gaano kalayo ng scroll bago mabuo ang pag-type
        var exitSpan = Math.max(Math.min(r.height, vh * 0.06), 1);   // gaano kalayo ng scroll bago tuluyang mabura
        var pin = (vh - r.top) / enterSpan;             // pumapasok: nagta-type
        var pout = r.bottom / exitSpan;                  // lumalabas sa itaas: nagba-backspace
        if (atBottom && r.top < vh && r.bottom > 0) pin = 1;
        it.target = Math.round(clamp(Math.min(pin, pout)) * it.chars.length);
      });
    }

    /* 3) lumapit nang dahan-dahan sa target (bilis ayon sa TYPE_CPS / ERASE_CPS, hindi sa bilis ng scroll) */
    var last = 0;
    function step(ts) {
      var dt = last ? Math.min((ts - last) / 1000, 0.05) : 1 / 60;
      last = ts;
      var moving = false, caretCand = null;
      items.forEach(function (it) {
        var diff = it.target - it.shown;
        if (diff !== 0) {
          moving = true;
          it.acc = (it.acc || 0) + (diff > 0 ? TYPE_CPS : ERASE_CPS) * dt;
          var s = Math.min(Math.abs(diff), Math.floor(it.acc));
          if (s > 0) {
            it.acc -= s;
            if (diff > 0) { for (var i = 0; i < s; i++) it.chars[it.shown + i].classList.add("is-typed"); it.shown += s; }
            else { for (var j = 0; j < s; j++) it.chars[it.shown - 1 - j].classList.remove("is-typed"); it.shown -= s; }
          }
        } else { it.acc = 0; }
        if (it.shown > 0 && it.shown < it.chars.length && !caretCand) caretCand = it.chars[it.shown - 1];
      });
      if (caretEl !== caretCand) {
        if (caretEl) caretEl.classList.remove("is-current");
        if (caretCand) caretCand.classList.add("is-current");
        caretEl = caretCand;
      }
      if (moving) requestAnimationFrame(step); else { looping = false; last = 0; }
    }
    function update() {
      if (!active) return;
      computeTargets();
      if (!looping) { looping = true; requestAnimationFrame(step); }
    }
    var ticking = false;
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); } }
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    window.addEventListener("orientationchange", req);
    window.addEventListener("load", req);   // nagbabago ang taas ng pahina kapag na-load na ang video/font
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(req);

    function start() { active = true; update(); }
    if (document.querySelector(".preloader")) document.addEventListener("preloader-done", start, { once: true });
    else start();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
