/* =========================================================
   Peter Saburov — portfolio content for web98
   All windows are built with the existing createWindow /
   addWindow / addIcon engine in script.js.
   ========================================================= */

const GH = 'https://github.com/zigzag1001';
const LI = 'https://linkedin.com/in/petersab';
const SITE = 'https://z.001201.xyz';

/* analytics: every event carries enough context to be useful in the dashboard */
function track(event, data) {
	try {
		if (window.umami && typeof window.umami.track === 'function') {
			window.umami.track(event, data || {});
		}
	} catch (e) { /* analytics must never break the desktop */ }
}

/* ---------------- content ---------------- */

const PROJECTS = [
	{
		key: 'llm',
		emoji: '🎙',
		name: 'LLM-to-TTS',
		icon: 'media_player_stream_sun4.png',
		tagline: 'Local voice-to-voice conversation with an LLM.',
		stack: ['Python', 'llama.cpp', 'Whisper', 'Coqui TTS', 'CUDA'],
		year: '2024–2025',
		image: 'img/projects/llm.jpg',
		caption: 'Model load times and a live Discord voice session',
		blurb: 'Speak into a Discord voice channel, Whisper transcribes, llama.cpp generates, Coqui speaks. Zero cloud or api keys, all local to the machine.',
		hard: 'Latency was a big issue. Doing the most basic naive solution gave about nine seconds of silence. Splitting capture, transcription, generation and TTS into separate async stages, playback streaming on the first generated words got it under two.',
		source: 'https://github.com/zigzag1001/LLM-to-TTS',
		live: null,
		w: 600,
		h: 614
	},
	{
		key: 'poggers',
		emoji: '🎵',
		name: 'PoggersBotV2',
		icon: 'cd_audio_cd-0.png',
		tagline: 'A Discord music bot with a WebUI.',
		stack: ['Flask', 'SQLite', 'Discord.py', 'yt-dlp', 'Docker'],
		year: '2020–2025',
		image: 'img/projects/poggers.jpg',
		caption: 'The WebUI: drag to sort, skip, shuffle, loop',
		blurb: 'Search YouTube, queue playlists and urls from different services, control playback from a browser. Multi-server, multi-user, self-hosted on my own hardware and running for four years.',
		hard: 'Started as a simple script for a joke and grew a Flask API, SQLite, an async audio pipeline, a web control interface and a Docker Compose deployment. Custom caching cut perceived load times by like 70%.',
		source: 'https://github.com/zigzag1001/poggersbotv2',
		live: null,
		w: 600,
		h: 562
	},
	{
		key: 'pixelsort',
		emoji: '🖼',
		name: 'pixel-sort-rs',
		icon: 'defragment-0.png',
		tagline: 'Pixel sorting in Rust, available via WebAssembly.',
		stack: ['Rust', 'wasm-pack', 'JavaScript'],
		year: '2025',
		image: 'img/projects/pixel-sort.jpg',
		caption: 'Threshold histogram, 0–360 angle dial, fully client-side',
		blurb: 'A fun image processor that runs in the browser. Any sorting angle from 0 to 360 degrees, a live histogram, multiple sorting parameters, and images that never leave your pc.',
		hard: 'The WASM-JS boundary: moving pixel buffers across, understanding function calls, handling files fully on frontend.',
		source: 'https://github.com/zigzag1001/pixel-sort-rs',
		live: 'https://zigzag1001.github.io/pixel-sort-rs/',
		w: 600,
		h: 558
	},
	{
		key: 'web98',
		emoji: '🖥',
		name: 'web98',
		icon: 'windows-0.png',
		tagline: 'A Windows 98 desktop as a website.',
		stack: ['JavaScript', 'CSS', '98.css'],
		year: '2024–',
		image: 'img/projects/web98.jpg',
		caption: 'Window manager, taskbar, draggable windows',
		blurb: 'A desktop environment made in the browser: window manager, taskbar, drag and focus, resizable windows, and small apps running client-side. You are on it right now :).',
		hard: 'Purely a HTML/JS/CSS challenge that started with finding this css library and playing with window generation. It grew into something much more interesting and interactive.',
		source: 'https://github.com/zigzag1001/web98',
		live: 'https://zigzag1001.github.io/',
		w: 600,
		h: 557
	},
	{
		key: 'pixelwind',
		emoji: '🎞',
		name: 'pixelWind',
		icon: 'camera_vid-0.png',
		tagline: 'A slightly different pixel-sort effect, and written in C.',
		stack: ['C', 'WebAssembly'],
		year: '2023',
		image: 'img/projects/pixelwind.webp',
		blurb: 'A tool for applying pixel-sorting-style effects to images. This one can also animate the effect. Kinda looks like wind blowing across the pixels.',
		hard: 'C memory management, memory leaks, understanding how to compile C to WebAssembly and call it from JS, and then getting the image data back out of WASM.',
		source: 'https://github.com/zigzag1001/pixelWind/tree/wasm',
		live: 'https://zigzag1001.github.io/pixelWind/',
		w: 520,
		h: 480
	},
	{
		key: 'vps',
		emoji: '🗄',
		name: 'Self-hosted server',
		icon: 'computer_explorer_cool-0.png',
		tagline: 'RHEL on arm64, running real services since 2022.',
		stack: ['RHEL', 'Docker', 'Nginx', 'Fail2Ban', 'systemd'],
		year: '2022–',
		image: 'img/projects/nokia-racks.jpg',
		caption: 'This is gear at Nokia, but illustrates this topic well',
		blurb: 'A hardened VPS hosting the music bot, many personal services, a Pi-hole and storage. Always updated, key-only SSH, Fail2Ban, Nginx reverse proxy, TLS, and Docker services.',
		hard: 'Oracle linux (kinda RHEL) on arm64 means many tutorials do not apply and lots of prebuilt binaries do not exist. Many services were built from source or rebuilt for the architecture. It has been broken and rebuilt more than once, for fun (and i guess learning).',
		source: null,
		live: null,
		w: 560,
		h: 571
	},
	{
		key: 'benchbolt',
		emoji: '🔧',
		name: 'Bench & Bolt',
		icon: 'notepad_file_gear-0.png',
		tagline: 'Repair-shop intake and handoff, running on Flask and SQLite.',
		stack: ['Flask', 'SQLite', 'Jinja', 'CSS'],
		year: '2026',
		image: 'img/projects/bench-and-bolt.jpg',
		caption: 'Staff intake form and the repair queue',
		blurb: 'Staff log a repair inquiry, get an ID, and move it through Pending review, Accepted and Completed, or decline it. Every decision carries the next step for the handoff, and the queue, detail view and progress track all read the same stored record.',
		hard: 'Keeping the status machine honest: one conditional UPDATE so a form left open in another tab cannot overwrite a decision, a pending inquiry rejected if someone tries to complete it before accepting it, and a design pass that ports the workshop styling onto the server-rendered pages without losing the focus states or the form tokens.',
		source: null,
		live: 'https://bench-and-bolt.001201.xyz/',
		w: 600,
		h: 700
	}
];

const OPEN_SOURCE = [
	{
		name: 'spotDL',
		what: 'Proxy handling, local-file caching before hitting the API, and rate-limit fixes.'
	},
	{
		name: 'discord.py',
		what: 'Bug reports with reproduction steps, including defects that could take a service down.'
	}
];

/* ---------------- small helpers ---------------- */

function wbody(html, cls) {
	var d = document.createElement('div');
	d.className = 'window-body ' + (cls || '');
	d.innerHTML = html;
	return d;
}

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

// place a window at an explicit position, clamped to the desktop
function place(win, x, y) {
	var w = win.offsetWidth || parseInt(win.style.width) || 500;
	var h = win.offsetHeight || 500;
	x = clamp(x, 8, Math.max(8, window.innerWidth - w - 40));
	y = clamp(y, 8, Math.max(8, window.innerHeight - h - 70));
	addWindow(win, x, y, 0, 0, false, false);
}

// keep windows usable on small screens
function fitToScreen(win) {
	var w = parseInt(win.style.width) || 500;
	var h = parseInt(win.style.height) || 480;
	var maxW = window.innerWidth - (window.innerWidth < 620 ? 32 : 56);
	var maxH = window.innerHeight - 96;
	if (w > maxW) win.style.width = maxW + 'px';
	if (h > maxH) win.style.height = maxH + 'px';
}

// centre a window, optionally offset from dead centre
function center(win, dx, dy) {
	fitToScreen(win);
	var w = parseInt(win.style.width) || 560;
	var h = parseInt(win.style.height) || 520;
	place(win, (window.innerWidth - w) / 2 - 32 + (dx || 0), (window.innerHeight - h) / 2 - 90 + (dy || 0));
}

