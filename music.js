const homeMusic = document.getElementById("homeMusic");
const contentMusic = document.getElementById("contentMusic");

// HOMEPAGE MUSIC
if (homeMusic) {
    homeMusic.volume = 0.3;

    // Ang transitions.js ang humahawak sa click ng Tuklasin (hindi tumatakbo ang onclick),
    // kaya dito na itinatakda: pagbisita sa HOME = bagong simula ng content music.
    try {
        sessionStorage.setItem("playContentMusic", "true");
        sessionStorage.removeItem("contentMusicTime");
        sessionStorage.removeItem("contentMusicSavedAt");
        sessionStorage.removeItem("contentMusicPlaying");
    } catch (e) {}

    document.addEventListener("preloader-done", function () {
        homeMusic.currentTime = 13; // Start at 0:13

        homeMusic.play().catch(error => {
            console.log("Homepage music playback blocked:", error);
        });
    }, { once: true });
}

// CONTENT MUSIC
if (contentMusic) {
    contentMusic.volume = 0.3;

    const START_TIME = 0;
    const shouldPlay = sessionStorage.getItem("playContentMusic") === "true";

    if (shouldPlay) {
        const savedTime = parseFloat(sessionStorage.getItem("contentMusicTime"));
        const savedAt = parseFloat(sessionStorage.getItem("contentMusicSavedAt"));
        const wasPlaying = sessionStorage.getItem("contentMusicPlaying") === "true";
        let started = false;

        function getResumeTime() {
            if (isNaN(savedTime)) return START_TIME;
            let t = savedTime;
            if (wasPlaying && !isNaN(savedAt)) t += (Date.now() - savedAt) / 1000;
            const d = contentMusic.duration;
            if (isFinite(d) && d > 0) t = t % d;
            return t;
        }

        function saveState() {
            if (!started) return; // huwag i-overwrite ang saved time habang hindi pa nagpe-play
            sessionStorage.setItem("contentMusicTime", contentMusic.currentTime);
            sessionStorage.setItem("contentMusicSavedAt", Date.now());
            sessionStorage.setItem("contentMusicPlaying", !contentMusic.paused);
        }

        // Lalabas lang kapag na-block ng browser ang autoplay
        let unlockBtn = null;
        function showUnlock() {
            if (unlockBtn || started) return;
            unlockBtn = document.createElement("button");
            unlockBtn.type = "button";
            unlockBtn.textContent = "🔊 I-play ang musika";
            unlockBtn.style.cssText =
                "position:fixed;right:16px;bottom:16px;z-index:2147483647;padding:10px 16px;" +
                "font:16px 'IM Fell English',Georgia,serif;color:#f1dfbd;background:#4a331d;" +
                "border:1px solid #1d130a;border-radius:4px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.4)";
            unlockBtn.addEventListener("click", e => { e.stopPropagation(); tryPlay(); });
            document.body.appendChild(unlockBtn);
        }
        function hideUnlock() {
            if (unlockBtn) { unlockBtn.remove(); unlockBtn = null; }
        }

        const GESTURES = ["pointerup", "mouseup", "click", "keydown", "touchend"];
        function armGestures() {
            const h = () => {
                GESTURES.forEach(ev => document.removeEventListener(ev, h, true));
                tryPlay();
            };
            GESTURES.forEach(ev => document.addEventListener(ev, h, true));
        }

        function tryPlay() {
            if (!started) contentMusic.currentTime = getResumeTime();
            const p = contentMusic.play();
            if (p && p.then) {
                p.then(() => {
                    started = true;
                    hideUnlock();
                }).catch(err => {
                    console.log("Content music blocked, waiting for interaction:", err);
                    showUnlock();
                    armGestures();
                });
            }
        }

        function init() {
            if (contentMusic.readyState >= 1) tryPlay();
            else contentMusic.addEventListener("loadedmetadata", tryPlay, { once: true });
            contentMusic.load && contentMusic.readyState === 0 && contentMusic.load();
        }
        init();

        contentMusic.addEventListener("timeupdate", saveState);
        window.addEventListener("pagehide", saveState);
        window.addEventListener("beforeunload", saveState);
        document.addEventListener("click", e => { if (e.target.closest && e.target.closest("a")) saveState(); }, true);

        window.addEventListener("pageshow", e => {
            if (e.persisted) { started = false; tryPlay(); }
        });
    }
}


// ============ TUNOG NG PAGPUNIT (punitin.mp3) ============
// Tumutunog pagka-click ng "Tuklasin". Dahil nagna-navigate ang page sa gitna ng tunog,
// itinutuloy ito sa susunod na page mula sa kung saan ito naputol.
(function () {
    const SFX = "punitin.mp3";

    // 1) Sa HOME: i-play pagka-click ng Tuklasin (galing sa hook ng transitions.js)
    if (homeMusic) {
        const sfx = new Audio(SFX);
        sfx.preload = "auto";
        sfx.volume = 1;
        document.addEventListener("gz-btn-click", function () {
            try { sessionStorage.setItem("punitinAt", String(Date.now())); } catch (e) {}
            try { sfx.currentTime = 0; } catch (e) {}
            sfx.play().catch(err => console.log("Punitin sound blocked:", err));
        });
    }

    // 2) Sa susunod na page: ituloy ang natitirang bahagi ng tunog
    let at = NaN;
    try { at = parseFloat(sessionStorage.getItem("punitinAt")); sessionStorage.removeItem("punitinAt"); } catch (e) {}
    if (!isNaN(at)) {
        const elapsed = (Date.now() - at) / 1000;
        if (elapsed >= 0 && elapsed < 10) {
            const cont = new Audio(SFX);
            cont.volume = 1;
            cont.addEventListener("loadedmetadata", function () {
                if (elapsed < cont.duration - 0.05) {
                    cont.currentTime = elapsed;
                    cont.play().catch(() => {});
                }
            }, { once: true });
            cont.load();
        }
    }
})();
