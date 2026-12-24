import { SONGS } from "./data-song.js";
import { LYRICS } from "./lyrics-data.js";
import { parseLrc, findActiveIndex } from "./lyrics.js";
import { formatTime, buildSongPath } from "./utils.js";
import { initRouter, navigate, buildShareUrl } from "./router.js";
import { hydrateIcons, iconMarkup } from "./icons.js";
import { initLang, getLang, setLang, t, tf, applyTranslations } from "./i18n.js";

(function () {
    "use strict";

    const $ = (id) => document.getElementById(id);
    const app = $("app");
    const aud = $("aud");
    const modal = $("modalBg");
    const menuPanel = $("menuPanel");
    const drawerOverlay = $("drawerOverlay");
    // Desktop layout hanya untuk mouse/trackpad. Android "Desktop site" (lebar 980+ px, sentuh) memakai layout kompak.
    const DESKTOP = window.matchMedia("(min-width: 1024px) and (any-pointer: fine)");
    const FALLBACK_COVER = SONGS[0].fallbackCoverUrl;

    // ---------- Storage helpers (aman bila diblokir) ----------
    const store = {
        get(key, fallback) {
            try {
                const raw = localStorage.getItem(key);
                return raw === null ? fallback : JSON.parse(raw);
            } catch (_) { return fallback; }
        },
        set(key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
        },
    };

    // ---------- State ----------
    let index = 0;
    let favorites = store.get("haiere_fav", {});
    let shuffleMode = false;
    let repeatMode = false;
    let filterMode = "all";
    let genreFilter = null;
    let query = "";
    let view = "home";
    let lines = [];
    let activeLine = -1;
    let seeking = false;
    let isInteracted = false;
    let fadeRaf = null;
    let sleepEnd = null;
    let sleepTimer = null;
    let showBacking = store.get("haiere_backing", true);
    const durations = store.get("haiere_durations", {});

    // ==================== THEME ====================
    function applyTheme(dark, persist = true) {
        document.documentElement.classList.toggle("dark", dark);
        if (persist) store.set("haiere_theme", dark ? "dark" : "light");
        const toggle = $("themeToggle");
        toggle.setAttribute("aria-pressed", String(dark));
        $("setTheme").checked = dark;
        if (persist) toast(dark ? t("toast.themeDark") : t("toast.themeLight"));
    }

    function isDark() { return document.documentElement.classList.contains("dark"); }

    // ==================== TOAST ====================
    let toastTimer = null;
    function toast(message) {
        const el = $("toast");
        if (!el) return;
        el.textContent = message;
        el.classList.add("is-on");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove("is-on"), 2600);
    }

    // ==================== VIEW ====================
    function setView(name) {
        view = name;
        app.dataset.view = name;
        document.querySelectorAll(".navpill__item").forEach((btn) => {
            const on = btn.dataset.nav === name || (name === "lyrics" && btn.dataset.nav === "home");
            btn.classList.toggle("is-on", on);
            if (on) btn.setAttribute("aria-current", "page");
            else btn.removeAttribute("aria-current");
        });
        if (name === "explore") renderExplore();
        if (name === "lyrics") $("lyricsBody").scrollTop = 0;
        const settingsTop = $("btnSettingsTop");
        if (settingsTop) {
            settingsTop.setAttribute("aria-pressed", String(name === "settings"));
            settingsTop.classList.toggle("is-on", name === "settings");
        }
    }

    // ==================== DRAWER (mobile) ====================
    const drawerOpen = () => menuPanel.classList.contains("is-on");

    function setDrawer(open) {
        menuPanel.classList.toggle("is-on", open);
        drawerOverlay.hidden = !open;
        menuPanel.inert = !open;
        $("menuToggle").setAttribute("aria-expanded", String(open));
        if (open) $("menuClose").focus({ preventScroll: true });
        else if (menuPanel.contains(document.activeElement)) $("menuToggle").focus({ preventScroll: true });
    }

    // ==================== SEO ====================
    function updateSeo(song) {
        try {
            const title = song
                ? `${song.title} · ${song.artist} | Signature Music`
                : "Signature Music · Muhaajir";
            const desc = song
                ? `Dengarkan ${song.title} dari album ${song.album}.`
                : "Dengarkan karya Muhaajir: Fragmen Suara dan Resonansi Dalam Diam.";
            const cover = song && song.coverUrl ? song.coverUrl : FALLBACK_COVER;
            document.title = title;
            const set = (sel, attr, value) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, value); };
            set('meta[name="description"]', "content", desc);
            set('meta[property="og:title"]', "content", title);
            set('meta[property="og:description"]', "content", desc);
            set('meta[property="og:image"]', "content", cover);
            set('meta[name="twitter:title"]', "content", title);
            set('meta[name="twitter:image"]', "content", cover);
            set('link[rel="canonical"]', "href", window.location.origin + (song ? buildSongPath(song) : "/"));
        } catch (err) {
            console.warn("[SignatureMusic] SEO update skipped:", err);
        }
    }

    // ==================== COVER ====================
    // Latar sampul: dua lapisan, yang baru memudar masuk sementara yang lama memudar keluar
    let bgFront = null;
    let bgBack = null;
    function setBg(url) {
        const src = url || FALLBACK_COVER;
        if (!bgFront) { bgFront = $("bgArt"); bgBack = $("bgArt2"); }
        if (bgFront.dataset.src === src) return;
        bgBack.dataset.src = src;
        bgBack.src = src;
        bgBack.classList.add("is-on");
        bgFront.classList.remove("is-on");
        [bgFront, bgBack] = [bgBack, bgFront];
    }

    function setCover(img, url) {
        img.onerror = () => {
            img.onerror = null;
            img.src = FALLBACK_COVER;
        };
        img.src = url || FALLBACK_COVER;
    }

    // ==================== LYRICS ====================
    function currentSong() { return SONGS[index]; }

    function loadLyrics(song) {
        const parsed = parseLrc(LYRICS[song.id] || "");
        lines = parsed.lines;
        activeLine = -1;
        renderLyrics(song);
    }

    function renderLyrics(song) {
        const list = $("lyricsList");
        const empty = $("lyricsEmpty");
        list.replaceChildren();
        $("lySub").textContent = `${song.title} · ${song.artist}`;

        if (!lines.length) {
            list.classList.add("hidden");
            empty.classList.remove("hidden");
            $("lyEmptyArt").src = song.coverUrl || FALLBACK_COVER;
            $("lyEmptyArt").onerror = () => { $("lyEmptyArt").src = FALLBACK_COVER; };
            setNowLyric(null);
            return;
        }

        empty.classList.add("hidden");
        list.classList.remove("hidden");
        list.classList.toggle("no-backing", !showBacking);

        lines.forEach((line, i) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "ly-line" + (line.backing ? " is-backing" : "");
            btn.dataset.idx = String(i);
            btn.setAttribute("role", "listitem");
            btn.textContent = line.text;
            btn.addEventListener("click", () => {
                isInteracted = true;
                aud.currentTime = line.time;
                if (aud.paused) playCurrent();
            });
            list.appendChild(btn);
        });
        updateLyrics(aud.currentTime || 0, true);
    }

    function updateLyrics(time, force = false) {
        if (!lines.length) {
            setNowLyric(null);
            return;
        }
        const idx = findActiveIndex(lines, time);
        if (!force && idx === activeLine) return;
        activeLine = idx;

        const items = $("lyricsList").children;
        for (let i = 0; i < items.length; i++) {
            const el = items[i];
            el.classList.toggle("is-active", i === idx);
            el.classList.toggle("is-done", idx >= 0 && i < idx);
            el.classList.toggle("is-next", i === idx + 1);
            if (i === idx) el.setAttribute("aria-current", "true");
            else el.removeAttribute("aria-current");
        }
        if (idx >= 0) {
            const el = items[idx];
            const target = el.offsetTop - $("lyricsBody").clientHeight / 2 + el.offsetHeight / 2;
            $("lyricsBody").scrollTo({ top: Math.max(0, target), behavior: "smooth" });
        }
        setNowLyric(idx >= 0 ? lines[idx] : null);
    }

    function setNowLyric(line) {
        const textEl = $("nowText");
        const text = line ? line.text : (lines.length ? "" : t("player.lyricsUnavailable"));
        if (textEl.textContent === text) return;
        textEl.classList.add("is-swap");
        setTimeout(() => {
            textEl.textContent = text;
            textEl.classList.remove("is-swap");
        }, 180);
    }

    // ==================== LOAD SONG ====================
    function loadSong(i, autoPlay = false, pushRoute = true) {
        const song = SONGS[i];
        if (!song) return;
        index = i;

        $("npTitle").textContent = song.title;
        $("npArtist").textContent = `${song.album} · ${song.artist}`;
        $("npGenre").textContent = (song.genres || []).slice(0, 2).join(" / ");
        $("npTrack").textContent = `TRK ${String(song.track).padStart(2, "0")}`;
        setCover($("artImg"), song.coverUrl);
        setBg(song.coverUrl);
        $("artImg").alt = `${song.title} · ${song.album}`;

        $("miniTitle").textContent = song.title;
        $("miniSub").textContent = song.album;
        setCover($("miniCover"), song.coverUrl);

        loadLyrics(song);
        syncFavButton();
        updateSeo(song);

        if (aud.src !== song.audioUrl) {
            durationProbe = null;
            startAtZero = true;
            $("seek").disabled = false;
            $("seek").value = "0";
            $("tNow").textContent = "0:00";
            aud.src = song.audioUrl;
            aud.load();
        }
        aud.onerror = () => {
            toast(t("toast.audioError"));
            aud.onerror = null;
        };
        if (autoPlay && isInteracted) playCurrent();

        updateMediaSession(song);
        saveState();
        highlightExplore();

        if (pushRoute) {
            const path = buildSongPath(song);
            if (window.location.pathname !== path) navigate(path, true);
        }
        $("notFound").classList.add("hidden");
    }

    // ==================== ROUTE ====================
    function handleRouteChange({ type, song }) {
        if (type === "not-found") {
            $("notFound").classList.remove("hidden");
            toast(t("toast.routeNotFound"));
            return;
        }
        $("notFound").classList.add("hidden");
        if (song) {
            const i = SONGS.findIndex((s) => s.id === song.id);
            if (i >= 0) {
                loadSong(i, false, false);
                if (type === "playing") setView("home");
                if (type === "search") setView("explore");
            }
        }
    }

    // ==================== PLAYBACK ====================
    function playCurrent() {
        isInteracted = true;
        aud.volume = 0;
        aud.play()
            .then(() => { fadeTo(volumeValue(), 400); updatePlayUI(); })
            .catch(() => { aud.volume = volumeValue(); toast(t("toast.audioError")); });
    }

    function togglePlay() {
        isInteracted = true;
        if (aud.paused) {
            playCurrent();
        } else {
            fadeTo(0, 320, () => {
                aud.pause();
                aud.volume = volumeValue();
                updatePlayUI();
            });
        }
    }

    function fadeTo(to, duration, done) {
        cancelAnimationFrame(fadeRaf);
        const from = aud.volume;
        if (Math.abs(to - from) < 0.004) {
            aud.volume = to;
            if (done) done();
            return;
        }
        let start = null;
        const step = (ts) => {
            if (start === null) start = ts;
            const p = Math.min((ts - start) / duration, 1);
            aud.volume = from + (to - from) * p;
            if (p < 1) fadeRaf = requestAnimationFrame(step);
            else if (done) done();
        };
        fadeRaf = requestAnimationFrame(step);
    }

    function volumeValue() { return parseFloat($("volume").value) || 0; }

    function updatePlayUI() {
        const playing = !aud.paused;
        const name = playing ? "pause" : "play";
        $("playIcon").innerHTML = iconMarkup(name);
        $("miniPlayIcon").innerHTML = iconMarkup(name);
        $("playIcon").classList.toggle("is-play", !playing);
        $("miniPlayIcon").classList.toggle("is-play", !playing);
        $("btnPlay").setAttribute("aria-pressed", String(playing));
        $("miniPlay").setAttribute("aria-pressed", String(playing));
        $("btnPlay").setAttribute("aria-label", t(playing ? "aria.pause" : "aria.play"));
        $("miniPlay").setAttribute("aria-label", t(playing ? "aria.pause" : "aria.play"));
    }

    function nextIndex(step) {
        if (shuffleMode && SONGS.length > 1) {
            let r;
            do { r = Math.floor(Math.random() * SONGS.length); } while (r === index);
            return r;
        }
        return (index + step + SONGS.length) % SONGS.length;
    }

    function playNext() { isInteracted = true; loadSong(nextIndex(1), true); }
    function playPrev() { isInteracted = true; loadSong(nextIndex(-1), true); }

    // ==================== DURATION ====================
    // Stream opus sering tidak memberi durasi di awal (aud.duration = Infinity). Browser baru
    // menghitungnya setelah posisi dilompat ke akhir. Probe ini dilakukan sekali per lagu,
    // lalu posisi dikembalikan. Selama probe, event "ended" diabaikan.
    let durationProbe = null;
    let startAtZero = false;

    function knownDuration() {
        return Number.isFinite(aud.duration) && aud.duration > 0 ? aud.duration : null;
    }

    function probeDuration() {
        if (knownDuration() || durationProbe) return;
        const saved = aud.currentTime || 0;
        const wasPlaying = !aud.paused;
        const probeSrc = aud.src;
        durationProbe = { active: true };
        const finish = () => {
            clearTimeout(durationProbe && durationProbe.guard);
            aud.removeEventListener("durationchange", onChange);
            durationProbe = null;
            // Hanya kembalikan posisi bila lagu yang sama; lagu sudah diganti = jangan sentuh
            if (aud.src === probeSrc) {
                aud.currentTime = saved;
                if (wasPlaying) aud.play().catch(() => {});
            }
            if (!knownDuration()) $("seek").disabled = true;
        };
        const onChange = () => {
            if (knownDuration()) finish();
        };
        aud.addEventListener("durationchange", onChange);
        // Batas waktu: jika browser tidak pernah melaporkan durasi, probe tetap ditutup
        // agar "ended" tidak terkunci dan posisi kembali ke semula.
        const guard = setTimeout(() => { if (durationProbe) finish(); }, 4000);
        const finishAndClear = finish;
        durationProbe.guard = guard;
        try {
            aud.currentTime = 1e101;
        } catch (_) {
            finishAndClear();
        }
    }

    function updateTime() {
        const dur = knownDuration();
        if (dur && !seeking) $("seek").value = String(Math.round((aud.currentTime / dur) * 1000));
        $("seek").setAttribute("aria-valuetext", formatTime(aud.currentTime));
        $("tNow").textContent = formatTime(aud.currentTime);
        $("tEnd").textContent = dur ? formatTime(dur) : "--:--";
        updateLyrics(aud.currentTime);
    }

    function cacheDuration() {
        const song = currentSong();
        if (!song || !Number.isFinite(aud.duration)) return;
        durations[song.id] = Math.round(aud.duration);
        store.set("haiere_durations", durations);
    }

    function updateMediaSession(song) {
        if (!("mediaSession" in navigator)) return;
        try {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: song.title,
                artist: song.artist,
                album: song.album,
                artwork: [{ src: song.coverUrl || FALLBACK_COVER, sizes: "512x512" }],
            });
            navigator.mediaSession.setActionHandler("play", () => aud.play());
            navigator.mediaSession.setActionHandler("pause", () => aud.pause());
            navigator.mediaSession.setActionHandler("previoustrack", playPrev);
            navigator.mediaSession.setActionHandler("nexttrack", playNext);
        } catch (_) {}
    }

    // ==================== FAVORITES & SHUFFLE / REPEAT ====================
    function isFav(song) { return !!favorites[song.title]; }

    function toggleFav() {
        const song = currentSong();
        favorites[song.title] = !isFav(song);
        store.set("haiere_fav", favorites);
        syncFavButton();
        if (filterMode === "fav" || view === "explore") renderExplore();
        toast(isFav(song) ? t("toast.addedFav") : t("toast.removedFav"));
    }

    function syncFavButton() {
        const on = isFav(currentSong());
        const btn = $("btnFav");
        btn.setAttribute("aria-pressed", String(on));
        btn.classList.toggle("is-on", on);
    }

    function toggleShuffle() {
        shuffleMode = !shuffleMode;
        $("btnShuffle").setAttribute("aria-pressed", String(shuffleMode));
        $("btnShuffle").classList.toggle("is-on", shuffleMode);
        toast(t(shuffleMode ? "toast.shuffleOn" : "toast.shuffleOff"));
        saveState();
    }

    function toggleRepeat() {
        repeatMode = !repeatMode;
        $("btnRepeat").setAttribute("aria-pressed", String(repeatMode));
        $("btnRepeat").classList.toggle("is-on", repeatMode);
        toast(t(repeatMode ? "toast.repeatOn" : "toast.repeatOff"));
        saveState();
    }

    // ==================== EXPLORE ====================
    const ALL_GENRES = [...new Set(SONGS.flatMap((s) => s.genres || []))].sort((a, b) => a.localeCompare(b));

    function matchesFilters(song) {
        if (filterMode === "fav" && !isFav(song)) return false;
        if (genreFilter && !(song.genres || []).includes(genreFilter)) return false;
        if (query) {
            const q = query.toLowerCase();
            const hay = [song.title, song.album, song.artist, ...(song.genres || [])].join(" ").toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    }

    function renderGenres() {
        const box = $("genreChips");
        box.replaceChildren();
        const all = document.createElement("button");
        all.type = "button";
        all.className = "chip";
        all.textContent = t("explore.allGenres");
        all.setAttribute("aria-pressed", String(!genreFilter));
        all.addEventListener("click", () => { genreFilter = null; renderExplore(); });
        box.appendChild(all);
        ALL_GENRES.forEach((g) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "chip";
            b.textContent = g;
            b.setAttribute("aria-pressed", String(genreFilter === g));
            b.addEventListener("click", () => { genreFilter = genreFilter === g ? null : g; renderExplore(); });
            box.appendChild(b);
        });
    }

    function renderExplore() {
        renderGenres();
        document.querySelectorAll(".filters .chip").forEach((c) => {
            c.setAttribute("aria-pressed", String(c.dataset.filter === filterMode));
        });

        const list = $("songList");
        list.replaceChildren();
        let count = 0;
        SONGS.forEach((song, i) => {
            if (!matchesFilters(song)) return;
            count++;
            list.appendChild(songCard(song, i));
        });
        $("exCount").textContent = tf("explore.count", { n: count });
        $("exEmpty").classList.toggle("hidden", count > 0);
        highlightExplore();
    }

    function songCard(song, i) {
        // <div> bukan <button>: tinggi tombol di browser mobile tidak mengikuti isi grid dengan benar
        const card = document.createElement("div");
        card.className = "song-card";
        card.setAttribute("role", "button");
        card.tabIndex = 0;
        card.setAttribute("aria-label", `${song.title}, ${song.album}`);
        card.dataset.idx = String(i);
        if (i === index) card.setAttribute("aria-current", "true");

        const art = document.createElement("span");
        art.className = "song-card__art";
        const img = document.createElement("img");
        img.className = "song-card__img";
        img.alt = "";
        img.width = 320;
        img.height = 320;
        img.loading = "lazy";
        img.decoding = "async";
        setCover(img, song.coverUrl);

        const fav = document.createElement("span");
        fav.className = "song-card__fav" + (isFav(song) ? " is-on" : "");
        fav.setAttribute("aria-hidden", "true");
        fav.innerHTML = iconMarkup("heart", "icon--sm"); // markup statis
        art.append(img, fav);

        const title = document.createElement("span");
        title.className = "song-card__title t-ellipsis";
        title.textContent = song.title;
        const meta = document.createElement("span");
        meta.className = "song-card__meta t-ellipsis";
        meta.textContent = song.album;

        card.append(art, title, meta);
        card.addEventListener("click", () => {
            isInteracted = true;
            loadSong(i, true);
            if (!DESKTOP.matches) setView("home");
        });
        return card;
    }

    function highlightExplore() {
        document.querySelectorAll(".song-card").forEach((card) => {
            const on = Number(card.dataset.idx) === index;
            if (on) card.setAttribute("aria-current", "true");
            else card.removeAttribute("aria-current");
        });
    }

    // ==================== SETTINGS ====================
    function renderSleepStatus() {
        const el = $("sleepStatus");
        if (!sleepEnd) {
            el.textContent = t("settings.sleepInactive");
            return;
        }
        const rem = Math.max(0, sleepEnd - Date.now());
        el.textContent = tf("settings.sleepLeft", {
            m: Math.floor(rem / 60000),
            s: Math.floor((rem % 60000) / 1000),
        });
    }

    function startSleep(minutes) {
        clearSleep();
        sleepEnd = Date.now() + minutes * 60000;
        $("sleepStop").classList.remove("hidden");
        sleepTimer = setInterval(() => {
            if (Date.now() >= sleepEnd) {
                clearSleep();
                aud.pause();
                updatePlayUI();
                toast(t("toast.sleepEnded"));
                return;
            }
            renderSleepStatus();
        }, 500);
        renderSleepStatus();
    }

    function clearSleep() {
        clearInterval(sleepTimer);
        sleepTimer = null;
        sleepEnd = null;
        $("sleepStop").classList.add("hidden");
        renderSleepStatus();
    }

    function setBacking(on) {
        showBacking = on;
        store.set("haiere_backing", on);
        $("setBacking").checked = on;
        $("lyricsList").classList.toggle("no-backing", !on);
    }

    // ==================== STATE PERSISTENCE ====================
    function saveState() {
        store.set("haiere_state", {
            index,
            volume: volumeValue(),
            shuffle: shuffleMode,
            repeat: repeatMode,
        });
    }

    function restoreState() {
        const saved = store.get("haiere_state", null);
        if (!saved) return;
        if (typeof saved.volume === "number") setVolume(saved.volume);
        shuffleMode = !!saved.shuffle;
        repeatMode = !!saved.repeat;
        $("btnShuffle").setAttribute("aria-pressed", String(shuffleMode));
        $("btnShuffle").classList.toggle("is-on", shuffleMode);
        $("btnRepeat").setAttribute("aria-pressed", String(repeatMode));
        $("btnRepeat").classList.toggle("is-on", repeatMode);
        if (SONGS[saved.index] && !/^\/play(ing)?\//.test(window.location.pathname)) {
            loadSong(saved.index, false, false);
        }
    }

    function setVolume(value) {
        const v = Math.min(1, Math.max(0, value));
        aud.volume = v;
        $("volume").value = String(v);
        store.set("haiere_vol", v);
    }

    // ==================== SHARE ====================
    function buildShareMessage(song) {
        return [
            tf("share.nowPlaying", { song: song.title, artist: song.artist }),
            t("share.listen"),
            buildShareUrl(song),
            "",
            t("share.finish"),
        ].join("\n");
    }

    async function shareCurrentSong() {
        const song = currentSong();
        const text = buildShareMessage(song);
        if (navigator.share) {
            try {
                await navigator.share({ title: `${song.title} – ${song.artist}`, text });
                return;
            } catch (err) {
                if (err.name === "AbortError") return;
            }
        }
        try {
            await navigator.clipboard.writeText(text);
            toast(t("toast.shareCopied"));
        } catch (_) {
            toast(t("toast.clipboardFailed"));
        }
    }

    // ==================== DOWNLOAD DIALOG ====================
    const openDownload = () => { if (!modal.open) modal.showModal(); };
    const closeDownload = () => { if (modal.open) modal.close(); };

    // ==================== KEYBOARD ====================
    const NATIVE = new Set(["BUTTON", "A", "INPUT", "SELECT", "TEXTAREA"]);

    function onKeydown(e) {
        if (e.key === "Escape") {
            if (drawerOpen()) { e.preventDefault(); setDrawer(false); }
            return;
        }
        if (modal.open) return;

        const el = document.activeElement;
        const tag = el ? el.tagName : "";
        if (tag === "INPUT" && el.type !== "range") return;
        if (tag === "TEXTAREA" || tag === "SELECT" || (el && el.isContentEditable)) return;
        if (e.altKey || e.ctrlKey || e.metaKey) return;

        if (el && (el.getAttribute("role") === "button" || el.getAttribute("role") === "listitem") && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            el.click();
            return;
        }
        if (NATIVE.has(tag) && e.key === " ") return;

        switch (e.key) {
            case " ":
            case "k":
                e.preventDefault();
                togglePlay();
                break;
            case "ArrowRight":
                if (tag === "INPUT") return;
                e.preventDefault();
                if (e.shiftKey) playNext();
                else aud.currentTime = Math.min(aud.duration || 0, aud.currentTime + 5);
                break;
            case "ArrowLeft":
                if (tag === "INPUT") return;
                e.preventDefault();
                if (e.shiftKey) playPrev();
                else aud.currentTime = Math.max(0, aud.currentTime - 5);
                break;
            case "ArrowUp":
                e.preventDefault();
                setVolume(volumeValue() + 0.05);
                break;
            case "ArrowDown":
                e.preventDefault();
                setVolume(volumeValue() - 0.05);
                break;
            case "f": toggleFav(); break;
            case "s": toggleShuffle(); break;
            case "r": toggleRepeat(); break;
        }
    }

    // ==================== INIT ====================
    function init() {
        hydrateIcons();
        initLang();
        applyTranslations();
        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
        });
        $("search").placeholder = t("explore.search");

        // Tema: pilihan tersimpan menang; jika belum ada, ikut perangkat (sudah diatur di <head>)
        const storedTheme = store.get("haiere_theme", null);
        if (storedTheme) applyTheme(storedTheme === "dark", false);
        else applyTheme(isDark(), false);
        $("themeToggle").addEventListener("click", () => applyTheme(!isDark()));
        $("setTheme").addEventListener("change", (e) => applyTheme(e.target.checked));

        // Bahasa
        $("langSel").value = getLang();
        $("langSel").addEventListener("change", (e) => {
            setLang(e.target.value);
            applyTranslations();
            $("search").placeholder = t("explore.search");
            renderLyrics(currentSong());
            renderExplore();
            renderSleepStatus();
            updatePlayUI();
            toast(t("toast.languageChanged"));
        });

        // Volume & restore
        setVolume(store.get("haiere_vol", 0.7));
        $("volume").addEventListener("input", (e) => setVolume(parseFloat(e.target.value)));
        restoreState();
        if (!SONGS[index]) index = 0;
        loadSong(index, false, false);
        setBacking(showBacking);

        // Route
        initRouter(handleRouteChange);

        // Audio
        aud.addEventListener("timeupdate", updateTime);
        aud.addEventListener("loadedmetadata", () => {
            if (startAtZero) { aud.currentTime = 0; startAtZero = false; }
            cacheDuration();
            probeDuration();
        });
        aud.addEventListener("play", updatePlayUI);
        aud.addEventListener("pause", updatePlayUI);
        aud.addEventListener("ended", () => {
            if (durationProbe) return;
            if (repeatMode) { aud.currentTime = 0; aud.play(); }
            else playNext();
        });

        // Kontrol pemutar
        $("btnPlay").addEventListener("click", togglePlay);
        $("miniPlay").addEventListener("click", togglePlay);
        $("btnPrev").addEventListener("click", playPrev);
        $("btnNext").addEventListener("click", playNext);
        $("miniNext").addEventListener("click", playNext);
        $("btnShuffle").addEventListener("click", toggleShuffle);
        $("btnRepeat").addEventListener("click", toggleRepeat);
        $("btnFav").addEventListener("click", toggleFav);
        $("btnShare").addEventListener("click", shareCurrentSong);
        $("btnDl").addEventListener("click", openDownload);

        $("seek").addEventListener("pointerdown", () => { seeking = true; });
        $("seek").addEventListener("input", (e) => {
            const dur = knownDuration();
            if (dur) $("tNow").textContent = formatTime((e.target.value / 1000) * dur);
        });
        $("seek").addEventListener("change", (e) => {
            seeking = false;
            const dur = knownDuration();
            if (dur) aud.currentTime = (e.target.value / 1000) * dur;
        });
        $("seek").addEventListener("pointerup", () => { seeking = false; });

        // Lirik & navigasi
        $("btnFullLyrics").addEventListener("click", () => setView("lyrics"));
        $("btnBack").addEventListener("click", () => setView("home"));
        document.querySelectorAll(".navpill__item").forEach((btn) => {
            btn.addEventListener("click", () => {
                const target = btn.dataset.nav;
                setView(target);
            });
        });
        $("miniplayer").addEventListener("click", (e) => {
            if (e.target.closest("button")) return;
            setView("lyrics");
        });
        // Pengaturan: tombol di topbar (desktop) dan tombol kembali di halaman Pengaturan
        const toggleSettings = () => setView(view === "settings" ? "home" : "settings");
        $("btnSettingsTop").addEventListener("click", toggleSettings);
        $("btnSettingsBack").addEventListener("click", () => setView("home"));
        $("notFoundBack").addEventListener("click", () => {
            navigate("/", true);
            setView("explore");
        });

        // Explore
        $("search").addEventListener("input", (e) => {
            query = e.target.value.trim();
            renderExplore();
        });
        document.querySelectorAll(".filters .chip").forEach((chip) => {
            chip.addEventListener("click", () => {
                filterMode = chip.dataset.filter;
                renderExplore();
            });
        });

        // Drawer (mobile)
        $("menuToggle").addEventListener("click", () => setDrawer(true));
        $("menuClose").addEventListener("click", () => setDrawer(false));
        drawerOverlay.addEventListener("click", () => setDrawer(false));
        $("menuShare").addEventListener("click", () => { setDrawer(false); shareCurrentSong(); });
        $("menuDownload").addEventListener("click", () => { setDrawer(false); openDownload(); });
        $("menuSettings").addEventListener("click", () => { setDrawer(false); setView("settings"); });
        menuPanel.addEventListener("click", (e) => {
            if (e.target.closest("a")) setDrawer(false);
        });

        // Dialog unduh
        modal.addEventListener("click", (e) => { if (e.target === modal) closeDownload(); });
        $("optDownload").addEventListener("click", () => {
            const url = currentSong().audioUrl;
            if (url) window.open(url, "_blank", "noopener");
            closeDownload();
        });

        // Timer tidur
        $("sleepSet").addEventListener("click", () => {
            const minutes = parseInt($("sleepSel").value, 10);
            if (minutes > 0) startSleep(minutes);
            else clearSleep();
        });
        $("sleepStop").addEventListener("click", clearSleep);

        // Pengaturan lirik
        $("setBacking").addEventListener("change", (e) => setBacking(e.target.checked));

        // Ukuran layar berubah: pastikan state drawer konsisten
        DESKTOP.addEventListener("change", () => { if (DESKTOP.matches && drawerOpen()) setDrawer(false); });

        document.addEventListener("keydown", onKeydown);
        renderExplore();
        setView(view);
        isInteracted = false;
        setTimeout(() => document.body.classList.add("is-ready"), 60);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