// one window per tag: focus it if already open
function openTagged(tag, build, dx, dy) {
	var existing = null;
	document.querySelectorAll('.window').forEach(function (w) {
		// ignore windows that are animating out (closeAll leaves them in the DOM for a moment)
		if (w.dataset.tag === tag && !w.classList.contains('animate__bounceOutRight')) existing = w;
	});
	if (existing) {
		if (existing.style.display === 'none') {
			minimizeWindow(existing);
		} else {
			sfx('open');
		}
		existing.style.zIndex = maxz++;
		return existing;
	}
	var win = build();
	win.dataset.tag = tag;
	center(win, dx, dy);
	return win;
}

function linkRow(links) {
	return '<div class="pf-actions">' + links.map(function (l) {
		return '<a href="' + l.url + '" target="_blank" rel="noopener"' +
			' data-outbound="' + l.url + '" data-from="' + (l.from || 'window') + '">' +
			'<button>' + l.label + '</button></a>';
	}).join('') + '</div>';
}

/* ---------------- about ---------------- */

function aboutWindow() {
	var html = '' +
		'<div class="pf">' +
		'  <img class="pf-photo" src="img/pfp.gif" alt="Peter Saburov">' +
		'  <div class="pf-id">' +
		'    <h1>Peter Saburov</h1>' +
		'    <p class="pf-role">Computer Science · NJIT · May 2027</p>' +
		'    <p class="pf-role">Newark, New Jersey</p>' +
		'  </div>' +
		'</div>' +
		'<fieldset><legend>What I do be doin</legend>' +
		'  <p class="lede">I build tools that make messy systems better to use, so like log parsers, Linux infrastructure, and local AI pipelines that have to run on real hardware.</p>' +
		'  <p>Nine months at Nokia turning optical parsing logs into readable records, which cut a root-cause workflow by around 60%. Four years running an exposed public hardened arm64 server. A voice-to-voice LLM pipeline with about two seconds of latency. And many more...</p>' +
		'</fieldset>' +
		'<fieldset><legend>What I&rsquo;m perhaps good at</legend>' +
		'  <ul class="tight">' +
		'    <li><b>Making machine output legible</b> - regex extractors, custom tooling, fixing the malformed cases nobody documents</li>' +
		'    <li><b>Keeping Linux running</b> - hardening, deploys, and debugging at 2am</li>' +
		'    <li><b>Making local models usable</b> - latency, async plumbing, hardware limits</li>' +
		'  </ul>' +
		'</fieldset>' +
		linkRow([{ label: 'GitHub', url: GH, from: 'about' }, { label: 'LinkedIn', url: LI, from: 'about' }, { label: 'Website', url: SITE, from: 'about' }]);

	return createWindow({ title: '👤 About Me', width: 560, height: 445, body: wbody(html, 'pad') });
}

/* ---------------- projects ---------------- */

function projectsWindow() {
	var rows = PROJECTS.map(function (p, i) {
		return '' +
			'<tr data-key="' + p.key + '" class="prow">' +
			'  <td><img class="rowicon" src="img/icon/' + p.icon + '" alt="">' + p.name + '</td>' +
			'  <td class="dim">' + p.stack.slice(0, 3).join(', ') + '</td>' +
			'  <td class="dim nowrap">' + p.year + '</td>' +
			'</tr>';
	}).join('');

	var html = '' +
		'<p class="lede">Seven interesting projects ive built.</p>' +
		'<div class="sunken-panel list"><table class="filelist">' +
		'  <thead><tr><th>Name</th><th>Tech</th><th>Year</th></tr></thead>' +
		'  <tbody>' + rows + '</tbody>' +
		'</table></div>' +
		'<div class="row-buttons">' +
		'  <button id="pf-open">Open</button>' +
		'  <span class="fine">.. double-click a row</span>' +
		'</div>';

	var win = createWindow({ title: '📁 Projects', width: 620, height: 300, body: wbody(html, 'pad') });

	var selected = PROJECTS[0].key;
	function selectRow(key) {
		selected = key;
		win.querySelectorAll('.prow').forEach(function (tr) {
			tr.classList.toggle('sel', tr.dataset.key === key);
		});
	}

	win.querySelectorAll('.prow').forEach(function (tr) {
		tr.addEventListener('click', function () { selectRow(tr.dataset.key); });
		tr.addEventListener('dblclick', function () { openProject(tr.dataset.key); });
	});
	win.querySelector('#pf-open').onclick = function () { openProject(selected); };
	selectRow(selected);
	return win;
}

function projectWindow(p) {
	var html = '' +
		(p.image ? '<div class="shot"><img src="' + p.image + '" alt="' + p.caption + '">' +
			(p.caption ? '<span class="shot-cap">' + p.caption + '</span>' : '') + '</div>' : '') +
		'<p class="lede">' + p.blurb + '</p>' +
		'<fieldset><legend>Detailss</legend><p>' + p.hard + '</p></fieldset>' +
		'<p class="stack">' + p.stack.map(function (s) {
			return '<span class="chip">' + s + '</span>';
		}).join('') + '</p>' +
		'<div class="pf-actions">' +
		(p.source ? '<a href="' + p.source + '" target="_blank" rel="noopener" data-outbound="' + p.source + '" data-from="project:' + p.key + '"><button>Source</button></a>' : '') +
		(p.live ? '<button class="live-btn">Live demo</button>' : '') +
		'</div>' +
		'<p class="fine">' + p.tagline + '</p>';

	var h = p.image ? p.h : 250;
	var win = createWindow({ title: p.emoji + ' ' + p.name, width: p.w, height: h, body: wbody(html, 'pad') });

	// live demos open in their own window, the way the original profile rows did
	var liveBtn = win.querySelector('.live-btn');
	if (liveBtn) {
		liveBtn.onclick = function () { openLiveDemo(p.live, p.name); };
	}
	return win;
}

function openLiveDemo(url, name) {
	track('live-demo', { url: url, project: name });
	openTagged('iframe:' + url, function () {
		var w = Math.min(window.innerWidth - 80, 1044);
		var h = Math.min(window.innerHeight - 140, 612);
		return simpleIframe(url, { title: '🌐 ' + name + ' - live', width: w, height: h, max: false, canResize: true });
	}, 30, 10);
}

function openProject(key) {
	var p = PROJECTS.filter(function (x) { return x.key === key; })[0];
	if (!p) return;
	setHash('project/' + p.key);
	track('project-open', { project: p.key, name: p.name });
	openTagged('project:' + p.key, function () { return projectWindow(p); }, 30, 20);
}

/* ---------------- experience ---------------- */

function experienceWindow() {
	var html = '' +
		'<div class="xp">' +
		'  <div class="xp-when">Sep 2024 – May 2025</div>' +
		'  <div class="xp-what">' +
		'    <h2>Software Developer Co-op · Nokia</h2>' +
		'    <p class="pf-role">Murray Hill, NJ · optical networking</p>' +
		'    <img class="xp-photo" src="img/projects/nokia-me.jpg" alt="outside Nokia Bell Labs">' +
		'    <p>Optical transport gear outputs huge, inconsistently formatted log dumps. To diagnose issues engineers were reading them by hand or using clunky scripts.</p>' +
		'    <ul class="tight">' +
		'      <li>Designed Python and regex parsers that extract telemetry from complex vendor log files.</li>' +
		'      <li>Automated the repetitive extraction work, a <b>60% increase in workflow efficiency</b> for the team.</li>' +
		'      <li>Built analysis tooling in Pandas and SQL over the extracted records.</li>' +
		'    </ul>' +
		'    <p class="fine">I love working with stuff involving hardware</p>' +
		'  </div>' +
		'</div>' +
		'<div class="xp">' +
		'  <div class="xp-when">Jan 2022 – present</div>' +
		'  <div class="xp-what">' +
		'    <h2>Self-hosted infrastructure</h2>' +
		'    <p class="pf-role">Oracle Cloud · RHEL · arm64</p>' +
		'    <p>A hardened VPS running real services: Fail2Ban, key-only SSH, an Nginx reverse proxy, TLS, and Docker deployments. I do also have infrastructure at home: Proxmox, NAS, HomeAssistant, media services.</p>' +
		'  </div>' +
		'</div>' +
		'<div class="xp">' +
		'  <div class="xp-when">2022 – present</div>' +
		'  <div class="xp-what">' +
		'    <h2>Open source</h2>' +
		'    <p class="pf-role">spotDL · discord.py</p>' +
		OPEN_SOURCE.map(function (o) {
			return '<p><b>' + o.name + '</b> — ' + o.what + '</p>';
		}).join('') +
		'  </div>' +
		'</div>' +
		'<div class="xp">' +
		'  <div class="xp-when">2022 – 2027</div>' +
		'  <div class="xp-what">' +
		'    <h2>B.S. Computer Science · NJIT</h2>' +
		'    <p class="pf-role">Newark, NJ</p>' +
		'    <p>Adv Data Structures &amp; Algorithms, Database Design, Principles of Operating Systems, Programming Language Concepts, Internet Applications. ACM member.</p>' +
		'  </div>' +
		'</div>';

	return createWindow({ title: '💼 Experience', width: 620, height: 600, body: wbody(html, 'pad') });
}

