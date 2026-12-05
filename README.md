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
| Close All | — | clears the desktop |

The Start menu mirrors these, and every open window gets a taskbar button.

## Changes from upstream web98

- `hardcoded.js` (the upstream demo profiles, `zigzag1001` and `weekOldRoadkill`) is replaced by `portfolio.js`, which holds all the content and the window builders.
- `portfolio.css` adds content styles plus the custom Start button and side banner.
- Desktop icons are now created in `portfolio.js`; the two demo icons that `script.js` created on load were removed.
- Removed the third-party analytics script and the hot-linked Start button image (rebuilt from a local icon).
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
