# Peter — Portfolio

A personal portfolio built on top of [web98](https://github.com/zigzag1001/web98), a browser-based Windows 98 desktop environment. Instead of a scrolling page, the portfolio is a desktop: double-click an icon, drag windows around, resize them, minimize them.

![preview](preview.png)

## What is here

| Icon | Opens | Contains |
| --- | --- | --- |
| My Computer | `skills.txt` | the stack, grouped, in a notepad window |
| About Me | About window | who I am, what I do, what I am looking for |
| Projects | Project list | seven projects; double-click a row for screenshots and detail |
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
| `#project/llm` · `#project/poggers` · `#project/pixelsort` · `#project/web98` · `#project/pixelwind` · `#project/vps` · `#project/benchbolt` | one project detail |
| `#experience` · `#resume` · `#skills` · `#contact` | those windows |
| `#games` | Games launcher |
| `#game/popup-blitz` | Games launcher, Pop-Up Blitz highlighted |
| `#highscores/popup-blitz` | High scores for a game |

## Games

Desktop-native arcade toys. Every pop-up is a real window, and the desktop itself is the board.

**Pop-Up Blitz** — error and warning pop-ups spawn and drift; close them with their title-bar
X before they expire. "Document" pop-ups must be left alone. 60 seconds, 3 lives, combo
multiplier, and a difficulty ramp. Open it from the **🎮 Games** desktop icon, the Start menu,
or `#games`.

Scores are kept per game. With no backend configured the site saves your personal best and a
local top-10 (localStorage). On your first submitted score you are asked for a display name.

### Adding a game

`games.js` exposes `GAMES.registry` and a `registerGame(def)` contract. A definition provides
`id`, `name`, `icon`, `tagline`, `skills`, `duration`, `lives`, and the hooks `init`, `update`,
`onPopupClosed`, `onPopupExpired`, `summary`, `teardown`. The shared shell owns the HUD, the
rAF clock, pause/visibility, teardown, and score submission; a second game only supplies its
per-entity builder. The launcher, routes (`#game/<id>`, `#highscores/<id>`) and leaderboard
keys are all generic.

### Leaderboard contract

Set `GAMES_API_BASE` at the top of `games.js` (e.g. `https://z.001201.xyz/api`); leave it empty
for local-only. The client speaks:

```
GET  {BASE}/games/{id}/scores?limit=10
200  {"game":"popup-blitz","entries":[{name,score,combo,accuracy,duration,createdAt}]}

POST {BASE}/games/{id}/scores   {"name","score","combo","accuracy","duration","client"}
201  {"ok":true,"rank":3,"entry":{...}}
400  {"ok":false,"error":"invalid_payload"}      429 {"ok":false,"error":"rate_limited"}
```

CORS must allow `https://z.001201.xyz` (and `http://localhost:8000` in dev) for
`GET, POST, OPTIONS` with `Content-Type`, no credentials. **The server must validate and
rate-limit**: client scores are forgeable, so this is a vanity board, not a competition.

localStorage keys: `web98.games.name`, `web98.games.namePrompted`,
`web98.games.pb.<id>`, `web98.games.top.<id>`. "Clear my local scores" in the High Scores
window removes the last two.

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
| `game-open` · `game-start` · `game-end` | `game`, plus score/combo/accuracy/duration/reason |
| `game-score-submit` · `game-name-prompt` · `game-highscores-open` | `game`, `mode` |
| `desktop-action` | `action` (`arrange-icons`, `line-up-icons`, `refresh`, `new-folder`) |

## Credits

Window manager, taskbar, dragging and resizing are from [web98](https://github.com/zigzag1001/web98). Icon set from [win98icons.alexmeub.com](https://win98icons.alexmeub.com/). Styling from [98.css](https://jdan.github.io/98.css/).