/* ---------------- resume ---------------- */

function resumeWindow() {
	var html = '' +
		'<div class="paper">' +
		'  <h1>Peter Saburov</h1>' +
		'  <p class="paper-sub">Computer Science, B.S. · NJIT · est. May 2027 · Newark, NJ</p>' +
		'  <p class="paper-sub">github.com/zigzag1001 · linkedin.com/in/petersab · z.001201.xyz</p>' +
		'  <h3>Summary</h3>' +
		'  <p>Computer science student and open-source contributor working in Python, Linux, C, Rust and full-stack web. Experience in Docker, remote server administration and data tooling, with a focus on backend, tool development and infrastructure.</p>' +
		'  <h3>Experience</h3>' +
		'  <div class="job"><span class="job-when">Sep 2024 – May 2025</span><span class="job-where">Nokia · Murray Hill, NJ</span></div>' +
		'  <p class="job-title">Software Developer Co-op</p>' +
		'  <ul>' +
		'    <li>Designed analytical tools that accelerate root-cause analysis for optical networking teams.</li>' +
		'    <li>Engineered performant Python and regex parsers to extract telemetry from complex log files.</li>' +
		'    <li>Automated repetitive data extraction, a 60% increase in workflow efficiency.</li>' +
		'  </ul>' +
		'  <h3>Projects</h3>' +
		'  <ul>' +
		'    <li><b>LLM-to-TTS</b> — local voice-to-voice pipeline (llama.cpp, Whisper, Coqui) at about 2s latency through async stages.</li>' +
		'    <li><b>PoggersBotV2</b> — full-stack Discord music service: Flask API, SQLite, web queue, Docker; ~70% faster perceived loads.</li>' +
		'    <li><b>pixel-sort-rs</b> — Rust compiled to WebAssembly; 0–360° sorting and a live luminance histogram, entirely client-side.</li>' +
		'    <li><b>Self-hosted server</b> — hardened RHEL / arm64: Fail2Ban, Nginx, key-only auth, Docker services, TLS.</li>' +
		'  </ul>' +
		'  <h3>Skills</h3>' +
		'  <p><b>Languages</b> Python, Rust, C, JavaScript, Java, SQL, Bash, PHP, x86-64 assembly</p>' +
		'  <p><b>Systems</b> Linux/RHEL, Docker, Nginx, systemd, WebAssembly, GitHub Actions, CI/CD</p>' +
		'  <p><b>Applied</b> Pandas, regex, Flask, llama.cpp, Whisper, async I/O, REST APIs</p>' +
		'  <h3>Education</h3>' +
		'  <p><b>New Jersey Institute of Technology</b> — B.S. Computer Science, Dec 2022 – May 2027</p>' +
		'</div>';

	var win = createWindow({ title: '📄 Résumé', width: 620, height: 620, body: wbody(html, 'pad scroll') });
	return win;
}

/* ---------------- skills.txt ---------------- */

function skillsWindow() {
	var html = '' +
		'<div class="notepad">' +
		'<pre>' +
		'peter@saburov:~$ cat skills.txt\n\n' +
		'[languages]   python  rust  c  javascript  java  sql  bash  php\n' +
		'[low-level]   x86-64 assembly  webassembly  cuda\n' +
		'[systems]     linux/rhel  docker  nginx  systemd  github actions\n' +
		'[data]        pandas  regex  sql  log parsing  schema mapping\n' +
		'[web]         flask  html/css  rest apis  vanilla js\n' +
		'[ai]          llama.cpp  whisper  coqui tts  gguf  async audio\n\n' +
		'peter@saburov:~$ ./depth-first.sh\n\n' +
		'  python      tooling, parsing, automation\n' +
		'  linux       operations, hardening, deployments\n' +
		'  rust / c    performance, wasm, memory layout\n\n' +
		'peter@saburov:~$ _' +
		'</pre>' +
		'</div>';

	return createWindow({ title: '💾 skills.txt - Notepad', width: 560, height: 384, body: wbody(html, 'pad fill') });
}

/* ---------------- contact ---------------- */

function contactWindow() {
	var html = '' +
		'<p class="lede">Jersey, NYC area.</p>' +
		'<div class="contact">' +
		'  <div class="contact-links">' +
		'    <a href="' + GH + '" target="_blank" rel="noopener" data-outbound="' + GH + '" data-from="contact"><button class="wide">GitHub — zigzag1001</button></a>' +
		'    <a href="' + LI + '" target="_blank" rel="noopener" data-outbound="' + LI + '" data-from="contact"><button class="wide">LinkedIn — in/petersab</button></a>' +
		'    <a href="' + SITE + '" target="_blank" rel="noopener" data-outbound="' + SITE + '" data-from="contact"><button class="wide">Website — z.001201.xyz</button></a>' +
		'  </div>' +
		'  <div class="contact-qr">' +
		'    <img src="img/projects/qr.png" alt="QR code for z.001201.xyz">' +
		'    <p class="fine">scan for the site</p>' +
		'  </div>' +
		'</div>' +
		'<p class="fine">Best is probably LinkedIn.</p>';

	return createWindow({ title: '📇 Contact', width: 480, height: 262, body: wbody(html, 'pad') });
}


/* ---------------- easter eggs (from the upstream build) ---------------- */

// random window creation controller
function randomWinodws() {
	var windowbody = document.createElement('div');
	windowbody.className = 'window-body';
	windowbody.appendChild(document.createElement('p')).textContent = 'AAAAAAAAAAAAAAAAA';

	var input = windowbody.appendChild(document.createElement('input'));
	input.type = 'number';
	input.value = 50;
	input.min = 1;
	input.max = 500;
	input.style.width = '170px';
	input.style.marginBottom = '10px';

	var buttons = windowbody.appendChild(document.createElement('div'));
	buttons.style.textAlign = 'center';

	var okbutton = buttons.appendChild(document.createElement('button'));
	okbutton.textContent = 'OK';
	okbutton.onclick = function() {
		windowbody.closest('.window').classList.add('animate__bounceInUp');
		winnum = input.value;
		if (winnum > 500) {
			winnum = 500;
		}

		input.remove();
		buttons.style.textAlign = 'left';
		x = Math.floor(Math.random() * (window.innerWidth - 500));
		y = Math.floor(Math.random() * (window.innerHeight - 240));
		windowbody.closest('.window').style.left = x + 'px';
		windowbody.closest('.window').style.top = y + 'px';

		window.__quietShellSounds = true;
		setTimeout(function () { window.__quietShellSounds = false; }, Math.max(1, Number(winnum) || 50) * 10 + 320);
		fillRandWin();
		setTimeout(function() {
			windowbody.closest('.window').classList.remove('animate__bounceInUp');
		}, 1000);
	}

	var cancelbutton = buttons.appendChild(document.createElement('button'));
	cancelbutton.textContent = 'Cancel';
	cancelbutton.onclick = function() {
		window.__quietShellSounds = true;
		clearWins('randwin');
		setTimeout(function () { window.__quietShellSounds = false; }, 600);
		setTimeout(function() {
			removeWindow(windowbody.closest('.window'));
		}, 350);
	}

	var div = createWindow({ body: windowbody });
	div.classList.add('randwincontrol');

	addWindow(div);
}


// custom window creation controller
function customWin() {
	var windowbody = document.createElement('div');
	windowbody.className = 'window-body';

	var form = windowbody.appendChild(document.createElement('div'));
	form.style.display = 'flex';
	form.style.flexDirection = 'column';
	var in_winname = form.appendChild(document.createElement('input'));
	var in_winbody = form.appendChild(document.createElement('textarea'));
	var submit = form.appendChild(document.createElement('button'));
	in_winname.style.padding = '5px';
	in_winname.placeholder = 'Window Title';
	in_winbody.placeholder = 'Window Body';
	in_winbody.style.padding = '5px';
	submit.textContent = 'Submit';
	submit.onclick = function() {
		removeWindow(windowbody.closest('.window'));
		var div = createWindow({
			title: in_winname.value,
			body: simplebody(in_winbody.value)
		});
		div.classList.add('customwin');
		addWindow(div);
		track('customwin');
	}

	var custom = createWindow({ body: windowbody, title: 'Create Custom Window' })
	custom.classList.add('customwincontrol');

	addWindow(custom);
}

