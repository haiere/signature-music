// ==================== i18n v2.11.7 ====================
// Bahasa UI default: Indonesia. Placeholder {nama} tidak diterjemahkan.

const STRINGS = {
    id: {
        nav: { home: "Beranda", explore: "Jelajahi", settings: "Pengaturan" },
        aria: {
            nav: "Navigasi utama",
            theme: "Ganti tema gelap dan terang",
            menu: "Buka menu",
            close: "Tutup",
            back: "Kembali",
            lyricsList: "Daftar lirik",
            songList: "Daftar lagu",
            seek: "Posisi putar",
            volume: "Volume",
            fav: "Tambahkan ke favorit",
            share: "Bagikan lagu",
            download: "Unduh lagu",
            prev: "Lagu sebelumnya",
            next: "Lagu berikutnya",
            play: "Putar",
            pause: "Jeda",
            shuffle: "Acak",
            repeat: "Ulangi",
            menuPanel: "Menu",
            miniPlayer: "Pemutar mini",
            skip: "Lewati ke konten",
        },
        player: {
            fullLyrics: "Lirik lengkap",
            lyricsUnavailable: "Lirik belum tersedia",
            lyricsEmptyTitle: "Lirik belum tersedia",
            lyricsEmptySub: "Lagu ini belum punya lirik sinkron.",
            lyricsTitle: "Lirik",
            now: "Sedang diputar",
            shuffle: "Acak",
            repeat: "Ulangi",
        },
        explore: {
            title: "Jelajahi",
            search: "Cari lagu, album, atau genre",
            all: "Semua",
            favorites: "Favorit",
            genres: "Genre",
            allGenres: "Semua genre",
            count: "{n} lagu",
            empty: "Tidak ada lagu yang cocok",
            durationUnknown: "--:--",
        },
        settings: {
            title: "Pengaturan",
            appearance: "Tampilan",
            theme: "Tema gelap",
            themeDesc: "Sesuai tema perangkat jika belum dipilih",
            backing: "Tampilkan baris backing",
            backingDesc: "Baris lirik dalam kurung tampil lebih redup",
            language: "Bahasa",
            playback: "Pemutaran",
            sleep: "Timer tidur",
            sleepOff: "Mati",
            sleepSet: "Atur",
            sleepStop: "Hentikan",
            sleepLeft: "Sisa {m} mnt {s} dtk",
            sleepInactive: "Tidak aktif",
            shortcuts: "Pintasan keyboard",
            scPlay: "Putar atau jeda",
            scSeek: "Maju atau mundur 5 detik",
            scTrack: "Lagu sebelumnya atau berikutnya",
            scVolume: "Volume naik atau turun",
            scFav: "Favorit",
            scShuffle: "Acak",
            scRepeat: "Ulangi",
            scEsc: "Tutup menu atau dialog",
            about: "Tentang",
            version: "Versi",
            support: "Dukung artis",
            supportDesc: "Setiap dukungan membantu lagu baru",
            donate: "Dukung",
            copyright: "©2026 Muhaajir Made With Love",
            privacy: "Privasi",
            terms: "Ketentuan",
            connect: "Connect",
            donateLink: "Donasi",
            newTab: "(dibuka di tab baru)",
        },
        menu: { share: "Bagikan lagu", download: "Unduh lagu", donate: "Dukung artis", settings: "Pengaturan" },
        toast: {
            audioError: "Lagu tidak bisa diputar. Coba lagi.",
            shuffleOn: "Acak aktif",
            shuffleOff: "Acak mati",
            repeatOn: "Ulangi aktif",
            repeatOff: "Ulangi mati",
            addedFav: "Ditambahkan ke favorit",
            removedFav: "Dihapus dari favorit",
            shareCopied: "Teks berbagi disalin",
            clipboardFailed: "Gagal menyalin. Salin tautan dari bilah alamat.",
            sleepEnded: "Timer tidur selesai",
            languageChanged: "Bahasa diubah",
            themeDark: "Tema gelap aktif",
            themeLight: "Tema terang aktif",
            routeNotFound: "Lagu tidak ditemukan",
        },
        share: {
            nowPlaying: "🎧 Sedang Memutar: {song} – {artist}",
            listen: "Dengerin karya musiknya di sini yuk:",
            finish: "Jangan lupa dengerin sampai habis ya!",
        },
        modal: {
            downloadTitle: "Unduh lagu",
            selectServer: "Pilih server unduhan",
            storage: "Server Haiere",
            direct: "Unduhan langsung · Stabil",
        },
        notFound: {
            title: "Lagu tidak ditemukan",
            body: "Tautan ini tidak cocok dengan lagu mana pun.",
            back: "Kembali ke Jelajahi",
        },
    },
    en: {
        nav: { home: "Home", explore: "Explore", settings: "Settings" },
        aria: {
            nav: "Main navigation",
            theme: "Switch dark and light theme",
            menu: "Open menu",
            close: "Close",
            back: "Back",
            lyricsList: "Lyrics list",
            songList: "Song list",
            seek: "Playback position",
            volume: "Volume",
            fav: "Add to favorites",
            share: "Share song",
            download: "Download song",
            prev: "Previous song",
            next: "Next song",
            play: "Play",
            pause: "Pause",
            shuffle: "Shuffle",
            repeat: "Repeat",
            menuPanel: "Menu",
            miniPlayer: "Mini player",
            skip: "Skip to content",
        },
        player: {
            fullLyrics: "Full lyrics",
            lyricsUnavailable: "Lyrics unavailable",
            lyricsEmptyTitle: "Lyrics unavailable",
            lyricsEmptySub: "This song has no synced lyrics yet.",
            lyricsTitle: "Lyrics",
            now: "Now playing",
            shuffle: "Shuffle",
            repeat: "Repeat",
        },
        explore: {
            title: "Explore",
            search: "Search songs, albums, or genres",
            all: "All",
            favorites: "Favorites",
            genres: "Genres",
            allGenres: "All genres",
            count: "{n} songs",
            empty: "No songs match",
            durationUnknown: "--:--",
        },
        settings: {
            title: "Settings",
            appearance: "Appearance",
            theme: "Dark theme",
            themeDesc: "Follows device theme until you choose",
            backing: "Show backing lines",
            backingDesc: "Lyric lines in brackets appear dimmer",
            language: "Language",
            playback: "Playback",
            sleep: "Sleep timer",
            sleepOff: "Off",
            sleepSet: "Set",
            sleepStop: "Stop",
            sleepLeft: "{m} min {s} sec left",
            sleepInactive: "Inactive",
            shortcuts: "Keyboard shortcuts",
            scPlay: "Play or pause",
            scSeek: "Seek forward or back 5 seconds",
            scTrack: "Previous or next song",
            scVolume: "Volume up or down",
            scFav: "Favorite",
            scShuffle: "Shuffle",
            scRepeat: "Repeat",
            scEsc: "Close menu or dialog",
            about: "About",
            version: "Version",
            support: "Support the artist",
            supportDesc: "Every support fuels new tracks",
            donate: "Donate",
            copyright: "©2026 Muhaajir Made With Love",
            privacy: "Privacy",
            terms: "Terms",
            connect: "Connect",
            donateLink: "Donate",
            newTab: "(opens in a new tab)",
        },
        menu: { share: "Share song", download: "Download song", donate: "Support the artist", settings: "Settings" },
        toast: {
            audioError: "Unable to play this song. Please try again.",
            shuffleOn: "Shuffle on",
            shuffleOff: "Shuffle off",
            repeatOn: "Repeat on",
            repeatOff: "Repeat off",
            addedFav: "Added to favorites",
            removedFav: "Removed from favorites",
            shareCopied: "Share text copied",
            clipboardFailed: "Copy failed. Copy the link from the address bar.",
            sleepEnded: "Sleep timer finished",
            languageChanged: "Language changed",
            themeDark: "Dark theme on",
            themeLight: "Light theme on",
            routeNotFound: "Song not found",
        },
        share: {
            nowPlaying: "🎧 Now playing: {song} – {artist}",
            listen: "Listen to the full track here:",
            finish: "Don't forget to listen until the end!",
        },
        modal: {
            downloadTitle: "Download song",
            selectServer: "Select download server",
            storage: "Haiere Storage",
            direct: "Direct download · Stable",
        },
        notFound: {
            title: "Song not found",
            body: "This link does not match any song.",
            back: "Back to Explore",
        },
    },
};

const LANG_KEY = "haiere_lang";
let current = "id";

export function getLang() { return current; }

export function setLang(lang) {
    current = STRINGS[lang] ? lang : "id";
    try { localStorage.setItem(LANG_KEY, current); } catch (_) {}
    document.documentElement.lang = current;
}

export function initLang() {
    let saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (_) {}
    setLang(saved && STRINGS[saved] ? saved : "id");
}

// t("player.fullLyrics") → string. Fallback: en, then the key itself.
export function t(path) {
    const read = (dict) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), dict);
    const v = read(STRINGS[current]);
    if (typeof v === "string") return v;
    const f = read(STRINGS.en);
    return typeof f === "string" ? f : path;
}

// Sama seperti t(), lalu mengganti {placeholder}.
export function tf(path, vars = {}) {
    let text = t(path);
    for (const [key, value] of Object.entries(vars)) {
        text = text.split(`{${key}}`).join(String(value));
    }
    return text;
}

// data-i18n → textContent · data-i18n-aria → aria-label · data-i18n-title → title
export function applyTranslations(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    root.querySelectorAll("[data-i18n-title]").forEach((el) => { el.setAttribute("title", t(el.dataset.i18nTitle)); });
}
