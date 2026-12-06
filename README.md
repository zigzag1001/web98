# Peter — Portfolio

A personal portfolio built on top of [web98](https://github.com/zigzag1001/web98), a browser-based Windows 98 desktop environment. Instead of a scrolling page, the portfolio is a desktop: double-click an icon, drag windows around, resize them, minimize them.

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
| Recycle Bin | Bin window | deleted projects plus any desktop icon you drag onto it; Restore and Empty Bin |

The Start menu keeps the upstream layout — New Window, Random Windows, Close All, then the
portfolio entries — with the original rotated "Windows98" banner.

Right-click the desktop for **Arrange Icons**, **Refresh**, **New Folder** and **Display
Properties**; right-click any icon for **Open**, **Send to Recycle Bin** and **Properties**.
The tray speaker opens a volume/mute control for the small synthesized system sounds, and the
calendar or the clock opens a live **Date/Time** window. Display Properties wallpapers are saved
per browser with `localStorage`.

The Start menu mirrors these, and every open window gets a taskbar button.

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

Events, all with properties:

| Event | Properties |
| --- | --- |
| `window-open` / `window-focus` | `window` (tag, e.g. `projects`, `project:llm`) |
| `live-demo` | `url`, `project` |
| `project-open` | `project`, `name` |
| `outbound` | `url`, `from` (`about`, `contact`, `project:<key>`, `start-menu`) |
| `easter-egg` | `egg` (`random-windows`, `custom-window`, `recycle-bin`) |
| `easter-egg-run` | `egg`, plus counts or item names |
| `desktop-action` | `action` (`arrange-icons`, `line-up-icons`, `refresh`, `new-folder`) |

## Credits

Window manager, taskbar, dragging and resizing are from [web98](https://github.com/zigzag1001/web98). Icon set from [win98icons.alexmeub.com](https://win98icons.alexmeub.com/). Styling from [98.css](https://jdan.github.io/98.css/).