/* the bin of things that did not survive */
var DELETED = [
	{ name: 'poggersbot_v1.py', note: 'One file, billion lines, laggy, single server, local files only.' },
	{ name: 'llm_pipeline_sync.py', note: 'The nine-second version. Not async.' },
	{ name: 'notes_to_self.txt', note: 'sumn bout poop and farts' },
	{ name: 'webxp_branch/', note: 'A Windows XP web environment, find it at my friends website.' },
	{ name: 'id_rsa', note: 'This is my private key, no lookey pls' }
];

/* the five fake files above, plus one entry per desktop icon the visitor
   drags onto the bin. A deleted icon keeps its detached element, so Restore
   puts the exact same icon (and its click handler) back on the desktop. */
var BIN = DELETED.map(function (d, i) {
	return { id: 'file-' + i, kind: 'file', name: d.name, note: d.note };
});
var binSeq = 0;

function binEscape(text) {
	return String(text).replace(/[&<>"]/g, function (ch) {
		return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
	});
}

function binIconCount() {
	return BIN.filter(function (item) { return item.kind === 'icon'; }).length;
}

function updateBinIcon() {
	var bin = document.querySelector('.icon[data-bin="recycle"]');
	if (!bin) return;
	var count = binIconCount();
	var img = bin.querySelector('img');
	var src = 'img/icon/recycle_bin_' + (count ? 'full' : 'empty') + '_2k-0.png';
	if (img.getAttribute('src') !== src) img.src = src;
	bin.title = count ? 'Recycle Bin (' + count + ' deleted shortcut' + (count === 1 ? '' : 's') + ')' : 'Recycle Bin';
}

/* the little gulp the bin plays when something lands in it */
function binGulp() {
	var bin = document.querySelector('.icon[data-bin="recycle"]');
	if (!bin) return;
	bin.classList.add('bin-gulp');
	setTimeout(function () { bin.classList.remove('bin-gulp'); }, 450);
}

function iconSlotFree(left, top, icon) {
	var w = icon.offsetWidth;
	var h = icon.offsetHeight;
	var free = true;
	document.querySelectorAll('.desktop > .icon').forEach(function (other) {
		if (other === icon) return;
		var x = parseInt(other.style.left, 10) || 0;
		var y = parseInt(other.style.top, 10) || 0;
		if (left < x + other.offsetWidth && left + w > x &&
			top < y + other.offsetHeight && top + h > y) {
			free = false;
		}
	});
	return free;
}

/* put a restored icon back where it was; if another icon took the spot while
   it was away, use the first free 90px cell instead */
function placeRestoredIcon(icon, left, top) {
	var x = parseInt(left, 10);
	var y = parseInt(top, 10);
	if (isNaN(x)) x = ICON_GRID_LEFT;
	if (isNaN(y)) y = 0;
	icon.style.left = x + 'px';
	icon.style.top = y + 'px';
	document.querySelector('.desktop').appendChild(icon);
	if (iconSlotFree(x, y, icon)) return;

	var stepX = ICON_GRID_X;
	var stepY = icon.offsetHeight + ICON_GRID_PAD;
	var maxY = window.innerHeight - document.querySelector('.taskbar').offsetHeight - icon.offsetHeight - ICON_GRID_PAD;
	for (var col = 0; col < 24; col++) {
		for (var row = 0; row <= maxY; row += stepY) {
			var nx = ICON_GRID_LEFT + col * stepX;
			if (iconSlotFree(nx, row, icon)) {
				icon.style.left = nx + 'px';
				icon.style.top = row + 'px';
				return;
			}
		}
	}
}

function sendIconToBin(icon, homeLeft, homeTop) {
	if (!icon || icon.dataset.bin) return;
	var label = icon.querySelector('p');
	var name = label ? label.textContent : 'Desktop icon';
	var entry = {
		id: 'icon-' + (++binSeq),
		kind: 'icon',
		name: name,
		note: icon.dataset.folder ? 'A desktop folder. Restore puts it back.' : 'A desktop shortcut. Restore puts it back.',
		el: icon,
		left: homeLeft != null ? homeLeft : icon.style.left,
		top: homeTop != null ? homeTop : icon.style.top,
		timer: 0
	};
	BIN.push(entry);
	sfx('trash');
	track('easter-egg-run', { egg: 'recycle-bin-delete', item: name });

	icon.style.pointerEvents = 'none';
	icon.classList.remove('bin-hot');
	icon.classList.add('bin-bound');
	entry.timer = setTimeout(function () {
		if (icon.parentNode) icon.remove();
		entry.timer = 0;
	}, 240);

	binGulp();
	updateBinIcon();
	refreshBinWindow(entry.id);
}

function restoreDeletedIcon(entry) {
	if (entry.timer) {
		clearTimeout(entry.timer);
		entry.timer = 0;
	}
	entry.el.classList.remove('bin-bound', 'bin-hot');
	entry.el.style.pointerEvents = '';
	placeRestoredIcon(entry.el, entry.left, entry.top);
	entry.el.classList.add('animate__animated', 'animate__bounceIn');
	setTimeout(function () {
		entry.el.classList.remove('animate__animated', 'animate__bounceIn');
	}, 1000);
}

function refreshBinWindow(selectId) {
	var win = document.querySelector('.window[data-tag="recycle"]');
	if (win && typeof win._refreshBin === 'function') {
		win._refreshBin(selectId);
	}
}

function recycleBinWindow() {
	var html = '' +
		'<p class="lede">Things that you shant see. Drag a desktop icon onto the bin. muehehehe</p>' +
		'<div class="sunken-panel list short"><table class="filelist"><tbody></tbody></table></div>' +
		'<p id="bin-note" class="fine">Select an item.</p>' +
		'<div class="row-buttons"><button id="bin-restore">Restore</button><button id="bin-empty">Empty Bin</button></div>';

	var win = createWindow({ title: '🗑 Recycle Bin', width: 460, height: 302, body: wbody(html, 'pad') });
	track('easter-egg', { egg: 'recycle-bin' });

	var list = win.querySelector('table.filelist tbody');
	var note = win.querySelector('#bin-note');
	var restoreBtn = win.querySelector('#bin-restore');
	var emptyBtn = win.querySelector('#bin-empty');
	var selId = BIN.length ? BIN[BIN.length - 1].id : null;
	var emptying = false;
	var gen = 0;

	function entryById(id) {
		for (var i = 0; i < BIN.length; i++) {
			if (BIN[i].id === id) return BIN[i];
		}
		return null;
	}
	function selectedEntry() { return entryById(selId); }

	function paint() {
		win.querySelectorAll('.prow').forEach(function (tr) {
			tr.classList.toggle('sel', tr.dataset.id === selId);
		});
		var entry = selectedEntry();
		if (entry) note.textContent = entry.note;
		else note.textContent = 'The bin is empty. It feels lighter in here.';
		restoreBtn.disabled = emptying || !entry;
		emptyBtn.disabled = emptying || !BIN.length;
	}

	function render(selectId) {
		++gen;
		if (selectId) selId = selectId;
		if (!entryById(selId)) selId = BIN.length ? BIN[BIN.length - 1].id : null;

		list.innerHTML = BIN.map(function (item) {
			var thumb = '';
			if (item.kind === 'icon') {
				var img = item.el.querySelector('img');
				thumb = '<img class="bin-thumb" src="' + img.getAttribute('src') + '" alt="">';
			}
			return '<tr data-id="' + item.id + '" class="prow"><td>' + thumb + binEscape(item.name) + '</td></tr>';
		}).join('');

		win.querySelectorAll('.prow').forEach(function (tr) {
			tr.addEventListener('click', function () {
				if (emptying) return;
				selId = tr.dataset.id;
				paint();
			});
		});
		paint();
	}

	win._refreshBin = function (selectId) {
		// a drop while the bin is being emptied cancels the exit and rebuilds
		emptying = false;
		render(selectId);
	};

	restoreBtn.onclick = function () {
		if (emptying) return;
		var entry = selectedEntry();
		if (!entry) return;
		track('easter-egg-run', { egg: 'recycle-bin-restore', item: entry.name });
		if (entry.kind === 'icon') {
			restoreDeletedIcon(entry);
			BIN.splice(BIN.indexOf(entry), 1);
			updateBinIcon();
			render();
			note.textContent = 'Restored ' + entry.name + ' to the desktop.';
			sfx('click');
		} else {
			// these files never existed; the joke stays
			openProject(PROJECTS[Math.floor(Math.random() * PROJECTS.length)].key);
		}
	};

	emptyBtn.onclick = function () {
		if (emptying || !BIN.length) return;
		emptying = true;
		track('easter-egg-run', { egg: 'recycle-bin-empty' });

		var myGen = gen;
		var rows = Array.prototype.slice.call(win.querySelectorAll('.prow'));
		var BIN_EXITS = ['bounceOut', 'bounceOutLeft', 'bounceOutRight'];
		var left = rows.length;

		BIN.length = 0;
		updateBinIcon();
		sfx('bin');
		emptyBtn.disabled = true;
		restoreBtn.disabled = true;
		note.textContent = 'Deleting...';

		rows.forEach(function (tr, i) {
			// uneven, overlapping delays — an even stagger reads as a progress
			// bar, this reads as things being thrown away
			var wait = i * 70 + Math.random() * 260;
			setTimeout(function () {
				if (gen !== myGen) return;
				tr.style.pointerEvents = 'none';
				tr.classList.add('animate__animated', 'animate__' +
					BIN_EXITS[Math.floor(Math.random() * BIN_EXITS.length)]);

				var gone = false;
				function finish() {
					if (gone) return;
					gone = true;
					tr.classList.add('bin-collapse');
					setTimeout(function () {
						tr.remove();
						if (--left === 0 && gen === myGen) {
							emptying = false;
							paint();
						}
					}, 170);
				}
				// a row inside a minimized window never fires animationend
				tr.addEventListener('animationend', finish, { once: true });
				setTimeout(finish, 1200);
			}, wait);
		});
	};

	render();
	return win;
}

