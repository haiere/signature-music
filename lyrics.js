// ==================== LRC PARSER ====================
// Mendukung [mm:ss.xx], [mm:ss.xxx], dan [mm:ss:xx].
// Tag metadata: ti, ar, al, au, by, la (tidak case-sensitive).
// Mengabaikan zero-width space (U+200B), BOM, dan baris kosong. Hasil diurutkan menurut waktu.

const ZERO_WIDTH = /[\u200B\uFEFF]/g;
const TAG_RE = /^\[([a-zA-Z]+):(.*)\]$/;
const STAMP_RE = /^\[(\d{1,2}):(\d{2})(?:([.:])(\d{1,3}))?\]/;
const META_KEYS = new Set(["ti", "ar", "al", "au", "by", "la"]);

export function parseLrc(source) {
    const meta = {};
    const lines = [];
    if (typeof source !== "string" || !source) return { meta, lines, synced: false };

    const rows = source.replace(ZERO_WIDTH, "").split(/\r?\n/);
    for (const raw of rows) {
        const row = raw.trim();
        if (!row) continue;

        // Tag metadata, misalnya [ti:Judul]
        const tag = row.match(TAG_RE);
        if (tag && !/^\d/.test(tag[1])) {
            const key = tag[1].toLowerCase();
            if (META_KEYS.has(key)) meta[key] = tag[2].trim();
            continue;
        }

        // Satu baris boleh punya beberapa stamp: [00:10.00][00:20.00]teks
        const times = [];
        let rest = row;
        let m;
        while ((m = rest.match(STAMP_RE))) {
            const minutes = parseInt(m[1], 10);
            const seconds = parseInt(m[2], 10);
            let frac = 0;
            if (m[4] !== undefined) {
                frac = parseInt(m[4], 10) / Math.pow(10, m[4].length);
            }
            times.push(minutes * 60 + seconds + frac);
            rest = rest.slice(m[0].length);
        }
        const text = rest.trim();
        if (!times.length || !text) continue;

        const backing = /^\(.*\)$/.test(text);
        for (const time of times) lines.push({ time, text, backing });
    }

    lines.sort((a, b) => a.time - b.time);
    return { meta, lines, synced: lines.length > 0 };
}

// Indeks baris terakhir yang waktunya <= t. -1 bila belum ada baris aktif. Binary search O(log n).
export function findActiveIndex(lines, t) {
    let lo = 0;
    let hi = lines.length - 1;
    let found = -1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (lines[mid].time <= t) {
            found = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return found;
}
 
