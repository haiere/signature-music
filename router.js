import { findSongBySlug, findSongByCode, buildSongPath, buildSearchPath } from "./utils.js";
import { SONGS } from "./data-song.js";

const ROUTE_PLAY = /^\/play\/(\d{12})\/?$/;
const ROUTE_PLAYING = /^\/playing\/([^/]+)\/([^/]+)\/?$/; // legacy links
const ROUTE_SEARCH = /^\/search\/([^/]+)\/([^/]+)\/?$/;

let onChange = null;

export function initRouter(handler) {
    onChange = handler;
    window.addEventListener("popstate", handleRoute);
    handleRoute();
}

export function navigate(path, replace = false) {
    if (replace) {
        history.replaceState({}, "", path);
    } else {
        history.pushState({}, "", path);
    }
    handleRoute();
}

function handleRoute() {
    const path = window.location.pathname;
    let song = null;
    let type = "home";

    const playMatch = path.match(ROUTE_PLAY);
    const playingMatch = path.match(ROUTE_PLAYING);
    const searchMatch = path.match(ROUTE_SEARCH);

    if (playMatch) {
        song = findSongByCode(SONGS, playMatch[1]);
        type = "playing";
    } else if (playingMatch) {
        song = findSongBySlug(SONGS, playingMatch[1], playingMatch[2]);
        type = "playing";
    } else if (searchMatch) {
        song = findSongBySlug(SONGS, searchMatch[1], searchMatch[2]);
        type = "search";
    }

    if ((playMatch || playingMatch || searchMatch) && !song) {
        if (onChange) onChange({ type: "not-found", song: null });
        return;
    }

    if (onChange) onChange({ type, song });
}

export function buildShareUrl(song) {
    return window.location.origin + buildSongPath(song);
}