/* ---------------- intro: project bombardment ----------------
   Every project window drops onto the desktop a beat after the last, in a
   random order, so the page introduces itself with the work instead of a
   menu. About lands on top at the end of the run. */
function projectBurst(step) {
	step = step || 180;
	window.__quietShellSounds = true;
	var order = PROJECTS.slice();
	for (var i = order.length - 1; i > 0; i--) {
		var j = Math.floor(Math.random() * (i + 1));
		var swap = order[i]; order[i] = order[j]; order[j] = swap;
	}
	order.forEach(function (p, i) {
		setTimeout(function () {
			// already open (replayed from the start menu) — leave it alone
			if (document.querySelector('.window[data-tag="project:' + p.key + '"]')) return;
			var win = projectWindow(p);
			win.dataset.tag = 'project:' + p.key;
			addWindow(win, 0, 0);
		}, i * step);
	});
	setTimeout(function () { window.__quietShellSounds = false; }, order.length * step + 80);
	return order.length * step;
}

// start-menu entry: clear the old burst, then run it again
function startProjectBurst() {
	track('easter-egg', { egg: 'project-burst' });
	window.__quietShellSounds = true;
	var closable = [];
	PROJECTS.forEach(function (p) {
		var w = document.querySelector('.window[data-tag="project:' + p.key + '"]');
		if (w) closable.push(w);
	});
	closable.forEach(function (w) { removeWindow(w, 400); });
	setTimeout(function () { projectBurst(); }, closable.length ? 460 : 0);
}

/* ---------------- launchers ---------------- */

function startAbout() { setHash('about'); openTagged('about', aboutWindow); }
function startProjects() { setHash('projects'); openTagged('projects', projectsWindow, 24, 14); }
function startExperience() { setHash('experience'); openTagged('experience', experienceWindow, 12, 6); }
function startResume() { setHash('resume'); openTagged('resume', resumeWindow, 30, 18); }
function startSkills() { setHash('skills'); openTagged('skills', skillsWindow, 40, 30); }
function startContact() { setHash('contact'); openTagged('contact', contactWindow, -20, 10); }
function startLink(url) {
	track('outbound', { url: url, from: 'start-menu' });
	window.open(url, '_blank', 'noopener');
}

/* ---------------- outbound link tracking ---------------- */
document.addEventListener('click', function (e) {
	var link = e.target.closest ? e.target.closest('[data-outbound]') : null;
	if (!link) return;
	track('outbound', { url: link.dataset.outbound, from: link.dataset.from || 'unknown' });
});

/* ---------------- shell: sound, wallpaper, context menus ---------------- */

var WALLPAPERS = [
	{ id: 'teal', name: 'Teal', cls: 'wallpaper-teal' },
	{ id: 'clouds', name: 'Clouds', cls: 'wallpaper-clouds' },
	{ id: 'midnight', name: 'Midnight', cls: 'wallpaper-midnight' },
	{ id: 'blueprint', name: 'Blueprint', cls: 'wallpaper-blueprint' }
];

var SOUND = loadSoundPrefs();
var SOUND_ARMED = false;
var audioCtx = null;
var volBeepTimer = 0;

function loadSoundPrefs() {
	var prefs = { volume: 0.4, muted: false };
	try {
		var raw = localStorage.getItem('web98:sound');
		if (raw) {
			var saved = JSON.parse(raw);
			if (typeof saved.volume === 'number') prefs.volume = Math.max(0, Math.min(1, saved.volume));
			if (typeof saved.muted === 'boolean') prefs.muted = saved.muted;
		}
	} catch (e) { /* private mode, no problem */ }
	return prefs;
}

function saveSoundPrefs() {
	try {
		localStorage.setItem('web98:sound', JSON.stringify(SOUND));
	} catch (e) { /* ignore */ }
}

function getAudio() {
	if (audioCtx) return audioCtx;
	var Ctx = window.AudioContext || window.webkitAudioContext;
	if (!Ctx) return null;
	try { audioCtx = new Ctx(); } catch (e) { audioCtx = null; }
	return audioCtx;
}

/* tiny synthesized system sounds; no assets, no third-party audio */
function sfx(name) {
	if (!SOUND_ARMED || window.__quietShellSounds || SOUND.muted || SOUND.volume <= 0) return;
	var ctx = getAudio();
	if (!ctx) return;
	try {
		if (ctx.state === 'suspended') ctx.resume();
		var patterns = {
			click: [[720, .025, .05]],
			open: [[523.25, .045, .06], [783.99, .065, .05]],
			close: [[523.25, .035, .045], [392, .04, .04], [261.63, .055, .035]],
			min: [[440, .035, .045], [329.63, .045, .04]],
			restore: [[392, .035, .045], [523.25, .05, .045]],
			max: [[523.25, .035, .045], [659.25, .045, .045], [783.99, .055, .04]],
			trash: [[392, .04, .05], [293.66, .05, .04], [196, .075, .03]],
			error: [[196, .10, .08], [146.83, .14, .06]],
			bin: [[440, .04, .06], [329.63, .05, .05], [220, .08, .04]]
		};
		var notes = patterns[name] || patterns.click;
		var when = ctx.currentTime;
		notes.forEach(function (note) {
			var osc = ctx.createOscillator();
			var gain = ctx.createGain();
			osc.type = name === 'error' ? 'square' : 'triangle';
			osc.frequency.setValueAtTime(note[0], when);
			gain.gain.setValueAtTime(0.0001, when);
			gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, SOUND.volume * note[2]), when + 0.006);
			gain.gain.exponentialRampToValueAtTime(0.0001, when + note[1]);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(when);
			osc.stop(when + note[1] + 0.02);
			when += note[1] * 0.7;
		});
	} catch (e) { /* audio is decoration, never a failure */ }
}

function updateTrayVolume() {
	var btn = document.getElementById('tray-volume');
	if (!btn) return;
	var img = btn.querySelector('img');
	var off = SOUND.muted || SOUND.volume <= 0;
	if (img) img.src = 'img/icon/' + (off ? 'loudspeaker_muted-0.png' : 'loudspeaker_rays-1.png');
	var label = off ? 'Volume: muted' : 'Volume: ' + Math.round(SOUND.volume * 100) + '%';
	btn.title = label;
	btn.setAttribute('aria-label', label);
}

function getWallpaperId() {
	try {
		var id = localStorage.getItem('web98:wallpaper');
		if (WALLPAPERS.some(function (w) { return w.id === id; })) return id;
	} catch (e) { /* ignore */ }
	return 'teal';
}

function applyWallpaper(id, persist) {
	var desktop = document.querySelector('.desktop');
	if (!desktop) return;
	var found = WALLPAPERS.some(function (w) { return w.id === id; }) ? id : 'teal';
	WALLPAPERS.forEach(function (w) {
		desktop.classList.toggle(w.cls, w.id === found);
	});
	if (persist !== false) {
		try { localStorage.setItem('web98:wallpaper', found); } catch (e) { /* ignore */ }
	}
}

/* ---------------- shell: context menus ---------------- */

var CTX_MENU = null;

