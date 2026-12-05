/* =========================================================
   Peter Saburov — portfolio content for web98
   All windows are built with the existing createWindow /
   addWindow / addIcon engine in script.js.
   ========================================================= */

const GH = 'https://github.com/zigzag1001';
const LI = 'https://linkedin.com/in/petersab';
const SITE = 'https://z.001201.xyz';

/* ---------------- content ---------------- */

const PROJECTS = [
	{
		key: 'llm',
		name: 'LLM-to-TTS',
		icon: 'media_player_stream_sun4.png',
		tagline: 'Local voice-to-voice conversation, about two seconds end to end.',
		stack: ['Python', 'llama.cpp', 'Whisper', 'Coqui TTS', 'CUDA'],
		year: '2022–2024',
		image: 'img/projects/llm.jpg',
		caption: 'Model load times and a live Discord voice session',
		blurb: 'Speak into a Discord voice channel, hear a local model answer back in its own voice. Whisper transcribes, llama.cpp generates, Coqui speaks — no cloud, no API keys, no audio leaving the machine.',
		hard: 'Latency was the entire problem. Chaining the stages naively gave about nine seconds of silence. Splitting capture, transcription, generation and synthesis into separate async stages — and starting playback on the first generated sentence — brought it under two.',
		source: 'https://github.com/zigzag1001/LLM-to-TTS',
		live: null,
		w: 600,
		h: 620
	},
	{
		key: 'poggers',
		name: 'PoggersBotV2',
		icon: 'cd_audio_cd-0.png',
		tagline: 'A Discord music bot with a real browser control surface.',
		stack: ['Flask', 'SQLite', 'Discord.py', 'yt-dlp', 'Docker'],
		year: '2020–2024',
		image: 'img/projects/poggers.jpg',
		caption: 'The web queue: drag to sort, skip, shuffle, loop',
		blurb: 'Search YouTube and SoundCloud, queue playlists, control playback from a browser. Multi-server, multi-user, self-hosted on my own hardware and running for four years.',
		hard: 'It started as a single script and grew a Flask API, a SQLite layer, an async audio pipeline, a web control surface and a Docker Compose deployment. Caching cut perceived load times by roughly 70%.',
		source: 'https://github.com/zigzag1001/poggersbotv2',
		live: null,
		w: 600,
		h: 620
	},
	{
		key: 'pixelsort',
		name: 'pixel-sort-rs',
		icon: 'defragment-0.png',
		tagline: 'Pixel sorting in Rust, compiled to WebAssembly.',
		stack: ['Rust', 'wasm-pack', 'JavaScript'],
		year: '2023',
		image: 'img/projects/pixel-sort.jpg',
		caption: 'Threshold histogram, 0–360° angle dial, client-side',
		blurb: 'An image processor that runs at near-native speed in the browser. Any sorting angle from 0 to 360 degrees, a live luminance histogram, and images that never leave your machine.',
		hard: 'The work was at the WASM boundary: moving pixel buffers across it without copying them twice, and keeping the filters interactive while the sort runs.',
		source: 'https://github.com/zigzag1001/pixel-sort-rs',
		live: null,
		w: 600,
		h: 620
	},
	{
		key: 'web98',
		name: 'web98',
		icon: 'windows-0.png',
		tagline: 'This site. A Windows 98 desktop in a browser tab.',
		stack: ['JavaScript', 'CSS', '98.css'],
		year: '2024–',
		image: 'img/projects/web98.jpg',
		caption: 'Window manager, taskbar, draggable windows',
		blurb: 'A desktop environment rebuilt in the browser: window manager, taskbar, drag and focus, resizable windows, and small apps running client-side. You are looking at it.',
		hard: 'The joke is the exercise. Rebuilding a 1998 window manager forces you through focus, stacking order, pointer capture, drag maths and per-window state — the problems a modern UI framework hides from you.',
		source: 'https://github.com/zigzag1001/web98',
		live: SITE,
		w: 600,
		h: 600
	},
	{
		key: 'pixelwind',
		name: 'pixelWind',
		icon: 'camera_vid-0.png',
		tagline: 'The same pixel-sort effect, for video, written in C.',
		stack: ['C', 'WebAssembly'],
		year: '2023',
		image: null,
		blurb: 'A tool for applying pixel-sorting-style effects to images and video. Doing the same idea twice in two languages was the point: the Rust version taught me the WASM boundary, the C version taught me how much of the cost is memory layout.',
		hard: 'Frame buffers, stride arithmetic and a lot of copying.',
		source: 'https://github.com/zigzag1001/pixelWind/tree/wasm',
		live: null,
		w: 520,
		h: 460
	},
	{
		key: 'vps',
		name: 'Self-hosted server',
		icon: 'computer_explorer_cool-0.png',
		tagline: 'RHEL on arm64, running real services since 2022.',
		stack: ['RHEL', 'Docker', 'Nginx', 'Fail2Ban', 'systemd'],
		year: '2022–',
		image: 'img/projects/nokia-racks.jpg',
		caption: 'Where the habit came from: gear I got to touch at Nokia',
		blurb: 'A hardened VPS hosting my site, a Pi-hole and media tooling. Key-only SSH, Fail2Ban, an Nginx reverse proxy on non-standard ports, TLS, and Docker services I actually maintain.',
		hard: 'RHEL on arm64 means half the tutorials do not apply and most prebuilt binaries do not exist. Every service was built from source or rebuilt for the architecture. It has been broken and rebuilt more than once — that is the point.',
		source: null,
		live: SITE,
		w: 560,
		h: 560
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
		return '<a href="' + l.url + '" target="_blank" rel="noopener"><button>' + l.label + '</button></a>';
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
		'    <p class="pf-role dim">Available May 2027 · open to relocating</p>' +
		'  </div>' +
		'</div>' +
		'<fieldset><legend>What I do</legend>' +
		'  <p class="lede">I build tools that make messy systems legible — log parsers, Linux infrastructure, and local AI pipelines that have to run on real hardware.</p>' +
		'  <p>Nine months at Nokia turning optical transport logs into records, which cut a root-cause workflow by 60%. Four years running a hardened RHEL / arm64 server. A voice-to-voice LLM pipeline with about two seconds of latency.</p>' +
		'</fieldset>' +
		'<fieldset><legend>Looking for</legend>' +
		'  <ul class="tight">' +
		'    <li><b>Telemetry &amp; log tooling</b> — parsers, pipelines, dashboards that shorten time-to-answer</li>' +
		'    <li><b>Platform &amp; infrastructure</b> — small team, wide ownership, Linux end to end</li>' +
		'    <li><b>Applied AI integration</b> — shipping local models inside real products</li>' +
		'  </ul>' +
		'</fieldset>' +
		linkRow([{ label: 'GitHub', url: GH }, { label: 'LinkedIn', url: LI }, { label: 'Website', url: SITE }]) +
		'<p class="fine">Tip: double-click a desktop icon. Every window drags, resizes and minimizes.</p>';

	return createWindow({ title: 'About Me', width: 560, height: 466, body: wbody(html, 'pad') });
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
		'<p class="lede">Six things I built because they were one step away from something that annoyed me.</p>' +
		'<div class="sunken-panel list"><table class="filelist">' +
		'  <thead><tr><th>Name</th><th>Stack</th><th>Year</th></tr></thead>' +
		'  <tbody>' + rows + '</tbody>' +
		'</table></div>' +
		'<div class="row-buttons">' +
		'  <button id="pf-open">Open</button>' +
		'  <span class="fine">.. double-click a row</span>' +
		'</div>';

	var win = createWindow({ title: 'Projects', width: 620, height: 312, body: wbody(html, 'pad') });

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
		'<fieldset><legend>The hard part</legend><p>' + p.hard + '</p></fieldset>' +
		'<p class="stack">' + p.stack.map(function (s) {
			return '<span class="chip">' + s + '</span>';
		}).join('') + '</p>' +
		linkRow([
			{ label: 'Source', url: p.source, show: !!p.source },
			{ label: 'Live demo', url: p.live, show: !!p.live }
		].filter(function (l) { return l.show; })) +
		'<p class="fine">' + p.tagline + '</p>';

	var h = p.image ? p.h : 300;
	return createWindow({ title: p.name, width: p.w, height: h, body: wbody(html, 'pad') });
}

function openProject(key) {
	var p = PROJECTS.filter(function (x) { return x.key === key; })[0];
	if (!p) return;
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
		'    <img class="xp-photo" src="img/projects/nokia-me.jpg" alt="Peter Saburov outside Nokia Bell Labs">' +
		'    <p>Optical transport gear emits enormous, inconsistently formatted log dumps. Engineers were reading them by hand to find the node that broke first.</p>' +
		'    <ul class="tight">' +
		'      <li>Designed Python and regex parsers that extract telemetry from complex vendor log files.</li>' +
		'      <li>Automated the repetitive extraction work, a <b>60% increase in workflow efficiency</b> for the team.</li>' +
		'      <li>Built analysis tooling in Pandas and SQL over the extracted records.</li>' +
		'    </ul>' +
		'    <p class="fine">The win was not a feature. It was shrinking the time between “something broke” and “we know where”.</p>' +
		'  </div>' +
		'</div>' +
		'<div class="xp">' +
		'  <div class="xp-when">Jan 2022 – present</div>' +
		'  <div class="xp-what">' +
		'    <h2>Self-hosted infrastructure</h2>' +
		'    <p class="pf-role">Oracle Cloud · RHEL · arm64</p>' +
		'    <p>A hardened VPS running real services: Fail2Ban, key-only SSH, an Nginx reverse proxy on non-standard ports, TLS, and Docker deployments. Personal site and domain host.</p>' +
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
		'    <p>Data Structures &amp; Algorithms, Database Design, Principles of Operating Systems, Programming Language Concepts, Internet Applications. ACM member.</p>' +
		'  </div>' +
		'</div>';

	return createWindow({ title: 'Experience', width: 620, height: 545, body: wbody(html, 'pad') });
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

	var win = createWindow({ title: 'Résumé', width: 620, height: 620, body: wbody(html, 'pad scroll') });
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

	return createWindow({ title: 'skills.txt - Notepad', width: 560, height: 360, body: wbody(html, 'pad') });
}

/* ---------------- contact ---------------- */

function contactWindow() {
	var html = '' +
		'<p class="lede">Looking for a Summer 2027 co-op or new-grad role on a team that owns its systems end to end. Available from May 2027.</p>' +
		'<div class="contact">' +
		'  <div class="contact-links">' +
		'    <a href="' + GH + '" target="_blank" rel="noopener"><button class="wide">GitHub — zigzag1001</button></a>' +
		'    <a href="' + LI + '" target="_blank" rel="noopener"><button class="wide">LinkedIn — in/petersab</button></a>' +
		'    <a href="' + SITE + '" target="_blank" rel="noopener"><button class="wide">Website — z.001201.xyz</button></a>' +
		'  </div>' +
		'  <div class="contact-qr">' +
		'    <img src="img/projects/qr.png" alt="QR code for z.001201.xyz">' +
		'    <p class="fine">scan for the site</p>' +
		'  </div>' +
		'</div>' +
		'<p class="fine">Best reached through LinkedIn. Résumés on request. Open to relocating — available May 2027.</p>';

	return createWindow({ title: 'Contact', width: 480, height: 278, body: wbody(html, 'pad') });
}

/* ---------------- launchers ---------------- */

function startAbout() { openTagged('about', aboutWindow); }
function startProjects() { openTagged('projects', projectsWindow, 24, 14); }
function startExperience() { openTagged('experience', experienceWindow, 12, 6); }
function startResume() { openTagged('resume', resumeWindow, 30, 18); }
function startSkills() { openTagged('skills', skillsWindow, 40, 30); }
function startContact() { openTagged('contact', contactWindow, -20, 10); }
function startLink(url) { window.open(url, '_blank', 'noopener'); }

/* ---------------- desktop icons ---------------- */

addIcon(createIcon('computer_explorer_cool-0.png', 'My Computer', startSkills));
addIcon(createIcon('address_book_user.png', 'About Me', startAbout));
addIcon(createIcon('directory_folder_options-0.png', 'Projects', startProjects));
addIcon(createIcon('briefcase-0.png', 'Experience', startExperience));
addIcon(createIcon('notepad_file-0.png', 'Résumé', startResume));
addIcon(createIcon('address_book-0.png', 'Contact', startContact));
addIcon(createIcon('entire_network_globe-0.png', 'GitHub', function () { startLink(GH); }));
addIcon(createIcon('msg_error-0.png', 'Close All', closeAll));

/* ---------------- touch: single tap opens an icon ---------------- */
(function () {
	if (!window.matchMedia('(pointer: coarse)').matches) return;
	document.querySelectorAll('.icon').forEach(function (icon) {
		icon.addEventListener('click', function () {
			icon.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
		});
	});
})();

/* ---------------- startup ---------------- */

window.addEventListener('load', function () {
	var query = new URLSearchParams(window.location.search);

	// ?blank keeps the desktop empty (handy for screenshots / embedding)
	if (query.has('blank')) return;

	// open About slightly after the shell renders so the animation is visible
	setTimeout(function () {
		startAbout();
	}, 250);
});
