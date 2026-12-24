<div align="center">

<img src="https://i.postimg.cc/VLrVFjF1/haieresignaturebiru.webp" alt="Haiere Signature Music Logo" width="140" />

# Signature Music

<a href="https://signature-music.vercel.app/">
  <img src="https://readme-typing-svg.demolab.com?font=Sora&weight=600&size=20&pause=1000&color=7FD8CB&center=true&vCenter=true&width=640&lines=A+web+music+player+for+independent+releases;Synced+lyrics+and+a+clean+listening+view;No+backend,+no+account,+no+build+step" alt="Typing SVG" />
</a>

<br />

<a href="https://signature-music.vercel.app/">
  <img src="https://img.shields.io/badge/Live_Player-signature--music.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Open Signature Music" />
</a>
<a href="https://hajir.is-a.dev/support">
  <img src="https://img.shields.io/badge/Donate-Support_the_Artist-EC4899?style=for-the-badge" alt="Donate to support the artist" />
</a>

<br />

<img src="https://img.shields.io/badge/Version-2.11.8-blue?style=flat-square" alt="Version 2.11.8" />
<img src="https://img.shields.io/badge/Status-Live-purple?style=flat-square" alt="Website live" />
<img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License" />
<img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=flat-square" alt="PRs Welcome" />

<br />

<img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
<img src="https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript ES modules" />
<img src="https://img.shields.io/badge/Lyrics-LRC_Synced-F59E0B?style=flat-square" alt="Synced LRC lyrics" />
<img src="https://img.shields.io/badge/Media_Session-API-8B5CF6?style=flat-square" alt="Media Session API" />
<img src="https://img.shields.io/badge/Privacy-Client_Side-success?style=flat-square" alt="Client-side preferences" />
<img src="https://img.shields.io/badge/i18n-ID_%2F_EN-blueviolet?style=flat-square" alt="Indonesian and English" />
<img src="https://img.shields.io/badge/Routing-History_API-0EA5E9?style=flat-square" alt="Client-side History API routing" />
<img src="https://img.shields.io/badge/A11y-Keyboard_Ready-22C55E?style=flat-square" alt="Keyboard accessible" />

</div>

---

<div align="center">

### Table of Contents

<table>
<tr>
<td valign="top" width="33%">

**Getting Started**