function closeVolumePopover() {
	if (!VOLUME_POP) return;
	var pop = VOLUME_POP.el;
	var outside = VOLUME_POP.outside;
	var keys = VOLUME_POP.keys;
	VOLUME_POP = null;
	document.removeEventListener('mousedown', outside, true);
	document.removeEventListener('keydown', keys, true);
	window.removeEventListener('resize', closeVolumePopover);
	if (pop.parentNode) pop.remove();
	var btn = document.getElementById('tray-volume');
	if (btn) btn.setAttribute('aria-expanded', 'false');
}

function closeContextMenu() {
	if (!CTX_MENU) return;
	var menu = CTX_MENU.el;
	var outside = CTX_MENU.outside;
	var keys = CTX_MENU.keys;
	CTX_MENU = null;
	document.removeEventListener('mousedown', outside, true);
	document.removeEventListener('keydown', keys, true);
	window.removeEventListener('resize', closeContextMenu);
	window.removeEventListener('blur', closeContextMenu);
	if (menu.parentNode) menu.remove();
}

function closeStartMenuIfOpen() {
	var sm = document.querySelector('.startmenu');
	if (sm && sm.style.display === 'block') toggleStartmenu(true);
}

function contextMenu(items, x, y) {
	closeContextMenu();
	closeVolumePopover();
	closeStartMenuIfOpen();

	var menu = document.createElement('div');
	menu.className = 'ctx-menu';
	menu.setAttribute('role', 'menu');

	items.forEach(function (item) {
		if (item.separator) {
			var sep = document.createElement('div');
			sep.className = 'ctx-sep';
			sep.setAttribute('role', 'separator');
			menu.appendChild(sep);
			return;
		}
		var btn = document.createElement('button');
		btn.type = 'button';
		btn.className = 'ctx-item';
		btn.setAttribute('role', 'menuitem');
		btn.textContent = item.label;
		if (item.disabled) {
			btn.disabled = true;
		} else {
			btn.addEventListener('click', function (e) {
				e.stopPropagation();
				closeContextMenu();
				sfx('click');
				item.action();
			});
		}
		menu.appendChild(btn);
	});

	menu.style.visibility = 'hidden';
	menu.style.left = '0px';
	menu.style.top = '0px';
	document.body.appendChild(menu);
	var r = menu.getBoundingClientRect();
	var left = clamp(x, 4, Math.max(4, window.innerWidth - r.width - 4));
	var top = clamp(y, 4, Math.max(4, window.innerHeight - r.height - 4));
	menu.style.left = left + 'px';
	menu.style.top = top + 'px';
	menu.style.visibility = 'visible';

	var outside = function (e) {
		if (!menu.contains(e.target)) closeContextMenu();
	};
	var keys = function (e) {
		var list = Array.prototype.slice.call(menu.querySelectorAll('.ctx-item:not(:disabled)'));
		if (!list.length) return;
		var idx = list.indexOf(document.activeElement);
		if (e.key === 'Escape') {
			e.preventDefault();
			closeContextMenu();
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			list[(idx + 1) % list.length].focus();
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			list[(idx - 1 + list.length) % list.length].focus();
		} else if (e.key === 'Home') {
			e.preventDefault();
			list[0].focus();
		} else if (e.key === 'End') {
			e.preventDefault();
			list[list.length - 1].focus();
		} else if (e.key === 'Tab') {
			closeContextMenu();
		}
	};
	CTX_MENU = { el: menu, outside: outside, keys: keys };
	document.addEventListener('mousedown', outside, true);
	document.addEventListener('keydown', keys, true);
	window.addEventListener('resize', closeContextMenu);
	window.addEventListener('blur', closeContextMenu);
	var first = menu.querySelector('.ctx-item:not(:disabled)');
	if (first) first.focus();
}

function desktopIcons() {
	return Array.prototype.slice.call(document.querySelectorAll('.desktop > .icon'));
}

function layoutDesktopIcons(icons) {
	var desktop = document.querySelector('.desktop');
	if (!desktop || !icons.length) return;
	desktop.classList.add('arranging');
	var stepY = icons[0].offsetHeight + ICON_GRID_PAD;
	var screenHeight = window.innerHeight - document.querySelector('.taskbar').offsetHeight;
	var maxY = screenHeight - (icons[0].offsetHeight + ICON_GRID_PAD) * 2;
	var x = ICON_GRID_LEFT;
	var y = 0;
	icons.forEach(function (icon) {
		icon.style.left = x + 'px';
		icon.style.top = y + 'px';
		if (y < maxY) {
			y += stepY;
		} else {
			y = 0;
			x += ICON_GRID_X;
		}
	});
	setTimeout(function () { desktop.classList.remove('arranging'); }, 260);
}

function arrangeIconsByName() {
	var icons = desktopIcons();
	icons.sort(function (a, b) {
		var ap = a.querySelector('p');
		var bp = b.querySelector('p');
		return (ap ? ap.textContent : '').localeCompare(bp ? bp.textContent : '', undefined, { numeric: true, sensitivity: 'base' });
	});
	layoutDesktopIcons(icons);
	track('desktop-action', { action: 'arrange-icons' });
}

function lineUpIcons() {
	layoutDesktopIcons(desktopIcons());
	track('desktop-action', { action: 'line-up-icons' });
}

function refreshDesktop() {
	var desktop = document.querySelector('.desktop');
	if (!desktop) return;
	desktop.classList.remove('refreshing');
	void desktop.offsetWidth;
	desktop.classList.add('refreshing');
	setTimeout(function () { desktop.classList.remove('refreshing'); }, 300);
	sfx('click');
	track('desktop-action', { action: 'refresh' });
}

function newDesktopFolder() {
	var name = 'New Folder';
	var n = 2;
	var taken = {};
	document.querySelectorAll('.desktop > .icon p').forEach(function (p) { taken[p.textContent] = true; });
	while (taken[name]) {
		name = 'New Folder (' + n + ')';
		n++;
	}
	var folder = createIcon('directory_closed-0.png', name, function () {
		openTagged('folder:' + name, function () { return folderWindow(name); });
	});
	folder.dataset.folder = '1';
	document.querySelector('.desktop').appendChild(folder);
	placeRestoredIcon(folder, '', '');
	folder.classList.add('animate__animated', 'animate__bounceIn');
	setTimeout(function () {
		folder.classList.remove('animate__animated', 'animate__bounceIn');
	}, 1000);
	track('desktop-action', { action: 'new-folder', name: name });
}

function emptyBinFromDesktop() {
	var win = document.querySelector('.window[data-tag="recycle"]');
	if (win) {
		var btn = win.querySelector('#bin-empty');
		if (btn && !btn.disabled) {
			btn.click();
			return;
		}
	}
	if (!BIN.length) return;
	BIN.length = 0;
	updateBinIcon();
	binGulp();
	sfx('bin');
	track('easter-egg-run', { egg: 'recycle-bin-empty' });
}

function restoreAllBinIcons() {
	var icons = BIN.filter(function (item) { return item.kind === 'icon'; });
	if (!icons.length) return;
	icons.forEach(function (entry) { restoreDeletedIcon(entry); });
	for (var i = BIN.length - 1; i >= 0; i--) {
		if (BIN[i].kind === 'icon') BIN.splice(i, 1);
	}
	updateBinIcon();
	refreshBinWindow();
	sfx('click');
	track('easter-egg-run', { egg: 'recycle-bin-restore-all', count: icons.length });
}

function openDesktopMenu(x, y) {
	contextMenu([
		{ label: 'Arrange Icons by Name', action: arrangeIconsByName },
		{ label: 'Line up Icons', action: lineUpIcons },
		{ separator: true },
		{ label: 'Refresh', action: refreshDesktop },
		{ separator: true },
		{ label: 'New Folder', action: newDesktopFolder },
		{ separator: true },
		{ label: 'Properties', action: function () { openTagged('display', displayPropertiesWindow); } }
	], x, y);
}

function openIconMenu(icon, x, y) {
	var items = [{
		label: 'Open',
		action: function () {
			icon.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, button: 0 }));
		}
	}];

	if (icon.dataset.bin === 'recycle') {
		items.push({ label: 'Empty Recycle Bin', disabled: !BIN.length, action: emptyBinFromDesktop });
		items.push({
			label: 'Restore All',
			disabled: !BIN.some(function (item) { return item.kind === 'icon'; }),
			action: restoreAllBinIcons
		});
	} else {
		items.push({ separator: true });
		items.push({
			label: 'Send to Recycle Bin',
			action: function () { sendIconToBin(icon, icon.style.left, icon.style.top); }
		});
	}

	items.push({ separator: true });
	items.push({ label: 'Properties', action: function () { openIconProperties(icon); } });
	contextMenu(items, x, y);
}

