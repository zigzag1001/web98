# Peter Saburov — Portfolio

A personal portfolio built on top of [web98](https://github.com/zigzag1001/web98), a browser-based Windows 98 desktop environment. Instead of a scrolling page, the portfolio is a desktop: double-click an icon, drag windows around, resize them, minimize them.

**Live:** https://z.001201.xyz

![preview](preview.png)

## What is here

| Icon | Opens | Contains |
| --- | --- | --- |
| My Computer | `skills.txt` | the stack, grouped, in a notepad window |
| About Me | About window | who I am, what I do, what I am looking for |
| Projects | Project list | six projects; double-click a row for screenshots and detail |
| Experience | Timeline | Nokia co-op, self-hosted infrastructure, open source, education |
| Résumé | Paper window | the resume as a document |
| Contact | Contact card | GitHub, LinkedIn, website, QR code |
| GitHub | github.com/zigzag1001 | — |
| Recycle Bin | Bin window | deleted projects, with an Empty Bin button |

The Start menu keeps the upstream layout — New Window, Random Windows, Close All, then the
portfolio entries — with the original rotated "Windows98" banner.

The Start menu mirrors these, and every open window gets a taskbar button.

## Easter eggs

`randomWinodws()` and `customWin()` are copied unchanged from the upstream `hardcoded.js` — same
dialog, same copy, same random-window behaviour. On top of those:

- **Recycle Bin** (desktop): deleted projects, with a Restore and an Empty Bin button.

## Deep links

Every view has a URL. The hash is kept in sync as you open windows, and loading a link opens
straight to that view (`#about` is the default).

| Route | Opens |
| --- | --- |
| `#about` | About Me (default) |
| `#projects` | Project list |
| `#project/llm` · `#project/poggers` · `#project/pixelsort` · `#project/web98` · `#project/pixelwind` · `#project/vps` | one project detail |
| `#experience` · `#resume` · `#skills` · `#contact` | those windows |

## Analytics

Umami is loaded from the existing self-hosted instance. Nothing may define `window.umami`
before it — the tracker only installs itself when the global is absent (`t.umami || (t.umami = …)`),
so a stub in `<head>` silently swallows every event. `track()` in `portfolio.js` no-ops when the
global is missing, which is enough for the blocked-script case.

Events, all with properties:

| Event | Properties |
| --- | --- |
| `window-open` / `window-focus` | `window` (tag, e.g. `projects`, `project:llm`) |
| `live-demo` | `url`, `project` |
| `project-open` | `project`, `name` |
| `outbound` | `url`, `from` (`about`, `contact`, `project:<key>`, `start-menu`) |
| `easter-egg` | `egg` (`random-windows`, `custom-window`, `recycle-bin`, `konami`) |
| `easter-egg-run` | `egg`, plus counts or item names |

## Changes from upstream web98

- `hardcoded.js` (the upstream demo profiles, `zigzag1001` and `weekOldRoadkill`) is replaced by `portfolio.js`, which holds all the content and the window builders.
- `portfolio.css` adds content styles plus the custom Start button and side banner.
- Desktop icons are now created in `portfolio.js`; the two demo icons that `script.js` created on load were removed.
- Rebuilt the Start button as CSS bevel plus a local flag icon (the upstream hot-linked a DeviantArt bitmap).
- Removed the two demo desktop icons that `script.js` created on load; icons live in `portfolio.js`.
- Live demos open in an iframe window, exactly as the upstream profile rows did, and point at
  `zigzag1001.github.io` (the z.001201.xyz redirect target).
- Window bodies are flex columns so content cannot spill outside the frame; the skills Notepad scrolls inside its own border.
- Added a viewport meta tag, tap-to-open on touch devices, and window sizing that fits small screens.
- URL parameters: `?blank` opens the desktop with no windows (useful for screenshots). No other parameters are used.

## Running it

No build step. Open `index.html`, or serve the folder:

```powershell
python -m http.server 8000
```

Requires network access for the 98.css and animate.css CDNs.

## Credits

Window manager, taskbar, dragging and resizing are from [weekOldRoadkill/web98](https://github.com/zigzag1001/web98). Icon set from [win98icons.alexmeub.com](https://win98icons.alexmeub.com/). Styling from [98.css](https://jdan.github.io/98.css/).
