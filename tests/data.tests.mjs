import { test } from "node:test";
import assert from "node:assert/strict";
import { SONGS } from "../data-song.js";
import { LYRICS } from "../lyrics-data.js";

test("every song has genres as a non-empty array and a track number", () => {
    for (const s of SONGS) {
        assert.ok(Array.isArray(s.genres) && s.genres.length > 0, `${s.id} genres`);
        assert.ok(Number.isInteger(s.track) && s.track > 0, `${s.id} track`);
    }
});

test("albums keep their track order without gaps", () => {
    const byAlbum = {};
    for (const s of SONGS) (byAlbum[s.album] ??= []).push(s.track);
    for (const [album, tracks] of Object.entries(byAlbum)) {
        assert.deepEqual([...tracks].sort((a, b) => a - b), tracks.map((_, i) => i + 1), album);
    }
});

test("every lyric entry belongs to an existing song", () => {
    const ids = new Set(SONGS.map((s) => s.id));
    for (const id of Object.keys(LYRICS)) assert.ok(ids.has(id), `unknown lyric id ${id}`);
});

test("songs without lyrics are the only ones using the fallback layout", () => {
    const missing = SONGS.filter((s) => !LYRICS[s.id]).map((s) => s.id);
    assert.deepEqual(missing, ["saya-akan-lawan"]);
});