function onDesktopContextMenu(e) {
	if (e.target.closest && (e.target.closest('.ctx-menu') || e.target.closest('.vol-popover'))) {
		e.preventDefault();
		return;
	}
	var desktop = e.target.closest ? e.target.closest('.desktop') : null;
	if (!desktop) return;
	e.preventDefault();
	var icon = e.target.closest('.icon');
	if (icon) openIconMenu(icon, e.clientX, e.clientY);
	else openDesktopMenu(e.clientX, e.clientY);
}

/* ---------------- shell: startup ---------------- */

function initShell() {
	function armSoundOnce() {
		SOUND_ARMED = true;
		document.removeEventListener('pointerdown', armSoundOnce, true);
		document.removeEventListener('keydown', armSoundOnce, true);
	}
	document.addEventListener('pointerdown', armSoundOnce, true);
	document.addEventListener('keydown', armSoundOnce, true);

	applyWallpaper(getWallpaperId(), false);
	updateTrayVolume();

	var vol = document.getElementById('tray-volume');
	if (vol) {
		vol.addEventListener('click', function (e) {
			e.preventDefault();
			e.stopPropagation();
			closeStartMenuIfOpen();
			toggleVolumePopover();
		});
	}

	var cal = document.getElementById('tray-calendar');
	if (cal) {
		cal.addEventListener('click', function (e) {
			e.preventDefault();
			closeVolumePopover();
			closeStartMenuIfOpen();
			openTagged('datetime', dateTimeWindow);
		});
	}

	var clock = document.querySelector('.clock');
	if (clock) {
		clock.tabIndex = 0;
		clock.setAttribute('role', 'button');
		clock.setAttribute('aria-label', 'Date/Time');
		clock.addEventListener('click', function () {
			closeVolumePopover();
			closeStartMenuIfOpen();
			openTagged('datetime', dateTimeWindow);
		});
		clock.addEventListener('keydown', function (e) {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				openTagged('datetime', dateTimeWindow);
			}
		});
	}

	document.addEventListener('contextmenu', onDesktopContextMenu);
}

/* ---------------- shell: folders, properties, display, Date/Time ---------------- */

var VOLUME_POP = null;

function folderWindow(name) {
	var html = '' +
		'<div class="sunken-panel list short"><div class="folder-empty">' +
		'<img src="img/icon/directory_closed-0.png" alt="">' +
		'<p><strong>' + binEscape(name) + '</strong> is empty.</p>' +
		'</div></div>' +
		'<p class="fine">0 object(s)</p>';
	return createWindow({ title: '📁 ' + name, width: 400, height: 270, body: wbody(html, 'pad') });
}

function openIconProperties(icon) {
	var old = document.querySelector('.window[data-tag="props"]');
	if (old) removeWindow(old, 0);
	var win = iconPropertiesWindow(icon);
	win.dataset.tag = 'props';
	center(win, 24, 10);
}

function iconPropertiesWindow(icon) {
	var label = icon.querySelector('p');
	var name = label ? label.textContent : 'Desktop icon';
	var img = icon.querySelector('img');
	var src = img ? img.getAttribute('src') : 'img/icon/windows_slanted-1.png';
	var isBin = icon.dataset.bin === 'recycle';
	var isFolder = !!icon.dataset.folder;
	var type = isBin ? 'Recycle Bin' : (isFolder ? 'File Folder' : 'Shortcut');
	var target = isBin ? 'C:\\RECYCLED' : 'C:\\WINDOWS\\DESKTOP\\' + name + (isFolder ? '' : '.lnk');
	var size = isBin ? BIN.length + ' item(s)' : (isFolder ? '0 bytes' : '2 KB');
	var modified = isFolder ? new Date().toLocaleString() : '6/25/1998 10:00:00 AM';

	var html = '' +
		'<div class="props-head"><img src="' + src + '" alt=""><div><h2>' + binEscape(name) + '</h2><p class="dim">' + type + '</p></div></div>' +
		'<table class="props-table"><tbody>' +
		'<tr><td>Type:</td><td>' + type + '</td></tr>' +
		'<tr><td>Location:</td><td>Desktop</td></tr>' +
		'<tr><td>Target:</td><td>' + binEscape(target) + '</td></tr>' +
		'<tr><td>Size:</td><td>' + binEscape(size) + '</td></tr>' +
		'<tr><td>Modified:</td><td>' + binEscape(modified) + '</td></tr>' +
		'</tbody></table>' +
		'<fieldset class="props-attrs"><legend>Attributes</legend>' +
		'<div class="prop-attr"><span class="prop-check checked"></span>Read-only</div>' +
		'<div class="prop-attr"><span class="prop-check"></span>Hidden</div>' +
		'<div class="prop-attr"><span class="prop-check checked"></span>Archive</div>' +
		'</fieldset>' +
		'<div class="row-buttons props-actions"><button id="props-ok">OK</button></div>';

	var win = createWindow({ title: '📄 Properties', width: 430, height: 340, body: wbody(html, 'pad') });
	win.querySelector('#props-ok').onclick = function () { removeWindow(win); };
	return win;
}

function displayPropertiesWindow() {
	var appliedId = getWallpaperId();
	var currentId = appliedId;
	var html = '' +
		'<div class="disp">' +
		'<div class="disp-preview-wrap"><div class="disp-monitor"><div class="disp-screen wallpaper-teal" id="disp-screen"></div><div class="disp-stand"></div></div><p class="fine" id="disp-meta"></p></div>' +
		'<div class="disp-controls"><p class="disp-label">Wallpaper</p><div class="disp-list" id="disp-list" role="listbox" aria-label="Wallpaper"></div><p class="fine">Choose a background for the desktop.</p></div>' +
		'</div>' +
		'<div class="row-buttons disp-actions"><button id="disp-ok">OK</button><button id="disp-cancel">Cancel</button><button id="disp-apply">Apply</button></div>';
	var win = createWindow({ title: '🖥 Display Properties', width: 452, height: 330, body: wbody(html, 'pad') });
	var list = win.querySelector('#disp-list');
	var screen = win.querySelector('#disp-screen');
	var applyBtn = win.querySelector('#disp-apply');
	win.querySelector('#disp-meta').textContent = window.innerWidth + ' × ' + window.innerHeight + ' · True Color (32 bit)';

	WALLPAPERS.forEach(function (w) {
		var row = document.createElement('button');
		row.type = 'button';
		row.className = 'disp-row';
		row.dataset.id = w.id;
		row.textContent = w.name;
		row.setAttribute('role', 'option');
		row.addEventListener('click', function () {
			currentId = w.id;
			paint();
			sfx('click');
		});
		row.addEventListener('dblclick', function () {
			currentId = w.id;
			commit();
			removeWindow(win);
		});
		list.appendChild(row);
	});

	function paint() {
		WALLPAPERS.forEach(function (w) {
			var row = list.querySelector('.disp-row[data-id="' + w.id + '"]');
			if (!row) return;
			row.classList.toggle('sel', w.id === currentId);
			row.setAttribute('aria-selected', w.id === currentId ? 'true' : 'false');
		});
		var wp = WALLPAPERS.filter(function (w) { return w.id === currentId; })[0] || WALLPAPERS[0];
		screen.className = 'disp-screen ' + wp.cls;
		applyBtn.disabled = currentId === appliedId;
	}

	function commit() {
		applyWallpaper(currentId, true);
		appliedId = currentId;
		paint();
	}

	win.querySelector('#disp-apply').onclick = function () { commit(); sfx('click'); };
	win.querySelector('#disp-ok').onclick = function () { commit(); sfx('click'); removeWindow(win); };
	win.querySelector('#disp-cancel').onclick = function () {
		applyWallpaper(appliedId, false);
		removeWindow(win);
	};
	paint();
	return win;
}