- [Overview](#overview)
- [What's New in v2.11.8](#whats-new-in-v2118)
- [Features](#features)
- [Built With](#built-with)
- [Requirements](#requirements)
- [Installation](#installation)
- [Quick Start](#quick-start)

</td>
<td valign="top" width="33%">

**Reference**

- [Usage](#usage)
- [URL Routes](#url-routes)
- [Lyrics](#lyrics)
- [Internationalization](#internationalization)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Local Storage](#local-storage)
- [Project Structure](#project-structure)
- [Music Data](#music-data)
- [Supported Platforms](#supported-platforms)
- [Privacy](#privacy)

</td>
<td valign="top" width="33%">

**Community**

- [Security Considerations](#security-considerations)
- [Performance Notes](#performance-notes)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Development Setup](#development-setup)
- [License](#license)
- [Credits](#credits)
- [Support and Contact](#support-and-contact)

</td>
</tr>
</table>

</div>

---

## Overview

> **Signature Music** is a static web music player for independent artists, labels, and curated music catalogues.

<table>
<tr>
<td width="33%" valign="top">

### For Artists and Labels

Share original releases through a clean web player with shareable song links and synced lyrics.

</td>
<td width="33%" valign="top">

### For Developers

A lightweight, customisable player with no backend, no framework, and no build step.

</td>
<td width="33%" valign="top">

### For Listeners

Browse the catalogue, follow the lyrics as the song plays, save favourites, and listen on desktop or mobile, in English or Indonesian.

</td>
</tr>
</table>

The player offers catalogue browsing with search and genre filters, favourites, shuffle and repeat, a sleep timer, direct downloads, shareable song links, synced lyrics, light and dark themes, bilingual support, and system media controls where the browser supports them.

> [!NOTE]
> The application does not require a user account or external database. Preferences (favourites, volume, playback state, theme, language, and lyric display) are stored locally in the browser.

---

## What's New in v2.11.8

Released 25 December 2026.

- New album **HQ** with four English tracks: Front Deks, Static Noise, Home in Your Heart, and Number One.
- Synced lyrics for all four tracks.
- The catalogue now has 17 tracks.

---

## What's New in v2.11.7

<table>
<tr>
<td width="50%" valign="top">

### Interface and Layout

- Redesigned interface built on a token-based design system with light and dark themes.
- Desktop uses a three-column layout: synced lyrics, the player, and the catalogue. The bottom navigation is removed on desktop.
- Settings moved to a button in the top bar on desktop, and to the bottom navigation on mobile.
- Catalogue redesigned as a card grid with square artwork.
- Mobile navigation uses a floating pill, with the mini player stacked above it.

</td>
<td width="50%" valign="top">

### Playback and Lyrics

- Synced lyrics from LRC files, with the active line highlighted and auto-scrolled.
- Click a lyric line to jump to that moment in the song.
- New share links in the form `/play/<12-digit code>`. Old `/playing/...` links still work.
- Share text follows the active language.
- Unavailable durations show as `--:--` instead of `0:00`.
- Tracks without lyrics show a clear empty state.

</td>
</tr>
</table>

---

## Features

### Catalogue

- 17 tracks from Muhaajir's releases, grouped by album.
- Filter by all songs or favourites, and by genre.
- Search across titles, albums, artists, and genres.
- Card grid with artwork, title, and album. The current track is highlighted.

### Playback Controls

<table>
<tr>
<td width="50%" valign="top">

- Play and pause with a short fade in and out.
- Previous and next track.
- Seek backward and forward, and click the progress bar.
- Shuffle and repeat.

</td>
<td width="50%" valign="top">

- Volume control.
- Sleep timer (15, 30, 60, or 90 minutes).
- Playback state is restored after a reload.
- Friendly error messages when audio cannot play.

</td>
</tr>
</table>

### Lyrics

- Synced lyrics from LRC timestamps (`[mm:ss.xx]`, `[mm:ss.xxx]`, `[mm:ss:xx]`).
- The active line glows, finished lines fade, and upcoming lines are slightly brighter.
- Lines in brackets are shown as backing lines and can be hidden in Settings.
- The home screen shows the current line. Full lyrics open in their own view.

### Favourites

- Mark tracks as favourites and filter the catalogue to show them.
- Favourites are stored in the browser (`localStorage`).

### Sharing and Downloads

- Share the current track through the Web Share API when available.
- Otherwise the share message is copied to the clipboard.
- The share message contains the song link and follows the active language.
- A download dialog opens the track's audio file.

### Interface

- Light and dark themes. The theme follows the device until you choose one.
- Keyboard shortcuts on desktop.
- Visible focus states, accessible labels, and a skip link.
- Respects `prefers-reduced-motion`.

---

## Built With

| Layer | Used |
|---|---|
| **Markup** | HTML5 semantic elements, native `<dialog>` for downloads |
| **Styling** | CSS3, CSS custom properties, CSS Grid, Flexbox, `clamp()`, `dvh` units |
| **Logic** | Vanilla JavaScript, ES modules |
| **Audio** | HTML5 Audio API |
| **System Integration** | Media Session API where supported |
| **Routing** | History API (`pushState`, `replaceState`, `popstate`) |
| **Typography** | Google Fonts (Sora, Inter, JetBrains Mono) |
| **Testing** | Node.js built-in test runner (`node:test`) |
| **Deployment** | Vercel static hosting with URL rewrites |

> No framework or package installation is required to run the application.

---

## Requirements

| Requirement | Details |
|---|---|
| **Browser** | A modern web browser with JavaScript enabled |
| **Audio** | Support for the HTML `<audio>` element |
| **Modules** | Support for ES modules |
| **Layout** | Support for CSS Grid, Flexbox, and `dvh` units |
| **Network** | Access to load remote audio, artwork, and fonts |
| **Deployment** | A static host that rewrites unknown paths to `index.html` |
| **Development checks** | Node.js 22 or newer (for `npm run lint` and `npm test`) |

**Recommended browsers:** Google Chrome, Mozilla Firefox, Microsoft Edge, Apple Safari, and current Android and iOS browsers.

> [!NOTE]
> Media Session controls and downloads may behave differently depending on the browser and operating system.

---

## Installation

### Use the Live Version

<div align="center">

**[signature-music.vercel.app](https://signature-music.vercel.app/)**

</div>

### Clone the Repository

```bash
git clone https://github.com/haiere/signature-music
cd signature-music
```

Then open `index.html` in a modern browser.

### Use a Local Development Server

For reliable ES module behaviour and History API routing, use a local static server or the Vercel CLI:

<table>
<tr>
<td width="50%" valign="top">

Node.js

```bash
npx serve . -l 5173
```

</td>
<td width="50%" valign="top">

Vercel (recommended for routing)

```bash
npx vercel dev
```

</td>
</tr>
</table>

Then open the local URL printed by the server.

> [!NOTE]
> No build step, package installation, environment variable, or backend service is required to run the player. Direct navigation to `/play/...`, `/playing/...`, and `/search/...` requires the host to rewrite unknown paths to `index.html`. `vercel.json` handles this on Vercel. A plain static server returns 404 for direct access to these routes, but in-app navigation still works.

---

## Quick Start

1. Open Signature Music.
2. Pick a track from the catalogue, or press play on the home screen.
3. Follow the lyrics as the track plays. Click a line to jump to it.
4. Adjust the volume, or turn on shuffle or repeat.
5. Save tracks to your favourites.
6. Open Settings (top bar on desktop, bottom bar on mobile) to change the theme, language, lyric display, or sleep timer.
7. Share or download the current track.
8. Support the artist through the Donate link.

---

## Usage

### Desktop Layout (1024px and above)

| Column | Content |
|---|---|
| Left | Synced lyrics for the current track (full lyrics view) |
| Centre | Home player: artwork, track information, playback controls. Settings replaces this column when open. |
| Right | Catalogue: search, filters, and card grid |

The top bar holds the brand on the left, and on the right the Settings button and the theme toggle. There is no bottom navigation on desktop.

### Mobile and Tablet Layout (below 1024px)

| Element | Purpose |
|---|---|
| **Home** | Player with artwork, track information, and controls |
| **Explore** | Catalogue: search, filters, and card grid |
| **Settings** | Theme, lyric display, language, sleep timer, and about |
| **Floating pill** | Bottom navigation with Home, Explore, and Settings |
| **Mini player** | Shown above the navigation on Explore and the lyrics view |
| **Menu drawer** | Share, download, support, and settings (top-bar menu button) |

### Responsive Behaviour

| Viewport | Layout |
|---|---|
| Desktop (1024px and above) | Three columns, no bottom navigation, Settings in the top bar |
| Tablet (640px to 1023px) | Single column with a maximum width of 760px |
| Mobile (below 640px) | Single view with floating navigation and mini player |

---

## URL Routes

| Route | Behaviour |
|---|---|
| `/` | Home. Restores the last active track without changing the URL. |
| `/play/<12-digit code>` | Loads the track with that share code and opens the player. This is the share link format. |
| `/playing/<song-slug>/<artist-slug>` | Legacy link. Still loads the matching track. |
| `/search/<song-slug>/<artist-slug>` | Loads the matching track and opens Explore. |
| Unknown code or slug | Shows the not-found view with a link back to Explore. |

Example share link: `https://signature-music.vercel.app/play/241220839498`

Track routes are read on page load and on browser navigation. Autoplay is never triggered without a user interaction.

---

## Lyrics

Lyrics are stored as LRC text in `lyrics-data.js`, keyed by track `id`. The parser in `lyrics.js` supports:

- Timestamps `[mm:ss.xx]`, `[mm:ss.xxx]`, and `[mm:ss:xx]`. One line may carry several timestamps.
- Metadata tags `ti`, `ar`, `al`, `au`, `by`, and `la` (case-insensitive).
- Zero-width spaces and blank lines are ignored. Lines are sorted by time.
- Lines wrapped in brackets, such as `(backing vocals)`, are treated as backing lines.

To add lyrics, add an entry to `LYRICS` in `lyrics-data.js`. A track without an entry shows the "Lyrics unavailable" state. Lyric lookup uses binary search, so long lyric files stay fast.

---

## Internationalization

The interface supports two languages: Indonesian (`id`, default) and English (`en`).

### How It Works

- Translations live in `i18n.js`.
- Elements reference keys through `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, and `data-i18n-title` attributes.
- The active language is stored in `localStorage` under `haiere_lang`.
- The language selector is in Settings. Share text follows the active language.
- Missing keys fall back to English, then to the key name.

### Adding a Translation

1. Add the key to both the `en` and `id` objects in `i18n.js`.
2. Reference the key from HTML with the matching `data-i18n-*` attribute.
3. Call `applyTranslations()` after you add dynamic content.

---

## Keyboard Shortcuts

| Key or Combination | Action |
|---|---|
| Space or K | Play or pause |
| Left Arrow / Right Arrow | Seek backward or forward 5 seconds |
| Shift + Left Arrow / Shift + Right Arrow | Previous or next track |
| Up Arrow / Down Arrow | Increase or decrease volume |
| F | Toggle favourite |
| S | Toggle shuffle |
| R | Toggle repeat |
| Esc | Close the menu or dialog |

> [!NOTE]
> Shortcuts are ignored while focus is in a text field or select element. Combinations with Ctrl, Alt, or Cmd are passed to the browser.

---

## Local Storage

Signature Music stores preferences locally in the browser.

| Key | Stored data |
|---|---|
| `haiere_fav` | Favourite track titles |
| `haiere_vol` | Volume level |
| `haiere_state` | Current track, volume, shuffle, and repeat state |
| `haiere_theme` | Theme choice (`light` or `dark`) |
| `haiere_backing` | Whether backing lyric lines are shown |
| `haiere_lang` | Language (`id` or `en`) |
| `haiere_durations` | Track durations learned while playing |

> [!NOTE]
> Clearing site data, changing browser profiles, or using private browsing may remove stored preferences. The application does not synchronise preferences across devices.

---

## Project Structure

```text
signature-music/
├── index.html          # Layout: top bar, home, lyrics, explore, settings, navigation, dialogs
├── style.css           # Design tokens, themes, components, responsive layout
├── script.js           # Playback, lyric sync, navigation, explore, settings, shortcuts
├── icons.js            # Single-style SVG icon set
├── lyrics.js           # LRC parser and binary search
├── lyrics-data.js      # LRC lyrics per track
├── data-song.js        # Track catalogue
├── i18n.js             # English and Indonesian strings
├── utils.js            # Slugs, time formatting, song lookup, path builders
├── router.js           # History API routing for /play, /playing, /search
├── sw.js               # Service worker source (not registered yet)
├── manifest.webmanifest
├── vercel.json         # URL rewrites for client-side routes
├── tests/              # Unit tests (node:test)
├── CHANGELOG.md        # Release notes
├── package.json        # Scripts: lint, test, serve
├── README.md           # Project documentation
└── LICENSE             # MIT license
```

---

## Music Data

Tracks live in `data-song.js` as an array of objects:

```javascript
export const SONGS = [
    {
        id: "lintasan-tak-bermakna",     // stable identifier (lyrics and favourites use the title)
        shareCode: "371100063264",       // unique 12-digit code, fixed, used in /play/ links
        title: "Lintasan Tak Bermakna",
        artist: "Muhaajir",
        by: "Hajir Muhaajir",            // writer credit
        lang: "ID",
        album: "Fragmen Suara",
        track: 1,                        // track number within the album
        genres: ["Post-Rock"],           // list, used for badges and filters
        audioUrl: "https://files.catbox.moe/7p3gmt.opus",
        coverUrl: "https://i.postimg.cc/W3pHjGCQ/fragmen.webp",
        fallbackCoverUrl: FALLBACK_COVER // used when coverUrl fails to load
    }
];
```

| Field | Description |
|---|---|
| `id` | Stable identifier. Used for lyrics. Do not change it after release. |
| `shareCode` | Unique 12-digit code for `/play/` links. Do not change it after release. |
| `title`, `artist`, `album` | Display metadata |
| `by` | Writer credit |
| `lang` | Language code of the lyrics or track |
| `track` | Track number within the album |
| `genres` | Array of genre labels |
| `audioUrl` | Remote audio file (HTTPS) |
| `coverUrl`, `fallbackCoverUrl` | Artwork and its fallback |

> [!IMPORTANT]
> Favourites are saved by track title. Changing a title means existing favourites for that track no longer match.

### Remote Media Hosting

Audio and artwork are hosted externally (files.catbox.moe for audio and i.postimg.cc for artwork). The availability, speed, and CORS configuration of these hosts affect playback and downloads.

### When Adding New Tracks

- Use HTTPS URLs.
- Confirm that the audio file is publicly accessible and plays in a browser.
- Give the track a unique `shareCode` and a `fallbackCoverUrl`.
- Add LRC lyrics to `lyrics-data.js` if they are available.
- Verify that you have permission to distribute the music and artwork.

---

## Supported Platforms

<table>
<tr>
<td width="33%" valign="top">

Desktop

- Windows
- macOS
- Linux
- Modern desktop browsers

</td>
<td width="33%" valign="top">

Tablet

- iPadOS browsers
- Android tablet browsers
- Touch-enabled Chromium and WebKit browsers

</td>
<td width="33%" valign="top">

Mobile

- iOS Safari
- Android Chrome
- Other modern mobile browsers

</td>
</tr>
</table>

> [!NOTE]
> Mobile playback may be affected by operating-system restrictions, background-tab policies, battery-saving modes, and the requirement for a user interaction before audio can start.

---

## Privacy

Signature Music does not require an account and does not collect personal profile information for its core features.

<table>
<tr>
<td width="50%" valign="top">

During Normal Use

- Favourites and preferences are stored locally in the browser.
- The application does not require a remote user database.
- The application does not transmit favourite lists or playback state.
- The application does not set tracking cookies.

</td>
<td width="50%" valign="top">

External Requests

The application may request:

- Remote audio files
- Remote album artwork
- Google Fonts
- The donation and legal pages on hajir.is-a.dev when those links are selected

</td>
</tr>
</table>

> [!IMPORTANT]
> External hosts can see requests for the resources they serve. "Client-side" describes how preferences are processed, not the network behaviour of external audio, image, font, or donation services.

---

## Security Considerations

Only use audio and artwork URLs from sources you trust.

<table>
<tr>
<td width="50%" valign="top">

Best Practices

- Use HTTPS for all remote media URLs.
- Do not place private or access-controlled media URLs in a public repository.
- Do not put API keys or secret tokens in `data-song.js`.
- Avoid personal information in track metadata unless it is intended to be public.
- Review hosting terms before you distribute copyrighted media.

</td>
<td width="50%" valign="top">

Deployment

- Use a Content Security Policy when you deploy the player on your own domain.
- Validate media URLs before you add them to the catalogue.
- Treat downloaded media according to the licence and rights attached to the original content.

</td>
</tr>
</table>

> [!WARNING]
> The player does not provide access control. Anyone who can open the public application can inspect the configured track URLs.

---

## Performance Notes

<table>
<tr>
<td width="50%" valign="top">

Design Choices

- Design tokens keep colours and spacing consistent across both themes.
- Animations use `transform` and `opacity` only, so they do not trigger layout.
- Lyric lookup uses binary search.
- The player has no large frontend framework.
- Images load lazily in the catalogue.
- Reduced-motion preferences are respected.

</td>
<td width="50%" valign="top">

For Better Performance

- Use appropriately sized artwork (square, around 600 px or larger for sharp display).
- Use efficient audio formats.
- Compress cover images before you host them.
- Keep the catalogue data lightweight.

</td>
</tr>
</table>

> [!NOTE]
> Remote audio performance depends on the media host and the network. Large artwork files increase memory use on mobile devices.

---

## Troubleshooting

<details>
<summary><b>Audio does not play</b></summary>

<br />

Check that:

- Your internet connection is working.
- The audio URL is reachable.
- Your browser supports the audio format.
- The media host allows browser playback.
- You have interacted with the page (browsers block autoplay until then).
- The device is not muted.

</details>

<details>
<summary><b>Artwork does not load</b></summary>

<br />

Check that:

- The image URL is correct and uses HTTPS.
- The image host is reachable.
- The fallback artwork appears when the remote image fails.

</details>

<details>
<summary><b>Lyrics are missing for a track</b></summary>

<br />

- A track without an entry in `lyrics-data.js` shows the "Lyrics unavailable" state. This is expected.
- If lyrics exist but do not sync, check that the lines start with timestamps in one of the supported formats.

</details>

<details>
<summary><b>A song link does not open after refresh</b></summary>

<br />

Client-side routes such as `/play/...`, `/playing/...`, and `/search/...` require the host to rewrite unknown paths to `index.html`.

- On Vercel, `vercel.json` handles this.
- On other static hosts, add an equivalent rewrite rule.
- On a plain local server, use `npx vercel dev` for full routing support.

In-app navigation still updates the URL even without rewrites.

</details>

<details>
<summary><b>The Settings button is missing on desktop</b></summary>

<br />

The Settings button sits in the top bar at 1024px and above. On smaller screens Settings is in the bottom navigation instead.

</details>

<details>
<summary><b>The language does not change</b></summary>

<br />

Check that:

- You changed the language in Settings.
- `localStorage` is available and not blocked by the browser.
- The page is not in a private mode that blocks storage.

</details>

<details>
<summary><b>Download does not work</b></summary>

<br />

Downloads depend on browser security rules, the remote server's headers, and whether the media host allows downloads. Playback can still work when direct download is restricted.

</details>

<details>
<summary><b>Keyboard shortcuts do not work</b></summary>

<br />

Check that focus is not inside a text field or select element, and that the browser has not reserved the key combination.

</details>

<details>
<summary><b>Media controls are missing</b></summary>

<br />

The Media Session API is not supported consistently across browsers. The player remains fully usable through its own interface.

</details>

---

## Roadmap

Possible future enhancements:

<table>
<tr>
<td width="50%" valign="top">

Playback and Content

- User-created playlists
- Importing playlists from URLs
- Offline caching with the existing service worker
- Equaliser controls
- Audio visualiser
- Additional audio sources

</td>
<td width="50%" valign="top">

Platform and Tooling

- Improved download handling
- Optional PWA installation
- Media queue management
- Additional languages beyond English and Indonesian
- Cross-device preference synchronisation

</td>
</tr>
</table>

> [!NOTE]
> These features are not necessarily implemented in the current version.

---

## Contributing

Signature Music is maintained as a curated listening project. Feedback, suggestions, documentation improvements, and bug reports are welcome.

### Before Contributing

<table>
<tr>
<td width="50%" valign="top">

- Keep the interface lightweight.
- Preserve mobile usability and the desktop layout.
- Avoid unnecessary dependencies.
- Do not add tracking without clear documentation.
- Do not commit copyrighted media without permission.

</td>
<td width="50%" valign="top">

- Do not add private media URLs or credentials.
- Test playback on desktop and mobile browsers.
- Test keyboard and touch interactions.
- Run `npm run lint` and `npm test`.
- Keep translation keys in sync between English and Indonesian.

</td>
</tr>
</table>

### Contribution Workflow

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes.
4. Run the checks and test the player locally.
5. Commit: `git commit -m "Describe your change"`
6. Push the branch: `git push origin feature/your-feature-name`
7. Open a pull request.

---

## Development Setup

No build step is required.

### Local Development

1. Clone the repository.
2. Start a static server or `npx vercel dev`.
3. Open the local URL.
4. Edit the source files and refresh the browser.

### Checks

```bash
npm run lint   # syntax checks for every JavaScript module
npm test       # unit tests: slugs, time, share codes, LRC parser, data integrity
```

Node.js 22 or newer is required for `npm test`, because the glob pattern is expanded by the shell.

### Common Development Tasks

| File | Purpose |
|---|---|
| `data-song.js` | Update the track catalogue |
| `lyrics-data.js` | Add or edit LRC lyrics |
| `style.css` | Change themes, layout, and components |
| `script.js` | Change playback, lyric sync, and UI behaviour |
| `i18n.js` | Update translations |
| `router.js` | Change route patterns and share URL behaviour |
| `utils.js` | Add or change shared helpers |
| `index.html` | Change structure and metadata |
| `vercel.json` | Adjust URL rewrite rules |

### Testing Checklist

- Test playback on desktop and mobile.
- Test that state persists after a reload.
- Test the sleep timer, shuffle, and repeat.
- Test lyric sync, including a click on a lyric line.
- Test keyboard shortcuts.
- Test the language switcher and confirm text and aria labels update.
- Test the theme toggle in both light and dark modes.
- Test `/play/<code>`, the legacy `/playing/...` route, and `/search/...`.
- Test unknown routes and confirm the not-found view appears.
- Test sharing and confirm the copied text opens the correct song.
- Test the fallback artwork by temporarily breaking a cover URL.

---

## License

Signature Music is released under the MIT License. See the LICENSE file for the full text.

> [!IMPORTANT]
> Musical recordings, compositions, lyrics, artwork, names, and related media remain the property of their respective copyright holders. The code licence does not grant permission to redistribute the music or artwork.

---

## Credits

<div align="center">

| Role | Attribution |
|---|---|
| Artist | Muhaajir |
| Writer | Hajir Muhaajir |
| Design and Development | Regina · Resonance Studio |
| Developed by | Haiere and HajirStudio |
| Typography | Google Fonts (Sora, Inter, JetBrains Mono) |
| Audio Hosting | External media hosting providers |
| Artwork Hosting | External image hosting providers |

</div>

---

## Support and Contact

For questions, feedback, or bug reports:

- Open an issue in the project repository.
- Report broken audio or artwork URLs with the affected track name.
- Include browser and device details for playback problems.
- Include the current route for navigation problems.

You can also support the artist and continued development:

<div align="center">

<a href="https://hajir.is-a.dev/support">
  <img src="https://img.shields.io/badge/Donate-Support_the_Artist-EC4899?style=for-the-badge" alt="Donate to support the artist" />
</a>

<br />
<br />

<sub>Donate through hajir.is-a.dev/support.</sub>

</div>

---

<div align="center">

Made for independent music, focused listening, and expressive sound.

<br />

<a href="https://signature-music.vercel.app/">
  <img src="https://img.shields.io/badge/Open_Signature_Music-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Open Signature Music" />
</a>
<a href="https://hajir.is-a.dev/support">
  <img src="https://img.shields.io/badge/Donate-Support_the_Artist-EC4899?style=for-the-badge" alt="Donate to support the artist" />
</a>

<br />
<br />

<sub>
© 2026 Muhaajir Made With Love · <a href="https://hajir.is-a.dev/raia-footer/privacy">Privacy</a> · <a href="https://hajir.is-a.dev/raia-footer/terms">Terms</a> · <a href="https://hajir.is-a.dev/connect">Connect</a> · <a href="https://hajir.is-a.dev/support">Donate</a>
</sub>

<br />
<br />

<sub>Last updated: December 2026 · Signature Music v2.11.8</sub>

</div>
