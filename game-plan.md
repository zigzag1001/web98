# Add a desktop-native arcade game to web98

## Context

The portfolio is a Windows 98 desktop in vanilla JS (no build step, no
framework, no persistence). It has a solid window engine but no games. The goal
is a skill-based game that lives *in the desktop itself* — pop-ups are real
windows, the desktop is the board — plus a small framework so more games and a
real leaderboard can be added later without re-architecting.

Decisions confirmed with the user:

- **Flagship: Pop-Up Blitz** — whack-a-mole with real desktop windows. Error and
  warning pop-ups spawn and drift; close them via their title-bar X before they
  expire. "Document" pop-ups must NOT be closed (closing costs points).
- **Scope: one flagship + shared game framework** (registry, HUD, scoring,
  teardown, leaderboard client). A second game is then a drop-in.
- **Leaderboard: client + documented API contract now**, localStorage fallback;
  no server code this pass.
- **Identity: prompt for a display name** on first score submit, saved locally.

## Why it fits the codebase

- `createWindow` / `addWindow` / `removeWindow` build real 98 windows with the
  close button wired, drag, resizers, taskbar registration (`script.js:11`,
  `:145`, `:270`). `closeAll()` → `clearWins('window','norem')` skips `norem`
  elements (`script.js:399`).
- `openTagged(tag, build, dx, dy)` gives single-instance windows
  (`portfolio.js:176`). `track(event,data)` is the guarded analytics wrapper
  (`portfolio.js:11`). `setHash` / `ROUTES` / `openRoute` provide deep links
  (`portfolio.js:626`).
- `.window[data-tag]` lays content out as a flex column filling the space under
  the title bar (`portfolio.css:104`).
- Game art ships already: `joystick-0.png`, `msg_error-*`, `msg_warning-*`.

## Key design decisions (validated against the engine)

- **Target pop-ups are built as direct DOM, not via `createWindow`.** Reason:
  `createWindow` calls `handleDragging`, which attaches permanent
  `mousemove`/`mouseup` listeners on `document` per window and never removes
  them — a 60s run spawning ~50–70 pop-ups would leak 100+ document listeners
  per run. It also attaches an unguarded `umami.track` `dblclick` handler.
  Building the small `.window.game-popup` DOM directly (title bar + close
  button + body/icon) avoids both, adds no taskbar button, and needs no
  min/max/resizers. Pop-ups carry `norem`.
- **One `requestAnimationFrame` clock** (`session.gameTime` advances only while
  running, visible, unpaused); pop-up expiry is tracked in game time. Avoids
  background-tab throttling and makes pause exact.
- **Drift is CSS** (`@keyframes` translating to a per-pop-up `--dx/--dy` over its
  lifetime), paused with a `body.game-paused` class — no per-frame layout work.
- **z-index bands**: pop-ups `90000+`, HUD `99990`, taskbar `99998`, start menu
  `99999`. Normal windows (~50–150) never cover pop-ups.
- **Only three new globals** (`startGames`, `startHighScores`, `GAMES`) so the
  Start-menu inline `onclick` and the `portfolio.js` route hook can reach them;
  everything else is inside one classic-script IIFE. Do **not** use
  `createIcon` for the Games icon (it calls unguarded `umami.track(title)`);
  rebuild the small icon DOM and use `track`.
- `#game/<id>` deep link opens the launcher highlighting that game — it does
  **not** auto-start a run (no ambush with moving windows on landing).

## Files

- **New `games.js`** (loaded after `portfolio.js`): framework, Pop-Up Blitz,
  leaderboard client, name dialog, high-scores window, launcher, routes.
- **New `games.css`** (after `portfolio.css`): HUD, pop-up variants, cards,
  results, scores list, dialogs.
- **Edit `index.html`**: CSS/JS tags; one `🎮 Games` Start-menu item.
- **Edit `portfolio.js`**: one route-delegation line in `openRoute`.
- **Edit `README.md`**: games, controls, routes, HTTP contract, config.
- No changes to `script.js`.

## games.js structure (single IIFE, `'use strict'`)

### Game definition contract

```js
registerGame({
  id, name, icon, tagline, duration, lives,
  init(session), update(session, dt),
  onPopupClosed(session, entity), onPopupExpired(session, entity),
  summary(session), teardown(session)
});
```

The shell owns HUD, the rAF loop, pause/visibility, entity mount/removal,
teardown and submission. A second game only implements these hooks.

### Shared shell

- `startSession(def)` → build HUD (`#game-hud`), kill any active session first
  (guard a `starting` flag vs double-click), close the launcher, run the loop.