function dateTimeWindow() {
	var html = '' +
		'<p class="dt-clock" id="dt-clock" aria-live="off">--:--:--</p>' +
		'<p class="dt-date" id="dt-date">—</p>' +
		'<div class="dt-cal">' +
		'<div class="dt-calhead"><button id="dt-prev" aria-label="Previous month">&#9664;</button><span id="dt-month"></span><button id="dt-next" aria-label="Next month">&#9654;</button></div>' +
		'<table class="dt-grid"><thead><tr><th>Su</th><th>Mo</th><th>Tu</th><th>We</th><th>Th</th><th>Fr</th><th>Sa</th></tr></thead><tbody id="dt-body"></tbody></table>' +
		'</div>' +
		'<div class="dt-foot"><span id="dt-zone"></span><button id="dt-today">Today</button></div>';

	var win = createWindow({ title: '🕒 Date/Time', width: 342, height: 330, body: wbody(html, 'pad') });
	var clockEl = win.querySelector('#dt-clock');
	var dateEl = win.querySelector('#dt-date');
	var monthEl = win.querySelector('#dt-month');
	var bodyEl = win.querySelector('#dt-body');
	var view = new Date();
	view = new Date(view.getFullYear(), view.getMonth(), 1);

	function paintClock() {
		var now = new Date();
		clockEl.textContent = now.toLocaleTimeString();
		dateEl.textContent = now.toLocaleDateString(undefined, {
			weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
		});
	}

	function paintCalendar() {
		monthEl.textContent = view.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
		bodyEl.innerHTML = '';
		var first = new Date(view.getFullYear(), view.getMonth(), 1);
		var days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
		var today = new Date();
		var row = document.createElement('tr');
		for (var i = 0; i < first.getDay(); i++) row.appendChild(document.createElement('td'));
		for (var d = 1; d <= days; d++) {
			if (row.children.length === 7) {
				bodyEl.appendChild(row);
				row = document.createElement('tr');
			}
			var td = document.createElement('td');
			td.textContent = d;
			if (d === today.getDate() && view.getMonth() === today.getMonth() && view.getFullYear() === today.getFullYear()) {
				td.className = 'today';
			}
			row.appendChild(td);
		}
		if (row.children.length) {
			while (row.children.length < 7) row.appendChild(document.createElement('td'));
			bodyEl.appendChild(row);
		}
	}

	win.querySelector('#dt-prev').onclick = function () {
		view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
		paintCalendar();
	};
	win.querySelector('#dt-next').onclick = function () {
		view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
		paintCalendar();
	};
	win.querySelector('#dt-today').onclick = function () {
		var now = new Date();
		view = new Date(now.getFullYear(), now.getMonth(), 1);
		paintCalendar();
	};

	try {
		var parts = new Intl.DateTimeFormat(undefined, { timeZoneName: 'long' }).formatToParts(new Date());
		var zone = parts.filter(function (p) { return p.type === 'timeZoneName'; })[0];
		win.querySelector('#dt-zone').textContent = zone ? zone.value : (Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local time');
	} catch (e) {
		win.querySelector('#dt-zone').textContent = 'Local time';
	}

	var iv = setInterval(function () {
		if (!document.body.contains(win)) {
			clearInterval(iv);
			return;
		}
		paintClock();
	}, 1000);
	paintClock();
	paintCalendar();
	return win;
}

function toggleVolumePopover() {
	if (VOLUME_POP) {
		closeVolumePopover();
		return;
	}
	var btn = document.getElementById('tray-volume');
	if (!btn) return;

	var pop = document.createElement('div');
	pop.className = 'vol-popover';
	pop.setAttribute('role', 'dialog');
	pop.setAttribute('aria-label', 'Volume');
	pop.innerHTML = '' +
		'<div class="vol-title">Volume</div>' +
		'<div class="vol-row"><input type="range" id="vol-range" min="0" max="100" step="1" aria-label="Volume"><span id="vol-pct"></span></div>' +
		'<div class="vol-mute-row"><input type="checkbox" id="vol-mute"><label for="vol-mute">Mute</label></div>';
	document.body.appendChild(pop);

	var range = pop.querySelector('#vol-range');
	var pct = pop.querySelector('#vol-pct');
	var mute = pop.querySelector('#vol-mute');
	range.value = Math.round(SOUND.volume * 100);
	pct.textContent = range.value + '%';
	mute.checked = SOUND.muted;

	var r = btn.getBoundingClientRect();
	var pw = pop.offsetWidth;
	var ph = pop.offsetHeight;
	var left = clamp(r.right - pw, 4, Math.max(4, window.innerWidth - pw - 4));
	var top = r.top - ph - 6;
	if (top < 4) top = Math.max(4, r.bottom + 6);
	pop.style.left = left + 'px';
	pop.style.top = top + 'px';
	pop.classList.add('show');

	range.addEventListener('input', function () {
		SOUND.volume = Number(range.value) / 100;
		pct.textContent = range.value + '%';
		saveSoundPrefs();
		updateTrayVolume();
		if (!SOUND.muted && SOUND.volume > 0) {
			clearTimeout(volBeepTimer);
			volBeepTimer = setTimeout(function () { sfx('click'); }, 90);
		}
	});
	mute.addEventListener('change', function () {
		SOUND.muted = mute.checked;
		if (!SOUND.muted && SOUND.volume <= 0) {
			SOUND.volume = 0.4;
			range.value = 40;
			pct.textContent = '40%';
		}
		saveSoundPrefs();
		updateTrayVolume();
		if (!SOUND.muted) sfx('click');
	});

	var outside = function (e) {
		if (pop.contains(e.target) || (e.target.closest && e.target.closest('#tray-volume'))) return;
		closeVolumePopover();
	};
	var keys = function (e) {
		if (e.key === 'Escape') {
			e.preventDefault();
			closeVolumePopover();
			btn.focus();
		}
	};
	VOLUME_POP = { el: pop, outside: outside, keys: keys };
	document.addEventListener('mousedown', outside, true);
	document.addEventListener('keydown', keys, true);
	window.addEventListener('resize', closeVolumePopover);
	btn.setAttribute('aria-expanded', 'true');
	range.focus();
	sfx('click');
}

/* ---------------- desktop icons ---------------- */

addIcon(createIcon('notepad_file_gear-0.png', 'skills.txt', startSkills));
addIcon(createIcon('address_book_user.png', 'About Me', startAbout));
addIcon(createIcon('directory_folder_options-0.png', 'Projects', startProjects));
addIcon(createIcon('briefcase-0.png', 'Experience', startExperience));
addIcon(createIcon('notepad_file-0.png', 'Résumé', startResume));
addIcon(createIcon('address_book-0.png', 'Contact', startContact));
addIcon(createIcon('entire_network_globe-0.png', 'GitHub', function () { startLink(GH); }));
var recycleIcon = createIcon('recycle_bin_empty_2k-0.png', 'Recycle Bin', function () { openTagged('recycle', recycleBinWindow); });
recycleIcon.dataset.bin = 'recycle';
addIcon(recycleIcon);

/* the engine reports any icon dropped on a bin; this file owns the meaning */
document.addEventListener('desktop-icon-dropped-on-bin', function (e) {
	if (e.detail && e.detail.icon) sendIconToBin(e.detail.icon, e.detail.left, e.detail.top);
});

initShell();

/* ---------------- touch: single tap opens an icon ---------------- */
(function () {
	if (!window.matchMedia('(pointer: coarse)').matches) return;
	document.addEventListener('click', function (e) {
		var icon = e.target.closest ? e.target.closest('.icon') : null;
		if (!icon) return;
		icon.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
	});
})();

/* ---------------- deep links ----------------
   #about · #projects · #experience · #resume · #skills · #contact · #project/llm
   The hash is kept in sync with whatever window was opened last, so any view
   can be shared as a URL. */
var ROUTES = {
	about: startAbout,
	projects: startProjects,
	experience: startExperience,
	resume: startResume,
	skills: startSkills,
	contact: startContact
};

function currentRoute() {
	return decodeURIComponent(location.hash.replace(/^#\/?/, '')).toLowerCase();
}

function setHash(route) {
	var target = '#' + route;
	if (location.hash !== target) {
		history.replaceState(null, '', target);
	}
}

function openRoute(route) {
	if (!route) return false;

	// games live in games.js; it claims #games, #game/<id>, #highscores/<id>
	if (window.GAMES && window.GAMES.route(route)) return true;

	if (route.indexOf('project/') === 0) {
		var key = route.slice('project/'.length);
		var exists = PROJECTS.some(function (p) { return p.key === key; });
		if (exists) { openProject(key); return true; }
		return false;
	}

	if (ROUTES[route]) {
		ROUTES[route]();
		return true;
	}
	return false;
}

window.addEventListener('hashchange', function () {
	var route = currentRoute();
	if (!openRoute(route)) {
		startAbout();
	}
});

/* ---------------- startup ---------------- */

window.addEventListener('load', function () {
	var query = new URLSearchParams(window.location.search);

	// ?blank keeps the desktop empty (handy for screenshots / embedding)
	if (query.has('blank')) return;

	// a link like #projects or #project/llm opens straight to that view,
	// with no intro in the way
	var route = currentRoute();
	if (route) {
		if (!openRoute(route)) {
			startAbout();
		}
		return;
	}

	// bare URL: the intro. Every project window lands one beat after the last,
	// then About drops on top of them. Skipped on narrow screens, where a wall
	// of 600px windows is not fun, just broken.
	var wait = 250;
	if (window.innerWidth > 860) {
		wait = projectBurst() + 200;
	}
	setTimeout(startAbout, wait);
});
