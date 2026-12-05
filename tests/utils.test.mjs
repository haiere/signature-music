import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify, formatTime, findSongBySlug, findSongByCode, buildSongPath } from "../utils.js";
import { SONGS } from "../data-song.js";

test("slugify removes diacritics and collapses separators", () => {
    assert.equal(slugify("Mimpi yang Tertunda"), "mimpi-yang-tertunda");
    assert.equal(slugify("  Café  --  Crème "), "cafe-creme");
    assert.equal(slugify(""), "");
});

test("formatTime formats seconds as m:ss and guards bad input", () => {
    assert.equal(formatTime(0), "0:00");
    assert.equal(formatTime(65.9), "1:05");
    assert.equal(formatTime(NaN), "0:00");
    assert.equal(formatTime(-3), "0:00");
});

test("every song has a unique 12-digit shareCode", () => {
    const codes = SONGS.map((s) => s.shareCode);
    for (const code of codes) assert.match(code, /^\d{12}$/);
    assert.equal(new Set(codes).size, codes.length);
});

test("share path is /play/<shareCode> and resolves back to the same song", () => {
    for (const song of SONGS) {
        const path = buildSongPath(song);
        assert.equal(path, `/play/${song.shareCode}`);
        assert.equal(findSongByCode(SONGS, path.split("/")[2])?.id, song.id);
    }
});

test("legacy slug lookup still resolves every song", () => {
    for (const song of SONGS) {
        const slug = slugify(song.title), artist = slugify(song.artist);
        assert.equal(findSongBySlug(SONGS, slug, artist)?.id, song.id);
    }
});

test("every track has a fallback cover and HTTPS audio", () => {
    for (const song of SONGS) {
        assert.ok(song.fallbackCoverUrl, `${song.id} needs fallbackCoverUrl`);
        assert.match(song.audioUrl, /^https:\/\//);
    }
});