- `buildHud(def)` single fixed 98 panel: score, combo, lives, time bar, Pause,
  Quit. `pointer-events:none` with `auto` on buttons so clicks pass through.
- `tick(ts)`: clamp `dt` to ≤0.1s; when running/visible/unpaused advance
  `gameTime`, call `update`, refresh HUD, end on time; otherwise pause.
- `endSession(session, reason)` (`lives|time|abort|desktop-reset|restart`):
  cancel rAF, remove listeners, destroy all pop-ups, remove HUD, clear
  `game-paused`, then show results (except `restart`).
- `pauseSession`/`resumeSession`/`togglePause`; `Escape` toggles pause;
  `visibilitychange` auto-pauses (no auto-resume).

### Pop-up spawning (the environment-as-board part)

`buildGamePopup(spec)` → `.window.game-popup.game-popup--<kind>` with only a
title bar + Close (98.css X) + `.window-body` (32px icon + message). Mounted
into `document.body` (or `.desktop`) with `position:absolute`, no taskbar
registration, no drag handlers. Close `onclick` calls the game's
`onPopupClosed`; the shell removes the element.

- Placement: candidate rect in desktop bounds minus taskbar height, with a
  52px top inset under the HUD; retry up to 8× to avoid overlapping a live
  pop-up (one X never hides another); measure height after append and clamp;
  clamp drift targets to the same bounds.
- Expiry: per-frame `gameTime >= expiresAt` → `onPopupExpired` then destroy.
- External removal (Close All): if an entity's element is gone or animating
  out, drop it without scoring; if all live pop-ups vanish at once, end as
  `desktop-reset` (no submission) so the HUD doesn't float over an empty
  desktop.
- `destroyPopup` is idempotent; a live set allows `endSession` to clear all.

### Pop-Up Blitz rules (concrete)

60s, 3 lives, first spawn at 1.2s. Difficulty vs time `t`:

| | t=0 | t=30 | t=60 |
|---|---|---|---|
| spawn interval `max(.38, 1.10−.012t)` ±15% | 1.10 | 0.74 | 0.38 |
| base lifetime `max(.90, 2.40−.025t)` s | 2.40 | 1.65 | 0.90 |
| max concurrent `min(7, 2+⌊t/12⌋)` | 2 | 4 | 7 |
| kind mix after t>6 | error 55% / warning 20% / document 25% | | |

Warning lifetime = base ×0.9; document lifetime = `min(3.5, base×1.5)` (linger,
clog the cap, tempt a wrong click). Before t=6 only hostile pop-ups spawn.

Scoring: close error `+100×mult`, warning `+150×mult`; close document `−100`
(floor 0), combo reset, no life lost; hostile expiry = −1 life + combo reset;
document expiry neutral. `mult = 1+min(4, ⌊combo/5⌋)` (×1..×5 at 5/10/15/20).
Combo decays to 0 if `>4s` since last correct close.

Result submitted only for `lives`/`time`:
`{name, game, score, combo(best), accuracy, duration, closed, wrong, missed}`,
`accuracy = closed/(closed+wrong+missed)`.

### Leaderboard client + storage

`GamesLB` methods: `getDisplayName/setDisplayName`, `needsNamePrompt/
markPrompted`, `getPersonalBest/recordPersonalBest`, `getLocalTop/
addLocalScore`, `fetchTop(gameId,limit)`, `submit(gameId,entry)`.
`GAMES_API_BASE=''` → no fetch; `submit` saves locally; `fetchTop` returns null.

localStorage (all try/catch for private mode):
`web98.games.name`, `web98.games.namePrompted`, `web98.games.pb.<id>`,
`web98.games.top.<id>` (desc, max 10). Never `innerHTML` server/name values;
build with `textContent` and clamp numbers — treat responses as untrusted.

HTTP contract (documented in README; no server this pass):

```
GET  {BASE}/games/{id}/scores?limit=10
200  {"game":"popup-blitz","entries":[{name,score,combo,accuracy,duration,createdAt}]}
POST {BASE}/games/{id}/scores   {"name","score","combo","accuracy","duration","client"}
201  {"ok":true,"rank":3,"entry":{...}}
400  {"ok":false,"error":"invalid_payload"};  429 {"ok":false,"error":"rate_limited"}
```

CORS for `z.001201.xyz` (+ localhost dev), `GET,POST,OPTIONS`, `Content-Type`,
no credentials. Server must validate (name ≤16 printable chars, score 0..100000,
accuracy 0..1, duration 1..600) and rate-limit. README states plainly: client
scores are forgeable — a vanity board, not a competition.

