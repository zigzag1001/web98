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
		if (existing.style.display === 'none') minimizeWindow(existing);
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
		'<p class="lede">Six interesting projects ive built.</p>' +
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

// random winow creation controller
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

		fillRandWin();
		setTimeout(function() {
			windowbody.closest('.window').classList.remove('animate__bounceInUp');
		}, 1000);
	}

	var cancelbutton = buttons.appendChild(document.createElement('button'));
	cancelbutton.textContent = 'Cancel';
	cancelbutton.onclick = function() {
		clearWins('randwin');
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
		if (window.umami) umami.track('customwin');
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
	if (isNaN(x)) x = 3;
	if (isNaN(y)) y = 0;
	icon.style.left = x + 'px';
	icon.style.top = y + 'px';
	document.querySelector('.desktop').appendChild(icon);
	if (iconSlotFree(x, y, icon)) return;

	var stepX = 90;
	var stepY = icon.offsetHeight + 16;
	var maxY = window.innerHeight - document.querySelector('.taskbar').offsetHeight - icon.offsetHeight - 16;
	for (var col = 0; col < 24; col++) {
		for (var row = 0; row <= maxY; row += stepY) {
			var nx = 3 + col * stepX;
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
		note: 'A desktop shortcut. Restore puts it back.',
		el: icon,
		left: homeLeft != null ? homeLeft : icon.style.left,
		top: homeTop != null ? homeTop : icon.style.top,
		timer: 0
	};
	BIN.push(entry);
	track('easter-egg-run', { egg: 'recycle-bin-delete', item: name });

	icon.style.pointerEvents = 'none';
	icon.classList.remove('bin-hot');
	icon.classList.add('bin-bound');
	var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	entry.timer = setTimeout(function () {
		if (icon.parentNode) icon.remove();
		entry.timer = 0;
	}, calm ? 0 : 240);

	var bin = document.querySelector('.icon[data-bin="recycle"]');
	if (bin) {
		bin.classList.add('bin-gulp');
		setTimeout(function () { bin.classList.remove('bin-gulp'); }, 450);
	}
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
		var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		var left = rows.length;

		BIN.length = 0;
		updateBinIcon();
		emptyBtn.disabled = true;
		restoreBtn.disabled = true;
		note.textContent = 'Deleting...';

		rows.forEach(function (tr, i) {
			// uneven, overlapping delays — an even stagger reads as a progress
			// bar, this reads as things being thrown away
			var wait = calm ? 0 : i * 70 + Math.random() * 260;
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
					}, calm ? 0 : 170);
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
	return order.length * step;
}

// start-menu entry: clear the old burst, then run it again
function startProjectBurst() {
	track('easter-egg', { egg: 'project-burst' });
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

/* ---------------- touch: single tap opens an icon ---------------- */
(function () {
	if (!window.matchMedia('(pointer: coarse)').matches) return;
	document.querySelectorAll('.icon').forEach(function (icon) {
		icon.addEventListener('click', function () {
			icon.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
		});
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
	// then About drops on top of them. Skipped for reduced-motion users and
	// narrow screens, where a wall of 600px windows is not fun, just broken.
	var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var wait = 250;
	if (!calm && window.innerWidth > 860) {
		wait = projectBurst() + 200;
	}
	setTimeout(startAbout, wait);
});
