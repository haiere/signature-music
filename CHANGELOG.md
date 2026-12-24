# Changelog

All notable changes to Signature Music are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [2.11.8] - 2026-12-25

### Added

- Album HQ: Front Deks, Static Noise, Home in Your Heart, and Number One, with synced lyrics.

### Changed

- Album artwork on the player is larger. On phones and touch screens it fits the screen height, so the whole player fits without scrolling.
- The background is a blurred, full-screen version of the current cover, with a smoother gradient overlay.
- Background artwork crossfades when the track changes.
- The top bar is a floating pill on mobile and touch screens.
- On desktop, the menu button and the back button in the lyrics view are removed.
- Lyrics: the top and bottom edges fade out, the active line is slightly larger, and the scrollbar is hidden.
- Service worker cache name bumped to `sig-v2.11.8`.

### Fixed

- A track now always starts at 0:00 when it is changed. A duration check from the previous track could restore its old position onto the new one.

## [2.11.7] - Unreleased

### Added

- Token-based design system with light and dark themes. The theme follows the device until the user chooses one.
- Synced lyrics from LRC files (`lyrics.js`, `lyrics-data.js`). The parser supports `[mm:ss.xx]`, `[mm:ss.xxx]`, and `[mm:ss:xx]`, reads metadata tags, and handles multiple timestamps per line.
- Lyric display: the active line glows, finished lines fade, backing lines are dimmed, and clicking a line seeks to it.
- Full lyrics view, and a current-line display on the home screen.
- Empty state for tracks without lyrics.
- Catalogue (Explore) card grid with square artwork, album, favourite marker, and current-track highlight.
- Genre filter and a combined filter row (All, Favourites, genres).
- Settings: theme, backing-line visibility, language, sleep timer, keyboard shortcuts, about, and support links.
- Settings button in the top bar on desktop with a mouse or trackpad. Touch devices keep the bottom navigation, including Android in desktop-site mode.
- Back button on the Settings view.
- Share links in the form `/play/<12-digit code>`. Each track has a fixed, unique `shareCode`.
- Share message that follows the active language.
- Unit tests for slugs, time formatting, share codes, the LRC parser, binary search, and data integrity (17 tests).
- Footer with copyright and official links.

### Changed

- Desktop with a mouse or trackpad uses a three-column layout: lyrics, player, and catalogue. Touch devices keep the bottom navigation at any width.
- Mobile navigation is a floating pill with Home, Explore, and Settings. The mini player sits above it on Explore and the lyrics view. Both share the same width, height, and glass style.
- Mobile menu drawer contains share, download, support, and settings.
- Active navigation indicator is a small pill that wraps the icon, and it scales slightly when pressed.
- Covers are rendered as images rather than on a canvas.
- Icons use one SVG set with a consistent stroke.
- Typography uses Sora for headings, Inter for body text, and JetBrains Mono for timestamps, codes, and version numbers.
- Brand logo in the top bar is the bright blue mark. The full wordmark is no longer used in the top bar.
- Default UI language is Indonesian. English is available in Settings.
- Layout fits short mobile screens without hiding the action buttons behind the navigation.
- Duration that is not yet known shows as `--:--`, not `0:00`.
- Donation links point to hajir.is-a.dev/support.
- Song metadata: `genres` is an array, and `track`, `by`, `lang`, and `shareCode` were added.

### Fixed

- Entering Explore on mobile no longer focuses the search field, so the keyboard does not open automatically.
- Catalogue cards no longer overlap or get cut off at the edges, and focus rings are visible.
- Play and pause icons are centred in the button. The play triangle is drawn with a centred bounding box, and icons are block-level so they are not offset by inline spacing.
- Relative script and stylesheet paths failed on `/play/<code>` URLs. They are now absolute.
- Catalogue list ends at the bottom of the screen and fades at the edges, so cards scroll behind the mini player and navigation.
- Duration shows a placeholder for streams whose duration is not finite.

### Removed

- Desktop bottom navigation.
- Version badge from the top bar. The version is still shown in Settings.
- Timestamp in the home lyric line.
- Skeleton loader, ambient orbs, and the easter egg from earlier versions.
- Unused design tokens, CSS classes, and translation keys.

### Security and Privacy

- Preferences are stored locally in `localStorage`. The app sends no preference or playback data to a server.
- Song titles are inserted with `textContent`, not `innerHTML`.
- External requests: audio (catbox), artwork (postimg), Google Fonts, and the support and legal pages on hajir.is-a.dev.

## [2.11.6] - Not released

- Internal build used for review. Superseded by 2.11.7.

## [2.11.5] and earlier

- Earlier versions: playlist player with favourites, bilingual interface, sleep timer, skeleton loader, and mobile mini player.

### Fixed (Android "Desktop site")
- Touch devices always use the compact layout, even at 980 px and wider. Android's Desktop site mode no longer cuts off the right side of the player or the volume controls.
- The three-column layout, the top-bar Settings button, and the removed bottom navigation apply only to mouse or trackpad users (`any-pointer: fine`).

### Fixed (progress bar)
- The progress bar and seeking work for streams that do not report a duration at first. The app reads the real duration once per track, then restores the playback position. A timeout keeps playback from getting stuck if the browser never reports a duration. The end time shows `--:--` only when the duration is still unknown.