### Name flow

On a submittable end: always record personal best locally; if no name and not
prompted, open a 98 dialog (`openTagged('name-dialog')`, input maxlength 16,
Enter=OK, Save Score / Skip) to get a sanitized name (trim, strip markup/
control chars, fallback `Player`). Then submit: local always; if API set,
remote and update a status line ("Submitted — rank #3" / "Saved locally" /
"Couldn't reach the scoreboard — saved locally"). If a name exists, skip the
dialog. Never block the UI on the network; guard note updates with `isConnected`.

### Launcher, high scores, icon, routes

- `gamesWindow()` lists `REGISTRY` as cards (icon, name, tagline, skill, best,
  Play / High Scores) — built like `projectsWindow`.
- `openHighScores(gameId)`: `table.filelist`-style sunken list (rank, name,
  score, combo), personal-best highlight, "Clear my local scores", local/online
  status line.
- Results window: big score, best combo, accuracy, personal best, Play Again /
  High Scores / Close.
- Icon: custom-built `joystick-0.png` icon → `startGames`; Start-menu item.
- `GAMES.route(route)` handles `games`, `highscores`, `game/<id>`; called from
  `openRoute` before the existing project branch.

### Analytics (via guarded `track`)

`game-open {game}`, `game-start {game}`, `game-end {game,score,combo,accuracy,
duration,reason}`, `game-score-submit {game,mode}`, `game-name-prompt`,
`game-highscores-open {game}`.

## games.css plan

Reuse bevels (`#fff/#dfdfdf/#404040/#868a8e`), `#008080`, `#000080`,
Pixelated MS Sans Serif. HUD panel fixed top-center (`pointer-events` pass-
through). `.game-popup` absolute, 11px, `will-change:transform`;
`.game-popup .window-body` flex row, 32px pixelated icon; variants `--error/
--warning/--document` set icon/width only — **no colour coding**, so the skill
is reading the title. `@keyframes gameDrift` + `body.game-paused` pause;
`prefers-reduced-motion` disables drift. `.game-card`, `.game-over`,
`.game-stats`, `.hs-*`, `.name-dialog` helpers. Narrow-screen tweaks at ≤560px
(hide HUD labels, clamp pop-up width, taskbar-aware bounds).

## Edge cases handled

Close All mid-run (identified + clean exit), minimize/maximize (absent on
pop-ups), dragging (none on pop-ups, intentional), coarse pointer (taps fire
onclick; optional drift-off and "best with a mouse" hint), z-index bands,
spawn under taskbar/HUD (bounds + clamp), repeated starts (kill prior session,
dedupe HUD, `starting` guard), launcher closed mid-game (session independent;
Quit via HUD confirm dialog), tab hidden (auto-pause, time in game-time), hash
navigation during a run (session unaffected), local-only/CORS-absent fallbacks.

## Verification

1. `cd web98 && python -m http.server 8000`, open `http://localhost:8000`.
2. Games icon → launcher shows Pop-Up Blitz + best score.
3. Play: hostile pop-ups spawn/drift; closing scores and grows combo;
   documents cost points; missed hostiles cost lives; round ends at 0s/0 lives
   with results.
4. HUD updates; minimize or hide tab pauses; Resume works; Escape toggles pause.
5. Close All mid-game: game window closes, no orphan pop-ups/listeners/console
   errors.
6. `#games` and `#game/popup-blitz` deep-link correctly and survive refresh.
7. First submit prompts for a name, saves it, appears in High Scores; second
   submit doesn't re-prompt.
8. `GAMES_API_BASE=''` → local top-10; point at a bad URL → graceful
   "couldn't reach" fallback.
9. No new unguarded `umami.track`; console clean with the tracker blocked.
10. Coarse pointer: tapping an X works; no overflow on a narrow viewport.

## Addendum: other ideas considered

1. **Pop-Up Blitz** *(chosen)* — reaction speed, target discrimination, precision.
2. **Defrag (Jezzball-style)** — wall off a disk map to trap a bouncing
   "fragmentation" ball; spatial planning + geometry. Score = levels + time.
3. **Icon Rush** — desktop icons scatter and roam; drag them home before they
   escape, dodging decoys; drag precision + prioritization.
4. *(deferred, window-style rather than desktop-native)* Minesweeper /
   Solitaire / SkiFree clones as 98 apps — faithful, but they are apps.

The framework above is deliberately generic: adding Defrag or Icon Rush later
means implementing `registerGame({...})` hooks and a popup/entity builder, with
no changes to the shell, launcher, routes, or leaderboard client.
