/* easter-eggs.js — mga nakatagong tuklas (Easter eggs) para sa Sigaw ng Himagsikan.
   - Vanilla JS lang. Isang IIFE na may init guard (walang dobleng listener).
   - Kusang humahanap ng "mount point" sa bawat pahina; kapag wala, walang ginagawa.
   - Hindi ginagalaw ang umiiral na code: ang background music ay pini-pause lang
     kapag tumutunog ang egg at itinutuloy lang kung tayo ang nag-pause.
   Load gamit ang <script defer> PAGKATAPOS ng interactive.js. */
(function () {
  "use strict";
  if (window.__eeInit) return;
  window.__eeInit = true;

  var doc = document, root = doc.documentElement;

  /* ---------- Mga file (relative path, gumagana sa GitHub Pages) ---------- */
  var DIR = "eastereggs/";
  /* Eksaktong pangalan ng file sa folder na eastereggs/ (may espasyo ang dalawang audio;
     ini-encode ang path para gumana sa GitHub Pages). */
  var FILES = {
    speech: encodeURI(DIR + "bonifacio speech.mp3"),
    ina: encodeURI(DIR + "ina ng katipunan.mp3"),
    video: encodeURI(DIR + "eastereggvid1.mp4"),
    flag: encodeURI(DIR + "katipunanflag.jpeg"),
    cedula: encodeURI(DIR + "cedula-go.webp")
  };

  /* ---------- Maliliit na helper ---------- */
  function el(tag, cls, attrs) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (attrs) for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
    return n;
  }
  function noop() {}

  /* ---------- Mga icon: brass / wax-seal medallion na may ukit na guhit ---------- */
  function medallion(id, glyph, extra) {
    return '<svg class="ee-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<radialGradient id="ee-b-' + id + '" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#e8cd8c"/><stop offset=".55" stop-color="#b18a50"/><stop offset="1" stop-color="#6e4f26"/></radialGradient>' +
      '<radialGradient id="ee-p-' + id + '" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#f8efd9"/><stop offset="1" stop-color="#dcc79a"/></radialGradient>' +
      '</defs>' +
      '<circle cx="24" cy="24" r="22.5" fill="url(#ee-b-' + id + ')" stroke="#3a2410" stroke-width="1"/>' +
      '<circle cx="24" cy="24" r="20" fill="none" stroke="#3a2410" stroke-opacity=".55" stroke-width=".7" stroke-dasharray="1.2 1.8"/>' +
      '<circle cx="24" cy="24" r="17" fill="url(#ee-p-' + id + ')" stroke="#5a3f1c" stroke-width=".9"/>' +
      '<g class="ee-glyph" fill="none" stroke="#3a2410" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' + glyph + '</g>' +
      (extra || "") + '</svg>';
  }
  /* equalizer na iginuguhit mismo sa icon (lumalabas lang kapag tumutunog) */
  var EQ = '<g class="ee-eq" fill="#853d2b" stroke="#3a2410" stroke-width=".5">' +
    '<rect x="17.5" y="18" width="3.6" height="15" rx=".8"/><rect x="22.2" y="18" width="3.6" height="15" rx=".8"/><rect x="26.9" y="18" width="3.6" height="15" rx=".8"/></g>';

  var GLYPH = {
    /* A: panulat at tinteru */
    quill: '<path d="M32 11c-7 1.5-12 7.5-13 15-.3 2-.2 3.6.3 5l2.2-1.2c6-1.6 10.4-8.4 10.5-18.8z" fill="#3a2410" fill-opacity=".14"/>' +
      '<path d="M31.5 12 21.5 31M26 17.5l3.5 1.5M23.8 21.8l4 1.6M22.2 25.6l3.2 1.2"/>' +
      '<path d="M21.5 31 23.6 34" /><path d="M19 38.5h10.5v-2.2c0-1-.8-1.8-1.8-1.8h-6.9c-1 0-1.8.8-1.8 1.8z" fill="#3a2410" fill-opacity=".55"/>',
    /* B: nakatiklop na watawat ng Katipunan sa tikin */
    flag: '<path d="M17 36V12"/><circle cx="17" cy="11.2" r="1.1" fill="#3a2410"/>' +
      '<path d="M17.8 13.2c4-1.6 7.2 1.5 11.2 0s4.4-.4 4.4-.4v11.8s-.4-.8-4.4.4-7.2-1.6-11.2 0z" fill="#853d2b" stroke="#3a2410"/>' +
      '<g stroke="#f8efd9" stroke-width=".95"><path d="M20.4 16.6v4.8M23 16.6l-2.2 2.4 2.2 2.4"/><path d="M24.9 16.4v4.8M27.4 16.4l-2.2 2.4 2.2 2.4"/><path d="M29.2 16.2v4.8M31.6 16.2l-2.2 2.4 2.2 2.4"/></g>',
    /* C: nakatiklop na dokumento na may wax seal */
    doc: '<path d="M15.5 12h14l5 5v19h-19z" fill="#f8efd9" stroke="#3a2410"/><path d="M29.5 12v5h5"/>' +
      '<path d="M18.5 21h12M18.5 25h12M18.5 29h6" stroke-width=".9"/>' +
      '<circle cx="31.5" cy="32.5" r="5.2" fill="#853d2b" stroke="#4b1311"/><circle cx="31.5" cy="32.5" r="3" fill="none" stroke="#e8b0a0" stroke-width=".7"/><path d="M30.2 31.4l2.6 2.2M32.8 31.4l-2.6 2.2" stroke="#e8b0a0" stroke-width=".7"/>',
    /* D: ukit na parol / lantern */
    lantern: '<path d="M21 14.5a3 3 0 0 1 6 0"/><path d="M19 17.5h10l-1.6-3h-6.8z" fill="#3a2410" fill-opacity=".35"/>' +
      '<path d="M20 17.5 18.2 32h11.6L28 17.5" fill="#f8efd9" fill-opacity=".6"/>' +
      '<path d="M24 20.5c-2.3 3-2.6 5.2 0 7 2.6-1.8 2.3-4 0-7z" fill="#d9a441" stroke="#853d2b"/>' +
      '<path d="M17 32h14v3.2H17zM22 17.5l-.6 14.5M26 17.5l.6 14.5" />',
    /* E: antigong film reel */
    reel: '<circle cx="24" cy="23" r="10.5" fill="#f8efd9" fill-opacity=".5"/><circle cx="24" cy="23" r="2.2" fill="#3a2410"/>' +
      '<circle cx="24" cy="16.2" r="2.1"/><circle cx="30.5" cy="21" r="2.1"/><circle cx="28" cy="28.6" r="2.1"/><circle cx="20" cy="28.6" r="2.1"/><circle cx="17.5" cy="21" r="2.1"/>' +
      '<path d="M16 36.5h16M19 36.5l-1.8 3M29 36.5l1.8 3"/>'
  };

  var ICON_PAUSE = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><rect x="2.5" y="2" width="3.2" height="10" rx=".6"/><rect x="8.3" y="2" width="3.2" height="10" rx=".6"/></svg>';
  var ICON_PLAY = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M3.5 1.8v10.4L12 7z"/></svg>';
  var ICON_STOP = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><rect x="2.5" y="2.5" width="9" height="9" rx=".8"/></svg>';

  /* ---------- Hindi pagpapagalaw ng pahina gamit ang keyboard habang nasa egg ----------
     Ang transitions.js at interactive.js ay humuhuli ng Space/Arrow para magpalit ng pahina.
     Habang nakatutok ang keyboard sa egg o bukas ang popup, pansamantalang dini-disable
     ang mga .gz-arrow (ginagalang ito ng transitions.js) at hinaharang ang keydown sa egg. */
  var navKeys = {}, arrows = [], arrowsSaved = [];
  function navCount() { var n = 0; for (var k in navKeys) if (navKeys[k]) n++; return n; }
  function setNav(key, on) {
    var had = navCount() > 0;
    navKeys[key] = !!on;
    var has = navCount() > 0;
    if (!had && has) {
      arrows = [].slice.call(doc.querySelectorAll(".gz-arrow"));
      arrowsSaved = arrows.map(function (b) { return b.disabled; });
      arrows.forEach(function (b) { b.disabled = true; });
    } else if (had && !has) {
      arrows.forEach(function (b, i) { b.disabled = arrowsSaved[i]; });
      arrows = []; arrowsSaved = [];
    }
  }
  function stopKeys(node) { node.addEventListener("keydown", function (e) { e.stopPropagation(); }); }

  /* ---------- Background music (hindi ginagalaw ang code nito) ---------- */
  var bgList = [doc.getElementById("homeMusic"), doc.getElementById("contentMusic")].filter(Boolean);
  var bgPaused = [];
  function pauseBg() {
    bgList.forEach(function (a) {
      if (!a.paused && bgPaused.indexOf(a) === -1) { a.pause(); bgPaused.push(a); }
    });
  }
  function resumeBg() {
    var list = bgPaused; bgPaused = [];
    list.forEach(function (a) { var p = a.play(); if (p && p.catch) p.catch(noop); });
  }

  /* ---------- Isang media lang ang puwedeng tumunog ---------- */
  var active = null; // { halt: fn }
  function startMedia(owner) {
    var prev = active; active = null;
    if (prev && prev !== owner) prev.halt();
    active = owner;
    pauseBg();
  }
  function endMedia(owner) {
    if (active === owner) { active = null; resumeBg(); }
  }
  function stopActive() { // hal. pagbukas ng photo popup: ihinto ang anumang egg audio
    var prev = active; active = null;
    if (prev) { prev.halt(); resumeBg(); }
  }

  /* ---------- Trigger button ---------- */
  function makeTrigger(label, svg) {
    var b = el("button", "ee-btn", { type: "button", "aria-label": label });
    b.innerHTML = svg;
    return b;
  }
  function makeWrap(id, posCls, flip) {
    var w = el("span", "ee-wrap " + (posCls || "") + (flip ? " ee-flip" : ""), { "data-ee": id });
    stopKeys(w);
    return w;
  }

  /* ---------- AUDIO egg (A: Homepage, D: Salaysay) ---------- */
  function audioEgg(cfg, mount) {
    var wrap = makeWrap(cfg.id, cfg.pos, cfg.flip);
    var btn = makeTrigger(cfg.label, medallion(cfg.id, cfg.glyph, EQ));
    var ctl = el("span", "ee-ctl", { role: "group", "aria-label": cfg.ctlLabel });
    var pauseB = el("button", "", { type: "button", "aria-label": cfg.pauseLabel });
    var stopB = el("button", "", { type: "button", "aria-label": cfg.stopLabel });
    pauseB.innerHTML = ICON_PAUSE; stopB.innerHTML = ICON_STOP;
    ctl.appendChild(pauseB); ctl.appendChild(stopB);
    wrap.appendChild(btn); wrap.appendChild(ctl);

    var audio = null, state = "idle";
    var owner = { halt: function () { stop(true); } };

    function render(s) {
      state = s;
      wrap.classList.toggle("ee-playing", s === "playing");
      wrap.classList.toggle("ee-paused", s === "paused");
      ctl.classList.toggle("ee-on", s !== "idle");
      pauseB.innerHTML = s === "playing" ? ICON_PAUSE : ICON_PLAY;
      pauseB.setAttribute("aria-label", s === "playing" ? cfg.pauseLabel : cfg.resumeLabel);
    }
    function ensureAudio() {
      if (audio) return audio;
      audio = new Audio();
      audio.preload = "none";
      audio.src = cfg.src;
      audio.addEventListener("ended", function () { render("idle"); try { audio.currentTime = 0; } catch (e) {} endMedia(owner); });
      audio.addEventListener("error", function () { render("idle"); endMedia(owner); });
      return audio;
    }
    function play() {
      var a = ensureAudio();
      startMedia(owner);
      render("playing");
      var p = a.play();
      if (p && p.catch) p.catch(function () { render("idle"); endMedia(owner); });
    }
    function pause() {
      if (!audio) return;
      audio.pause(); render("paused"); endMedia(owner);
    }
    function stop(silent) {
      if (audio) { audio.pause(); try { audio.currentTime = 0; } catch (e) {} }
      render("idle");
      if (!silent) endMedia(owner);
    }

    btn.addEventListener("click", function () {
      if (state === "playing") pause(); else play();
    });
    pauseB.addEventListener("click", function () { if (state === "playing") pause(); else play(); });
    stopB.addEventListener("click", function () { stop(false); });

    render("idle");
    mount(wrap);
    return wrap;
  }

  /* ---------- Popup (larawan / video) ---------- */
  var FOCUSABLE = 'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])';

  function createModal(cfg) {
    var overlay = el("div", "ee-overlay", { role: "dialog", "aria-modal": "true", "aria-labelledby": "ee-t-" + cfg.id, "data-ee-modal": cfg.id });
    overlay.setAttribute("aria-hidden", "true");
    var panel = el("div", "ee-panel" + (cfg.video ? " ee-panel--video" : ""), { tabindex: "-1" });
    var close = el("button", "ee-close", { type: "button", "aria-label": cfg.closeLabel });
    close.innerHTML = "&times;";
    panel.appendChild(close);
    var body = el("div");
    body.innerHTML = cfg.html;
    panel.appendChild(body);
    overlay.appendChild(panel);
    stopKeys(overlay);

    var trigger = null, isOpen = false, hideTimer = null, media = null;
    var owner = { halt: function () { if (media) media.pause(); } };

    function lockScroll(on) {
      root.classList.toggle("ee-lock", on);
      if (on) {
        var sbw = window.innerWidth - root.clientWidth;
        root.style.setProperty("--ee-sbw", Math.max(sbw, 0) + "px");
      } else {
        root.style.removeProperty("--ee-sbw");
      }
    }
    function open(from) {
      if (isOpen) return;
      isOpen = true; trigger = from || doc.activeElement;
      stopActive();                         // ihinto ang anumang egg audio/video
      clearTimeout(hideTimer);
      if (!overlay.parentNode) doc.body.appendChild(overlay);
      overlay.setAttribute("aria-hidden", "false");
      lockScroll(true); setNav("modal", true);
      void overlay.offsetWidth;             // reflow para gumana ang fade-in
      overlay.classList.add("ee-open");
      close.focus({ preventScroll: true });
    }
    function closeIt() {
      if (!isOpen) return;
      isOpen = false;
      if (media) { media.pause(); try { media.currentTime = 0; } catch (e) {} endMedia(owner); }
      overlay.classList.remove("ee-open");
      overlay.setAttribute("aria-hidden", "true");
      lockScroll(false); setNav("modal", false);
      hideTimer = setTimeout(function () { if (overlay.parentNode && !isOpen) overlay.parentNode.removeChild(overlay); }, 280);
      if (trigger && trigger.focus) trigger.focus({ preventScroll: true });
      trigger = null;
    }

    close.addEventListener("click", closeIt);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeIt(); });
    overlay.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); closeIt(); return; }
      if (e.key !== "Tab") return;
      var list = [].slice.call(panel.querySelectorAll(FOCUSABLE)).filter(function (n) { return n.offsetParent !== null || n === close; });
      if (!list.length) { e.preventDefault(); return; }
      var first = list[0], last = list[list.length - 1], cur = doc.activeElement;
      if (e.shiftKey && (cur === first || cur === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && cur === last) { e.preventDefault(); first.focus(); }
      else if (!panel.contains(cur)) { e.preventDefault(); first.focus(); }
    });

    if (cfg.video) {
      media = body.querySelector("video");
      media.addEventListener("play", function () { startMedia(owner); });
      media.addEventListener("pause", function () { endMedia(owner); });
      media.addEventListener("ended", function () { endMedia(owner); });
    }
    return { open: open, close: closeIt, isOpen: function () { return isOpen; } };
  }

  /* ---------- PHOTO egg (B: Kronolohiya, C: Lokasyon) ---------- */
  function photoEgg(cfg, mount) {
    var wrap = makeWrap(cfg.id, cfg.pos, cfg.flip);
    var btn = makeTrigger(cfg.label, medallion(cfg.id, cfg.glyph));
    wrap.appendChild(btn);
    var html =
      '<figure class="ee-fig">' +
      '<div class="ee-img-wrap"><img src="' + cfg.src + '" alt="' + cfg.alt + '" decoding="async"></div>' +
      '<figcaption class="ee-cap"><h3 id="ee-t-' + cfg.id + '">' + cfg.title + '</h3>' +
      cfg.text.map(function (t) { return "<p>" + t + "</p>"; }).join("") +
      '</figcaption></figure>';
    var modal = createModal({ id: cfg.id, closeLabel: "Isara", html: html });
    btn.addEventListener("click", function () { modal.open(btn); });
    mount(wrap);
  }

  /* ---------- VIDEO egg (E: Hatol) ---------- */
  function videoEgg(cfg, mount) {
    var wrap = makeWrap(cfg.id, cfg.pos, cfg.flip);
    var btn = makeTrigger(cfg.label, medallion(cfg.id, cfg.glyph));
    wrap.appendChild(btn);
    var html = '<h3 id="ee-t-' + cfg.id + '" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap" aria-label="' + cfg.dialogLabel + '"></h3>' +
      '<div class="ee-video-box"><video controls playsinline preload="metadata" src="' + cfg.src + '"></video></div>';
    var modal = createModal({ id: cfg.id, closeLabel: "Isara", html: html, video: true });
    btn.addEventListener("click", function () { modal.open(btn); });
    mount(wrap);
  }

  /* ---------- Mount points (hinahanap sa bawat pahina) ---------- */
  function slideOf(node) { return node ? node.closest(".gz-slide") : null; }
  function appendTo(parent) { return function (w) { parent.appendChild(w); }; }

  function init() {
    var made = 0;
    function once(id) { return !doc.querySelector('[data-ee="' + id + '"]'); }

    /* A — HOMEPAGE: talumpati ni Bonifacio (ang tanging egg sa homepage) */
    var paper = doc.querySelector("main.paper");
    if (paper && once("speech")) {
      root.classList.add("ee-home");
      audioEgg({
        id: "speech", src: FILES.speech, glyph: GLYPH.quill, pos: "ee-abs ee-pos-home",
        label: "Nakatagong tuklas: pakinggan ang talumpati",
        ctlLabel: "Kontrol ng audio", pauseLabel: "I-pause ang audio", resumeLabel: "Ituloy ang audio", stopLabel: "Ihinto ang audio"
      }, appendTo(paper));
      made++;
    }

    /* B — KRONOLOHIYA: watawat ng Katipunan */
    var tl = doc.querySelector(".gz-timeline"), tlSlide = slideOf(tl);
    if (tlSlide && once("flag")) {
      photoEgg({
        id: "flag", src: FILES.flag, glyph: GLYPH.flag, pos: "ee-abs ee-pos-slide-l",
        label: "Nakatagong tuklas: ang watawat ng Katipunan",
        alt: "Pulang telang watawat na may tatlong puting letrang K",
        title: "Watawat ng Katipunan",
        text: [
          "Pulang tela ang ginamit sa isang unang watawat ng Katipunan, at ang mga puting letrang &ldquo;K&rdquo; ay tumutukoy sa Kataastaasang Kagalanggalang na Katipunan ng mga Anak ng Bayan, ang lihim na samahang itinatag noong 1892.",
          "Naging sagisag ang watawat ng lihim na kilusan at ng layunin nitong makamit ang kalayaan mula sa Espanya. Ipinapakita ng larawan ang pulang telang may tatlong puting &ldquo;K&rdquo;."
        ]
      }, appendTo(tlSlide));
      made++;
    }

    /* C — LOKASYON: cedula personal */
    var lk = doc.querySelector("main .lk"), lkSlide = slideOf(lk);
    if (lkSlide && once("cedula")) {
      photoEgg({
        id: "cedula", src: FILES.cedula, glyph: GLYPH.doc, pos: "ee-abs ee-pos-slide",
        label: "Nakatagong tuklas: ang cedula personal",
        alt: "Cedula Personal para sa taong 1896",
        title: "Cedula Personal, 1896",
        text: [
          "Ang cedula personal ay sertipiko ng buwis at pagkakakilanlan na kailangang dalhin ng mga nasa hustong gulang sa panahon ng pamamahala ng Espanya. Nakatali ito sa pangongolekta ng buwis at sa kontrol ng pamahalaang kolonyal sa mga mamamayan.",
          "Sa mga salaysay tungkol sa Sigaw noong Agosto 1896, ang pagpunit ng cedula ang naging sagisag ng pagtalikod sa kapangyarihan ng Espanya.",
          "Ang larawan ay nagpapakita ng isang Cedula Personal para sa taong 1896."
        ]
      }, appendTo(lkSlide));
      made++;
    }

    /* D — SALAYSAY: Gregoria de Jesus (katabi ng kaniyang seksiyon) */
    var names = [].slice.call(doc.querySelectorAll(".sl-name")).filter(function (n) { return /Gregoria/i.test(n.textContent); });
    var gHost = names.length ? names[0].closest(".sl-half") : null;
    if (gHost && once("ina")) {
      gHost.classList.add("ee-host");
      audioEgg({
        id: "ina", src: FILES.ina, glyph: GLYPH.lantern, pos: "ee-abs ee-pos-gregoria", flip: true,
        label: "Nakatagong tuklas: pakinggan ang tungkol kay Gregoria de Jesus",
        ctlLabel: "Kontrol ng audio", pauseLabel: "I-pause ang audio", resumeLabel: "Ituloy ang audio", stopLabel: "Ihinto ang audio"
      }, appendTo(gHost));
      made++;
    }

    /* E — HATOL: video */
    var ht = [].slice.call(doc.querySelectorAll(".ht-page")), htSlide = ht.length ? slideOf(ht[ht.length - 1]) : null;
    if (htSlide && once("video")) {
      videoEgg({
        id: "video", src: FILES.video, glyph: GLYPH.reel, pos: "ee-abs ee-pos-slide",
        label: "Nakatagong tuklas: panoorin ang video",
        dialogLabel: "Nakatagong video"
      }, appendTo(htSlide));
      made++;
    }

    /* Keyboard focus ring: huwag hayaang magpalit ng pahina ang Space/Arrow habang nasa egg */
    if (made) {
      doc.addEventListener("focusin", function (e) {
        var t = e.target, vis = false;
        if (!t || !t.closest || !t.closest("[data-ee]")) return;
        try { vis = t.matches(":focus-visible"); } catch (err) { vis = false; }
        if (vis) setNav("focus", true);
      });
      doc.addEventListener("focusout", function () { setNav("focus", false); });
      /* Iwan ang pahina nang tahimik: ihinto ang egg media at ibalik ang background music */
      window.addEventListener("pagehide", function () { stopActive(); });
    }
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
