/* =========================================================
   Games — desktop-native arcade for web98
   Loaded after portfolio.js and shares the global window
   engine (createWindow / addWindow / removeWindow /
   openTagged / addIcon / track / setHash).
   ========================================================= */
(function () {
	'use strict';

	/* scoreboard base, e.g. 'https://z.001201.xyz/api'.
	   empty string = local-only (localStorage). */
	var GAMES_API_BASE = '';
	var API_TIMEOUT = 5000;

	var BASE_Z = 90000;   // pop-up band: above windows, below the taskbar
	var HUD_Z = 99990;

	/* ---------------- small helpers ---------------- */

	function gtrack(event, data) {
		if (typeof track === 'function') track(event, data);
	}

	function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
	function rnd(lo, hi) { return lo + Math.random() * (hi - lo); }
	function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

	function el(tag, cls, text) {
		var n = document.createElement(tag);
		if (cls) n.className = cls;
		if (text != null) n.textContent = text;
		return n;
	}

	function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
	function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
	function lsDel(k) { try { localStorage.removeItem(k); } catch (e) { } }
	function lsJSON(k, fb) {
		var raw = lsGet(k);
		if (!raw) return fb;
		try { return JSON.parse(raw); } catch (e) { return fb; }
	}
	function lsSetJSON(k, v) { try { lsSet(k, JSON.stringify(v)); } catch (e) { } }

	/* ---------------- leaderboard client ---------------- */

	var GamesLB = (function () {
		var NAME_KEY = 'web98.games.name';
		var PROMPT_KEY = 'web98.games.namePrompted';

		function sanitizeName(raw) {
			var s = String(raw == null ? '' : raw)
				.replace(/[\u0000-\u001f\u007f<>"'&]/g, '')
				.replace(/\s+/g, ' ')
				.trim()
				.slice(0, 16);
			return s || 'Player';
		}

		function getDisplayName() { var n = lsGet(NAME_KEY); return n ? String(n) : null; }
		function setDisplayName(name) { var s = sanitizeName(name); lsSet(NAME_KEY, s); return s; }
		function needsNamePrompt() { return !getDisplayName() && lsGet(PROMPT_KEY) !== '1'; }
		function markPrompted() { lsSet(PROMPT_KEY, '1'); }

		function pbKey(id) { return 'web98.games.pb.' + id; }
		function topKey(id) { return 'web98.games.top.' + id; }

		function getPersonalBest(id) { return lsJSON(pbKey(id), null); }
		function recordPersonalBest(id, entry) {
			var cur = getPersonalBest(id);
			if (!cur || Number(entry.score) > Number(cur.score)) {
				lsSetJSON(pbKey(id), entry);
				return entry;
			}
			return cur;
		}

		function getLocalTop(id) {
			var t = lsJSON(topKey(id), []);
			return Array.isArray(t) ? t : [];
		}
		function addLocalScore(id, entry) {
			var t = getLocalTop(id);
			t.push(entry);
			t.sort(function (a, b) { return Number(b.score) - Number(a.score); });
			t = t.slice(0, 10);
			lsSetJSON(topKey(id), t);
			return t;
		}
		function clearLocal(id) { lsDel(pbKey(id)); lsDel(topKey(id)); }

		function num(v, lo, hi, fb) {
			var n = Number(v);
			if (!isFinite(n)) return fb;
			return clamp(n, lo, hi);
		}

		function normalizeEntries(list) {
			if (!Array.isArray(list)) return [];
			return list.map(function (r) {
				return {
					name: sanitizeName(r && r.name),
					score: num(r && r.score, 0, 100000, 0),
					combo: num(r && r.combo, 0, 100000, 0),
					accuracy: num(r && r.accuracy, 0, 1, 0),
					duration: num(r && r.duration, 0, 600, 0)
				};
			}).sort(function (a, b) { return b.score - a.score; });
		}

		function apiUrl(id, path) {
			return GAMES_API_BASE.replace(/\/+$/, '') + '/games/' + encodeURIComponent(id) + path;
		}

		function fetchTop(id, limit) {
			if (!GAMES_API_BASE) return Promise.resolve(null);
			var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
			var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, API_TIMEOUT);
			var opts = { method: 'GET' };
			if (ctrl) opts.signal = ctrl.signal;
			return fetch(apiUrl(id, '/scores?limit=' + encodeURIComponent(limit || 10)), opts)
				.then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
				.then(function (data) { clearTimeout(timer); return normalizeEntries(data && data.entries); })
				.catch(function () { clearTimeout(timer); return null; });
		}

		function submit(id, entry) {
			if (!GAMES_API_BASE) return Promise.resolve({ ok: true, mode: 'local' });
			var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
			var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, API_TIMEOUT);
			var opts = {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: sanitizeName(entry.name),
					score: num(entry.score, 0, 100000, 0),
					combo: num(entry.combo, 0, 100000, 0),
					accuracy: num(entry.accuracy, 0, 1, 0),
					duration: num(entry.duration, 0, 600, 0),
					client: 'web98-1'
				})
			};
			if (ctrl) opts.signal = ctrl.signal;
			return fetch(apiUrl(id, '/scores'), opts)
				.then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
				.then(function (data) {
					clearTimeout(timer);
					return {
						ok: !!(data && data.ok),
						rank: (data && data.rank) || null,
						mode: 'remote'
					};
				})
				.catch(function () { clearTimeout(timer); return { ok: false, mode: 'local' }; });
		}

		return {
			sanitizeName: sanitizeName,
			getDisplayName: getDisplayName,
			setDisplayName: setDisplayName,
			needsNamePrompt: needsNamePrompt,
			markPrompted: markPrompted,
			getPersonalBest: getPersonalBest,
			recordPersonalBest: recordPersonalBest,
			getLocalTop: getLocalTop,
			addLocalScore: addLocalScore,
			clearLocal: clearLocal,
			fetchTop: fetchTop,
			submit: submit
		};
	})();

	/* ---------------- registry ---------------- */

	var REGISTRY = {};

	function registerGame(def) { REGISTRY[def.id] = def; return def; }
	function getGame(id) { return REGISTRY[id] || null; }

	function firstGameId() {
		for (var k in REGISTRY) {
			if (Object.prototype.hasOwnProperty.call(REGISTRY, k)) return k;
		}
		return null;
	}

	/* ---------------- tagged-window helpers ---------------- */

	function findTagged(tag) {
		var found = null;
		document.querySelectorAll('.window').forEach(function (w) {
			if (!found && w.dataset.tag === tag && !w.classList.contains('animate__bounceOutRight')) found = w;
		});
		return found;
	}

	function closeTagged(tag) {
		document.querySelectorAll('.window').forEach(function (w) {
			if (w.dataset.tag === tag) removeWindow(w);
		});
	}

	/* ---------------- name dialog ---------------- */

	function openNameDialog(opts, onDone) {
		opts = opts || {};
		var tag = 'name-dialog';
		var existing = findTagged(tag);
		if (existing) { removeWindow(existing); }

		var body = el('div', 'window-body pad');
		if (opts.message) body.appendChild(el('p', 'lede', opts.message));

		var field = el('div', 'name-dialog');
		var input = el('input');
		input.type = 'text';
		input.maxLength = 16;
		input.placeholder = 'Player';
		input.value = opts.initial || '';
		field.appendChild(input);
		body.appendChild(field);

		var row = el('div', 'row-buttons');
		row.style.justifyContent = 'flex-end';
		var skip = el('button', null, 'Skip');
		var save = el('button', null, 'Save Score');
		row.appendChild(skip);
		row.appendChild(save);
		body.appendChild(row);

		var win = createWindow({
			title: opts.title || 'High Score!',
			width: 320,
			height: 170,
			canResize: false,
			body: body
		});
		win.dataset.tag = tag;

		function finish(name) {
			removeWindow(win);
			if (typeof onDone === 'function') onDone(name);
		}
		save.onclick = function () { finish(GamesLB.setDisplayName(input.value)); };
		skip.onclick = function () { finish(null); };
		input.addEventListener('keydown', function (e) {
			if (e.key === 'Enter') { e.preventDefault(); save.click(); }
			else if (e.key === 'Escape') { e.preventDefault(); skip.click(); }
		});

		center(win);            // center() attaches the window (addWindow inside place)
		win.style.zIndex = maxz++;
		setTimeout(function () { input.focus(); }, 80);
		gtrack('game-name-prompt');
	}

	/* ---------------- high scores window ---------------- */

	function highscoresWindow(def) {
		var id = def.id;
		var body = el('div', 'window-body pad scroll');

		body.appendChild(el('p', 'lede', 'Best runs for ' + def.name + ', saved on this machine.'));

		var panel = el('div', 'sunken-panel list');
		var table = el('table', 'filelist');
		var thead = table.appendChild(el('thead'));
		var hr = thead.appendChild(el('tr'));
		['#', 'Name', 'Score', 'Combo'].forEach(function (h) { hr.appendChild(el('th', null, h)); });
		var tbody = table.appendChild(el('tbody'));
		panel.appendChild(table);
		body.appendChild(panel);

		var notice = el('p', 'fine hs-notice');
		body.appendChild(notice);

		var row = el('div', 'row-buttons');
		var clear = el('button', null, 'Clear my local scores');
		row.appendChild(clear);
		body.appendChild(row);

		var win = createWindow({
			title: '🏆 High Scores — ' + def.name,
			width: 420,
			height: 320,
			body: body
		});
		win.dataset.tag = 'highscores:' + id;

		function paint(list, source) {
			tbody.textContent = '';
			if (!list || !list.length) {
				var tr = tbody.appendChild(el('tr'));
				var td = tr.appendChild(el('td'));
				td.colSpan = 4;
				td.className = 'hs-empty';
				td.textContent = 'No scores yet. Play a round.';
			} else {
				list.slice(0, 10).forEach(function (e, i) {
					var tr = tbody.appendChild(el('tr'));
					tr.className = 'prow';
					tr.appendChild(el('td', 'dim nowrap', String(i + 1)));
					tr.appendChild(el('td', null, e.name || 'Player'));
					tr.appendChild(el('td', null, String(e.score)));
					tr.appendChild(el('td', 'dim', '×' + (e.combo || 0)));
				});
			}
			if (source === 'remote') notice.textContent = 'Live scoreboard.';
			else if (source === 'remote-failed') notice.textContent = 'Couldn’t reach the scoreboard — showing local scores.';
			else notice.textContent = 'Local scores only (no scoreboard configured).';
		}

		paint(GamesLB.getLocalTop(id), 'local');

		if (GAMES_API_BASE) {
			GamesLB.fetchTop(id, 10).then(function (remote) {
				if (!win.isConnected) return;
				if (remote) paint(remote, 'remote');
				else paint(GamesLB.getLocalTop(id), 'remote-failed');
			});
		}

		clear.onclick = function () {
			GamesLB.clearLocal(id);
			paint([], 'local');
		};

		gtrack('game-highscores-open', { game: id });
		return win;
	}

	function startHighScores(id) {
		if (!id) id = firstGameId();
		var def = getGame(id);
		if (!def) return;
		setHash('highscores/' + id);
		var existing = findTagged('highscores:' + id);
		if (existing) {
			if (existing.style.display === 'none') minimizeWindow(existing);
			existing.style.zIndex = maxz++;
			return existing;
		}
		var win = highscoresWindow(def);
		center(win, 10, 10);
		return win;
	}

	/* ---------------- shared shell ---------------- */

	var activeSession = null;
	var starting = false;
	var HUD_TOP = 52;

	function gameArea() {
		var tb = document.querySelector('.taskbar');
		var tbH = tb ? tb.offsetHeight : 40;
		return {
			left: 0,
			top: 0,
			right: window.innerWidth,
			bottom: window.innerHeight - tbH
		};
	}

	function buildHud(def) {
		var root = el('div', 'game-hud');
		root.id = 'game-hud';
		root.style.zIndex = HUD_Z;

		var inner = el('div', 'game-hud-inner');
		root.appendChild(inner);

		var score = el('span', 'hud-score', 'SCORE ');
		var scoreVal = el('b', null, '0');
		score.appendChild(scoreVal);

		var combo = el('span', 'hud-combo', 'COMBO ');
		var comboVal = el('b', null, '×1');
		combo.appendChild(comboVal);

		var livesWrap = el('span', 'hud-lives', '');
		var livesVal = el('b', null, '');
		livesWrap.appendChild(livesVal);

		var clock = el('span', 'hud-clock');
		var bar = el('span', 'hud-timebar', '');
		var fill = el('i', 'hud-timefill');
		bar.appendChild(fill);
		var timeVal = el('b', null, '60');
		clock.appendChild(bar);
		clock.appendChild(timeVal);

		var pause = el('button', 'hud-btn', 'Pause');
		var quit = el('button', 'hud-btn', 'Quit');

		inner.appendChild(score);
		inner.appendChild(combo);
		inner.appendChild(livesWrap);
		inner.appendChild(clock);
		inner.appendChild(pause);
		inner.appendChild(quit);

		return { root: root, scoreVal: scoreVal, comboVal: comboVal, livesVal: livesVal,
			fill: fill, timeVal: timeVal, pause: pause, quit: quit };
	}

	function removeHud() {
		var old = document.getElementById('game-hud');
		if (old) old.remove();
	}

	function updateHud(session, force) {
		var h = session.hud;
		if (!h) return;
		var s = session;
		if (force || h._score !== s.score) { h.scoreVal.textContent = String(s.score); h._score = s.score; }
		var mult = multiplier(s.combo);
		if (force || h._combo !== s.combo) { h.comboVal.textContent = '×' + mult + (s.combo ? ' (' + s.combo + ')' : ''); h._combo = s.combo; }
		if (force || h._lives !== s.lives) { h.livesVal.textContent = new Array(Math.max(0, s.lives) + 1).join('♥'); h._lives = s.lives; }
		var remaining = Math.max(0, session.def.duration - s.gameTime);
		h.timeVal.textContent = Math.ceil(remaining) + 's';
		var pct = clamp(remaining / session.def.duration, 0, 1);
		h.fill.style.width = (pct * 100) + '%';
		h.fill.className = 'hud-timefill' + (remaining <= 10 ? ' is-low' : '');
	}

	function multiplier(combo) {
		return 1 + Math.min(4, Math.floor(combo / 5));
	}

	function startSession(def) {
		if (starting) return;
		starting = true;
		try {
			if (activeSession) endSession(activeSession, 'restart');

			var session = {
				def: def,
				running: true,
				paused: false,
				gameTime: 0,
				lastTs: 0,
				raf: 0,
				score: 0,
				combo: 0,
				bestCombo: 0,
				lives: def.lives || 3,
				closed: 0,
				wrong: 0,
				missed: 0,
				lastCorrectAt: 0,
				nextSpawnAt: 1.2,
				entities: [],
				z: BASE_Z
			};

			removeHud();
			var hud = buildHud(def);
			document.body.appendChild(hud.root);
			session.hud = hud;
			hud.pause.onclick = function () { togglePause(session); };
			hud.quit.onclick = function () { confirmQuit(session); };

			activeSession = session;
			document.body.classList.remove('game-paused');

			if (typeof def.init === 'function') def.init(session);
			updateHud(session, true);

			gtrack('game-start', { game: def.id });

			session.lastTs = 0;
			var loop = function (ts) {
				if (!activeSession || activeSession !== session) return;
				tick(session, ts);
			};
			session.raf = requestAnimationFrame(loop);
		} finally {
			starting = false;
		}
	}

	function tick(session, ts) {
		if (!session.running) return;
		if (!session.lastTs) session.lastTs = ts;
		var dt = (ts - session.lastTs) / 1000;
		session.lastTs = ts;
		dt = Math.max(0, Math.min(0.1, dt));

		if (!session.paused && !document.hidden) {
			session.gameTime += dt;
			if (typeof session.def.update === 'function') session.def.update(session, dt);
			if (!session.running) return;   // update may have ended the session
			updateHud(session);
			if (session.gameTime >= session.def.duration) {
				return endSession(session, 'time');
			}
			if (session.lives <= 0) {
				return endSession(session, 'lives');
			}
		}
		if (activeSession === session) session.raf = requestAnimationFrame(tick.bind(null, session));
	}

	function pauseSession(session) {
		if (!session || !session.running || session.paused) return;
		session.paused = true;
		document.body.classList.add('game-paused');
		if (session.hud) session.hud.pause.textContent = 'Resume';
	}
	function resumeSession(session) {
		if (!session || !session.running || !session.paused) return;
		session.paused = false;
		session.lastTs = 0;
		document.body.classList.remove('game-paused');
		if (session.hud) session.hud.pause.textContent = 'Pause';
	}
	function togglePause(session) {
		if (!session) return;
		if (session.paused) resumeSession(session); else pauseSession(session);
	}

	function confirmQuit(session) {
		if (!session || !session.running) return;
		var wasPaused = session.paused;
		pauseSession(session);
		var body = el('div', 'window-body pad');
		body.appendChild(el('p', 'lede', 'Quit this round? The score will not be submitted.'));
		var row = el('div', 'row-buttons');
		row.style.justifyContent = 'flex-end';
		var no = el('button', null, 'Keep Playing');
		var yes = el('button', null, 'Quit');
		row.appendChild(no);
		row.appendChild(yes);
		body.appendChild(row);
		var win = createWindow({ title: 'Quit Game?', width: 300, height: 150, canResize: false, body: body });
		win.dataset.tag = 'game-quit';
		no.onclick = function () { removeWindow(win); if (!wasPaused) resumeSession(session); };
		yes.onclick = function () { removeWindow(win); endSession(session, 'abort'); };
		center(win);            // center() attaches the window
		win.style.zIndex = maxz++;
	}

	function destroyPopup(entity) {
		if (!entity || entity.dead) return;
		entity.dead = true;
		if (entity.el && entity.el.parentNode) entity.el.remove();
	}

	function clearEntities(session) {
		(session.entities || []).forEach(destroyPopup);
		session.entities = [];
	}

	function endSession(session, reason) {
		if (!session || !session.running) return;
		session.running = false;
		if (session.raf) cancelAnimationFrame(session.raf);
		session.raf = 0;

		var summary = (typeof session.def.summary === 'function') ? session.def.summary(session) : null;
		clearEntities(session);
		removeHud();
		document.body.classList.remove('game-paused');
		if (typeof session.def.teardown === 'function') session.def.teardown(session);
		closeTagged('game-quit');
		if (activeSession === session) activeSession = null;

		if (reason === 'restart') return;

		gtrack('game-end', {
			game: session.def.id,
			score: summary ? summary.score : 0,
			combo: summary ? summary.combo : 0,
			accuracy: summary ? summary.accuracy : 0,
			duration: summary ? summary.duration : 0,
			reason: reason
		});

		if (summary && (reason === 'lives' || reason === 'time')) {
			showResults(session.def, summary, reason);
		}
	}

	function showResults(def, res, reason) {
		closeTagged('game-results:' + def.id);

		var body = el('div', 'window-body pad scroll');

		var head = el('div', 'game-over');
		head.appendChild(el('h1', null, String(res.score)));
		head.appendChild(el('p', 'fine', reason === 'time' ? 'Time up' : 'Out of lives'));
		body.appendChild(head);

		var stats = el('div', 'game-stats');
		function stat(label, value) {
			stats.appendChild(el('span', 'gs-label', label));
			stats.appendChild(el('span', 'gs-value', value));
		}
		stat('Best combo', '×' + res.combo);
		stat('Accuracy', Math.round(res.accuracy * 100) + '%');
		stat('Closed', String(res.closed));
		stat('Wrong', String(res.wrong));
		stat('Missed', String(res.missed));
		var pb = GamesLB.getPersonalBest(def.id);
		stat('Personal best', pb ? String(pb.score) : '—');
		body.appendChild(stats);

		var status = el('p', 'fine hs-notice', '');
		body.appendChild(status);

		var row = el('div', 'row-buttons');
		var again = el('button', null, 'Play Again');
		var hs = el('button', null, 'High Scores');
		var close = el('button', null, 'Close');
		row.appendChild(again);
		row.appendChild(hs);
		row.appendChild(close);
		body.appendChild(row);

		var win = createWindow({ title: '🎮 ' + def.name + ' — Results', width: 380, height: 360, body: body });
		win.dataset.tag = 'game-results:' + def.id;
		again.onclick = function () { removeWindow(win); startSession(def); };
		hs.onclick = function () { startHighScores(def.id); };
		close.onclick = function () { removeWindow(win); };
		center(win);            // center() attaches the window
		win.style.zIndex = maxz++;

		// submission flow
		var entry = {
			name: GamesLB.getDisplayName() || 'Player',
			score: res.score,
			combo: res.combo,
			accuracy: res.accuracy,
			duration: res.duration,
			at: Date.now()
		};
		GamesLB.recordPersonalBest(def.id, entry);

		if (!res.score) {
			status.textContent = 'Nothing to submit — try again.';
			return;
		}

		if (GamesLB.needsNamePrompt()) {
			openNameDialog({
				title: 'High Score!',
				message: 'You scored ' + res.score + '. What name should go on the board?'
			}, function (name) {
				if (name) {
					entry.name = name;
					submitScore(def.id, entry, status);
				} else {
					GamesLB.markPrompted();
					GamesLB.addLocalScore(def.id, entry);
					if (status.isConnected) status.textContent = 'Score saved locally.';
				}
			});
		} else {
			submitScore(def.id, entry, status);
		}
	}

	function submitScore(gameId, entry, statusEl) {
		GamesLB.addLocalScore(gameId, entry);
		if (statusEl && statusEl.isConnected) {
			statusEl.textContent = GAMES_API_BASE ? 'Submitting…' : 'Saved locally.';
		}
		GamesLB.submit(gameId, entry).then(function (r) {
			if (!statusEl || !statusEl.isConnected) return;
			if (r && r.ok && r.mode === 'remote') {
				statusEl.textContent = 'Submitted' + (r.rank ? ' — rank #' + r.rank : '') + '.';
				gtrack('game-score-submit', { game: gameId, mode: 'remote' });
			} else if (r && r.mode === 'remote') {
				statusEl.textContent = 'Couldn’t reach the scoreboard — saved locally.';
				gtrack('game-score-submit', { game: gameId, mode: 'local' });
			} else {
				statusEl.textContent = 'Saved locally.';
				gtrack('game-score-submit', { game: gameId, mode: 'local' });
			}
		});
	}

	/* ---------------- pop-up construction ---------------- */

	function buildGamePopup(spec) {
		var win = el('div', 'window game-popup game-popup--' + spec.kind + ' norem');
		win.style.position = 'absolute';
		win.style.margin = '0';
		win.style.width = spec.width + 'px';

		var tb = win.appendChild(el('div', 'title-bar'));
		tb.appendChild(el('div', 'title-bar-text', spec.title));

		var body = win.appendChild(el('div', 'window-body'));
		var content = body.appendChild(el('div', 'game-popup-content'));
		var icon = el('img');
		icon.src = 'img/icon/' + spec.icon;
		icon.alt = '';
		icon.draggable = false;
		content.appendChild(icon);
		content.appendChild(el('p', null, spec.text));

		// one clear action button instead of the tiny title-bar X
		var action = body.appendChild(el('button', 'game-popup-action', spec.actionLabel));
		action.onclick = function (e) {
			e.stopPropagation();
			if (spec.onClose) spec.onClose();
		};

		return win;
	}

	function spawnPopup(session, spec) {
		var area = gameArea();
		var w = spec.width || 190;
		var h = spec.height || 104;   // includes the action-button row
		var maxX = Math.max(6, area.right - w - 10);
		var minY = HUD_TOP + 6;
		var maxY = Math.max(minY, area.bottom - h - 10);

		var x = rnd(8, maxX);
		var y = rnd(minY, maxY);

		// avoid stacking directly on another live pop-up
		var tries = 0;
		while (tries < 8 && session.entities.some(function (e) {
			return !e.dead && Math.abs(e.x - x) < w * 0.7 && Math.abs(e.y - y) < h * 1.6;
		})) {
			x = rnd(8, maxX);
			y = rnd(minY, maxY);
			tries++;
		}

		var entity = {
			kind: spec.kind,
			hostile: !!spec.hostile,
			x: x, y: y, w: w, h: h,
			dead: false
		};

		entity.el = buildGamePopup({
			kind: spec.kind,
			title: spec.title,
			text: spec.text,
			icon: spec.icon,
			actionLabel: spec.actionLabel,
			width: w,
			onClose: function () {
				if (entity.dead) return;
				var s = activeSession;
				if (s && typeof s.def.onPopupClosed === 'function') s.def.onPopupClosed(s, entity);
			}
		});

		// deterministic lifetime in game time
		entity.expiresAt = session.gameTime + spec.life;

		entity.el.style.left = x + 'px';
		entity.el.style.top = y + 'px';
		entity.el.style.zIndex = BASE_Z + (session.z++ % 500);

		document.body.appendChild(entity.el);

		// measured height may differ; keep it on screen
		var realH = entity.el.offsetHeight || h;
		if (y + realH > area.bottom - 6) {
			y = Math.max(minY, area.bottom - realH - 6);
			entity.y = y;
			entity.el.style.top = y + 'px';
		}

		session.entities.push(entity);
		return entity;
	}

	/* ---------------- Pop-Up Blitz ---------------- */

	var ERROR_POOL = [
		{ title: 'Error', text: 'An unknown error has occurred.' },
		{ title: 'Explorer', text: 'This program has performed an illegal operation.' },
		{ title: 'System', text: 'A required file is missing or corrupt.' },
		{ title: 'Kernel32', text: '0x0000008E — general protection fault.' },
		{ title: 'Dial-up', text: 'The remote server is not responding.' },
		{ title: 'Bad Command', text: 'Bad command or file name.' }
	];
	var WARNING_POOL = [
		{ title: 'Warning', text: 'Changes may not be saved.' },
		{ title: 'Warning', text: 'Your session is about to expire.' },
		{ title: 'Caution', text: 'The disk may be write-protected.' },
		{ title: 'Notice', text: 'Low system resources.' }
	];
	var DOC_POOL = [
		{ title: 'Readme.txt', text: 'Welcome to Windows 98.' },
		{ title: 'Memo', text: 'Meeting notes — please keep.' },
		{ title: 'Untitled', text: 'A document you should not close.' },
		{ title: 'index.html', text: 'source for this desktop' }
	];

	function spawnInterval(t) { return Math.max(0.38, 1.10 - 0.012 * t) * rnd(0.85, 1.15); }
	function baseLife(t) { return Math.max(0.90, 2.40 - 0.025 * t); }
	function maxConcurrent(t) { return Math.min(7, 2 + Math.floor(t / 12)); }

	var PopupBlitz = registerGame({
		id: 'popup-blitz',
		name: 'Pop-Up Blitz',
		icon: 'joystick-0.png',
		tagline: 'Close the errors. Leave the documents alone.',
		skills: 'Reaction · discrimination · precision',
		duration: 60,
		lives: 3,

		init: function (session) {
			session.nextSpawnAt = 1.2;
		},

		update: function (session, dt) {
			var t = session.gameTime;

			// expire / externally-removed entities
			var live = 0;
			var externallyGone = 0;
			var before = session.entities.length;
			for (var i = session.entities.length - 1; i >= 0; i--) {
				var e = session.entities[i];
				if (e.dead) { session.entities.splice(i, 1); continue; }
				var gone = !e.el.isConnected || e.el.classList.contains('animate__bounceOutRight');
				if (gone) {
					e.dead = true;
					session.entities.splice(i, 1);
					externallyGone++;
					continue;
				}
				if (t >= e.expiresAt) {
					session.entities.splice(i, 1);
					session.def.onPopupExpired(session, e);
					continue;
				}
				live++;
			}
			if (before >= 2 && live === 0 && externallyGone >= 2) {
				return endSession(session, 'desktop-reset');
			}

			// combo decay
			if (session.combo > 0 && t - session.lastCorrectAt > 4) {
				session.combo = 0;
			}

			// spawn scheduler
			if (t >= session.nextSpawnAt) {
				if (live < maxConcurrent(t)) {
					this.spawn(session, t);
					session.nextSpawnAt = t + spawnInterval(t);
				} else {
					session.nextSpawnAt = t + 0.2;
				}
			}
		},

		spawn: function (session, t) {
			var kind, hostile, life, width;
			var r = Math.random();
			if (t < 6) {
				kind = r < 0.72 ? 'error' : 'warning';
			} else if (r < 0.55) kind = 'error';
			else if (r < 0.75) kind = 'warning';
			else kind = 'document';

			var spec;
			if (kind === 'error') {
				var e = pick(ERROR_POOL);
				spec = { kind: 'error', hostile: true, icon: 'msg_error-1.png', title: e.title + '!', text: e.text, actionLabel: 'Resolve', width: 196 };
				life = baseLife(t);
			} else if (kind === 'warning') {
				var w = pick(WARNING_POOL);
				spec = { kind: 'warning', hostile: true, icon: 'msg_warning-1.png', title: w.title + '!', text: w.text, actionLabel: 'Resolve', width: 200 };
				life = baseLife(t) * 0.9;
			} else {
				var d = pick(DOC_POOL);
				spec = { kind: 'document', hostile: false, icon: 'notepad_file-0.png', title: d.title, text: d.text, actionLabel: 'Delete', width: 184 };
				life = Math.min(3.5, baseLife(t) * 1.5);
			}
			spec.life = life;
			spawnPopup(session, spec);
		},

		onPopupClosed: function (session, entity) {
			if (entity.dead) return;
			entity.dead = true;
			entity.el.classList.add('is-closing');
			setTimeout(function () { if (entity.el && entity.el.parentNode) entity.el.remove(); }, 120);
			var idx = session.entities.indexOf(entity);
			if (idx >= 0) session.entities.splice(idx, 1);

			if (entity.hostile) {
				session.combo++;
				session.bestCombo = Math.max(session.bestCombo, session.combo);
				session.closed++;
				var base = entity.kind === 'warning' ? 150 : 100;
				session.score += base * multiplier(session.combo);
				session.score = Math.max(0, session.score);
				session.lastCorrectAt = session.gameTime;
			} else {
				session.wrong++;
				session.combo = 0;
				session.score = Math.max(0, session.score - 100);
			}
		},

		onPopupExpired: function (session, entity) {
			entity.dead = true;
			if (entity.el.parentNode) entity.el.remove();
			if (entity.hostile) {
				session.missed++;
				session.lives--;
				session.combo = 0;
			}
		},

		summary: function (session) {
			var denom = session.closed + session.wrong + session.missed;
			return {
				score: session.score,
				combo: session.bestCombo,
				accuracy: denom ? session.closed / denom : 0,
				duration: Math.round(session.gameTime),
				closed: session.closed,
				wrong: session.wrong,
				missed: session.missed,
				livesLeft: Math.max(0, session.lives)
			};
		},

		teardown: function (session) { }
	});

	/* ---------------- launcher ---------------- */

	function gamesWindow() {
		var body = el('div', 'window-body pad');
		body.appendChild(el('p', 'lede', 'Small arcade toys built from the desktop itself. Every pop-up is a real window.'));

		Object.keys(REGISTRY).forEach(function (id) {
			var def = REGISTRY[id];
			var pb = GamesLB.getPersonalBest(id);

			var card = el('div', 'game-card');
			var icon = el('img', 'game-card-icon');
			icon.src = 'img/icon/' + def.icon;
			icon.alt = '';
			icon.draggable = false;
			card.appendChild(icon);

			var info = el('div', 'game-card-info');
			info.appendChild(el('h2', null, def.name));
			info.appendChild(el('p', null, def.tagline));
			info.appendChild(el('p', 'fine', def.skills + (pb ? ' · best ' + pb.score : '')));
			card.appendChild(info);

			var actions = el('div', 'game-card-actions');
			var play = el('button', null, 'Play');
			var hs = el('button', null, 'Scores');
			play.onclick = function () { removeWindow(win); startSession(def); };
			hs.onclick = function () { startHighScores(def.id); };
			actions.appendChild(play);
			actions.appendChild(hs);
			card.appendChild(actions);

			body.appendChild(card);
		});

		var win = createWindow({ title: '🎮 Games', width: 520, height: 340, body: body });
		win.dataset.tag = 'games';
		gtrack('game-open', { game: 'launcher' });
		return win;
	}

	function startGames() {
		setHash('games');
		var existing = findTagged('games');
		if (existing) {
			if (existing.style.display === 'none') minimizeWindow(existing);
			existing.style.zIndex = maxz++;
			gtrack('window-focus', { window: 'games' });
			return existing;
		}
		var win = gamesWindow();
		center(win, 20, 10);
		return win;
	}

	function openGame(id) {
		var def = getGame(id);
		if (!def) return false;
		setHash('game/' + id);
		var win = startGames();
		// highlight the card is optional; the launcher already lists it
		return true;
	}

	/* ---------------- games icon ---------------- */

	function createGameIcon() {
		var icon = el('div', 'icon');
		var img = el('img', 'iconimg');
		img.src = 'img/icon/joystick-0.png';
		img.draggable = false;
		var label = el('p', null, 'Games');
		icon.appendChild(img);
		icon.appendChild(label);
		icon.style.margin = '16px';
		icon.addEventListener('dblclick', function () {
			icon.style.outline = '2px dotted rgba(0,0,0,0.3)';
			gtrack('Games');
			setTimeout(function () {
				startGames();
				icon.style.outline = null;
			}, 80);
		});
		if (typeof handleDragging === 'function') handleDragging(icon);
		return icon;
	}

	/* ---------------- routes ---------------- */

	function openGameRoute(route) {
		if (route === 'games') { startGames(); return true; }
		if (route.indexOf('game/') === 0) {
			var id = route.slice('game/'.length);
			return openGame(id);
		}
		if (route.indexOf('highscores') === 0) {
			var hid = route.indexOf('highscores/') === 0 ? route.slice('highscores/'.length) : firstGameId();
			if (getGame(hid)) { startHighScores(hid); return true; }
		}
		return false;
	}

	/* ---------------- exports ---------------- */

	window.startGames = startGames;
	window.startHighScores = startHighScores;
	window.GAMES = {
		registry: REGISTRY,
		route: openGameRoute,
		launch: openGame,
		startSession: startSession,
		endSession: endSession,
		lb: GamesLB
	};

	/* icon on load (deferred so the desktop grid is laid out) */
	function installIcon() {
		var icon = createGameIcon();
		addIcon(icon);
	}
	if (document.readyState === 'complete' || document.readyState === 'interactive') {
		setTimeout(installIcon, 0);
	} else {
		window.addEventListener('load', function () { setTimeout(installIcon, 0); });
	}

	/* visibility: auto-pause, never auto-resume */
	document.addEventListener('visibilitychange', function () {
		if (document.hidden && activeSession && !activeSession.paused) pauseSession(activeSession);
	});

	/* escape toggles pause */
	document.addEventListener('keydown', function (e) {
		if (!activeSession || !activeSession.running) return;
		if (e.key === 'Escape') {
			var t = e.target;
			if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
			e.preventDefault();
			togglePause(activeSession);
		}
	});
})();
