import { test } from "node:test";
import assert from "node:assert/strict";
import { parseLrc, findActiveIndex } from "../lyrics.js";
import { LYRICS } from "../lyrics-data.js";

test("supports mm:ss.xx, mm:ss.xxx and mm:ss:xx", () => {
    const { lines } = parseLrc("[00:01.50]a\n[00:02.250]b\n[00:03:75]c");
    assert.deepEqual(lines.map((l) => +l.time.toFixed(3)), [1.5, 2.25, 3.75]);
});

test("reads metadata tags case-insensitively and skips them as lyric lines", () => {
    const { meta, lines } = parseLrc("[ti:Judul]\n[AR:Muhaajir]\n[La:ID]\n[00:01.00]satu");
    assert.equal(meta.ti, "Judul");
    assert.equal(meta.ar, "Muhaajir");
    assert.equal(meta.la, "ID");
    assert.equal(lines.length, 1);
});

test("ignores zero-width spaces, blank lines, and sorts by time", () => {
    const { lines } = parseLrc("\u200b[00:05.00]kedua\n\n\u200b[00:01.00]pertama\n");
    assert.deepEqual(lines.map((l) => l.text), ["pertama", "kedua"]);
});

test("marks parenthesised lines as backing lines", () => {
    const { lines } = parseLrc("[00:01.00](suara pelan)\n[00:02.00]biasa");
    assert.equal(lines[0].backing, true);
    assert.equal(lines[1].backing, false);
});

test("a line with several stamps is repeated for each time", () => {
    const { lines } = parseLrc("[00:10.00][00:20.00]reff");
    assert.deepEqual(lines.map((l) => l.time), [10, 20]);
});

test("binary search finds the last line at or before t", () => {
    const { lines } = parseLrc("[00:05.00]a\n[00:10.00]b\n[00:15.00]c");
    assert.equal(findActiveIndex(lines, 0), -1);
    assert.equal(findActiveIndex(lines, 5), 0);
    assert.equal(findActiveIndex(lines, 9.99), 0);
    assert.equal(findActiveIndex(lines, 10), 1);
    assert.equal(findActiveIndex(lines, 999), 2);
    assert.equal(findActiveIndex([], 3), -1);
});

test("every bundled LRC parses into synced lines", () => {
    for (const [id, source] of Object.entries(LYRICS)) {
        const { lines, synced } = parseLrc(source);
        assert.ok(synced && lines.length > 10, `${id} should have synced lines`);
        for (let i = 1; i < lines.length; i++) {
            assert.ok(lines[i].time >= lines[i - 1].time, `${id} must be sorted`);
        }
    }
});
