const intro = 'bounceInUp';
const outro = 'bounceOutRight';
let count = 0;
var winnum = 50;
var body = document.body;
let maxz = 50;
let removing = false;

// Window/shell sounds live in portfolio.js; the engine calls them only if present.
function playShellSound(name) {
	if (window.__quietShellSounds) return;
	if (typeof window.sfx === 'function') window.sfx(name);
}

// returns window element
// opts: title, body, width, height, className, closeDelay, canResize, max, maxheight, maxwidth
function createWindow(opts = {}) {
	var window_ = document.createElement('div');
	if (opts.className) {
		window_.className = opts.className;
	} else {
		window_.className = 'window animate__animated animate__' + intro;
	}

	var titlebar = window_.appendChild(document.createElement('div'));
	titlebar.className = 'title-bar';
	titlebar.addEventListener('dblclick', () => {
		umami.track('maximizeWindow');
		maximizeWindow(window_);
	});

	var titlebartext = titlebar.appendChild(document.createElement('div'));
	titlebartext.className = 'title-bar-text';
	if (opts.title) {
		titlebartext.textContent = opts.title;
	} else {
		titlebartext.textContent = 'Warning';
	}

	var titlebarcontrols = titlebar.appendChild(document.createElement('div'));
	var minbutton = titlebarcontrols.appendChild(document.createElement('button'));
	var maxbutton = titlebarcontrols.appendChild(document.createElement('button'));
	var closebutton = titlebarcontrols.appendChild(document.createElement('button'));
	titlebarcontrols.className = 'title-bar-controls';
	minbutton.ariaLabel = 'Minimize';
	maxbutton.ariaLabel = 'Maximize';
	closebutton.ariaLabel = 'Close';
	minbutton.onclick = function() {
		umami.track('minimizeWindow');
		minimizeWindow(window_);
	}
	maxbutton.onclick = function() {
		umami.track('maximizeWindow');
		maximizeWindow(window_);
	}
	if (opts.closeDelay != undefined) {
		closebutton.onclick = function() {
			removeWindow(window_, opts.closeDelay);
		}
	} else {
		closebutton.onclick = function() {
			removeWindow(window_);
		}
	}

	if (opts.body) {
		window_.appendChild(opts.body);
	} else {
		var simplebody = simplebody('This is a warning message.');
		window_.appendChild(simplebody);
	}

	// if (opts.canResize != false) {
	// 	var dragcorner = document.createElement('div');
	// 	dragcorner.className = 'drag-corner';
	// 	window_.children[1].appendChild(dragcorner);
	// 	handleResizing(dragcorner);
	// }
	if (opts.canResize != false) {
		const sides = [
			{ cls: 'r-n', cursor: 'n-resize' },
			{ cls: 'r-e', cursor: 'e-resize' },
			{ cls: 'r-s', cursor: 's-resize' },
			{ cls: 'r-w', cursor: 'w-resize' },
			{ cls: 'r-ne', cursor: 'ne-resize' },
			{ cls: 'r-nw', cursor: 'nw-resize' },
			{ cls: 'r-se', cursor: 'se-resize' },
			{ cls: 'r-sw', cursor: 'sw-resize' },
		];
		sides.forEach(({ cls, cursor }) => {
			const resizer = document.createElement('div');
			resizer.className = cls + ' resizer';
			resizer.style.cursor = cursor;
			window_.appendChild(resizer);
			handleEdgeResizing(resizer, cls);
		});
	}

    // if (opts.width == undefined || opts.maxwidth < opts.width) {
    //     opts.width = opts.maxwidth;
    // }
    // if (opts.height == undefined || opts.maxheight < opts.height) {
    //     opts.height = opts.maxheight;
    // }

	if (opts.width) {
		window_.style.width = opts.width + 'px';
	} else {
		window_.style.width = '250px';
	}
	if (opts.height) {
		window_.style.height = opts.height + 'px';
	}

    if (opts.maxwidth) {
        window_.style.maxWidth = opts.maxwidth + 'px';
    }
    if (opts.maxheight) {
        window_.style.maxHeight = opts.maxheight + 'px';
    }

	window_.dataset.minWidth = window_.style.width;
	window_.dataset.minHeight = window_.style.height;

	window_.style.margin = '32px';

	handleDragging(window_);

	if (opts.max)
		window_.dataset.max = true;

    if (opts.tag)
        window_.dataset.tag = opts.tag;

	return window_;
}


var cascadeX = 0;
var cascadeY = 0;
var stackLength = 0;
const cascadeOffsset = 15;
const maxCascade = 4;

function resetCascade() {
    stackLength = 0;
    cascadeX = 0;
    cascadeY = 0;
}

function addWindow(win, x = 0, y = 0, mx = 0, my = 0, randomize = true, cascade = false) {

	taskbar(win, 'add');

	body.appendChild(win);
	playShellSound('open');
	var winwidth = win.offsetWidth + parseInt(win.style.margin);
	var winheight = win.offsetHeight + parseInt(win.style.margin);

	if (mx == 0) {
		mx = window.innerWidth;
	}
	if (my == 0) {
		my = window.innerHeight;
	}
	mx -= winwidth + parseInt(win.style.margin) * 2;
	my -= winheight + 56 + parseInt(win.style.margin) * 2;
	if (mx < 0) {
		mx = 0;
	}
	if (my < 0) {
		my = 0;
	}

    if (cascade) {
        // console.log('cascade', stackLength, cascadeX, cascadeY, mx, my);
        if (stackLength >= maxCascade) {
            resetCascade();
        } else if (x - cascadeX + cascadeOffsset > mx || y - cascadeY + cascadeOffsset > my) {
            console.log(cascadeX, cascadeY, mx, my);
            resetCascade();
        }
    }

    if (randomize || (cascade && cascadeX == 0 && cascadeY == 0)) {

        x += Math.floor(Math.random() * mx);
        y += Math.floor(Math.random() * my);

        if (cascade) {
            cascadeX = x;
            cascadeY = y;
        }

    } else {

        // x = Math.min(x, mx);
        // y = Math.min(y, my);
        if (x > mx) {
            console.log('Adjusting x from', x, 'to', mx);
        }
        if (y > my) {
            console.log('Adjusting y from', y, 'to', my);
        }

    }

    if (cascade) {

        x = cascadeX;
        y = cascadeY;
        cascadeX += cascadeOffsset;
        cascadeY += cascadeOffsset;
        stackLength++;
    }


	win.style.zIndex = maxz++;
    console.log('Adding window at', x, y);
	win.style.left = x + 'px';
	win.style.top = y + 'px';

	if (win.dataset.max) {
		maximizeWindow(win);
	}

	setTimeout(() => {
		win.classList.remove('animate__' + intro);
	}, 1000);
}

function simplebody(text) {
	if (text == "") {
		text = 'This is a warning message.';
	}
	var windowbody = document.createElement('div');
	windowbody.className = 'window-body';
	windowbody.appendChild(document.createElement('p')).textContent = text;

	var okbutton = windowbody.appendChild(document.createElement('button'));
	okbutton.textContent = 'OK';
	okbutton.onclick = function() {
		randwin();
	}

	var cancelbutton = windowbody.appendChild(document.createElement('button'));
	cancelbutton.textContent = 'Cancel';
	cancelbutton.onclick = function() {
		removeWindow(windowbody.closest('.window'));
	}

	return windowbody;
}

function randwin() {
	var windowbody = simplebody('AAAAAAAAaaaaa');

	var div = createWindow({ body: windowbody });

	div.classList.add('randwin');

	div.onmouseover = function() {
		// closeCurrentWindow(div);
		div.onmouseover = null;
		count--;
		removeWindow(div);
	};

	addWindow(div, 0, 0);

	setTimeout(() => {
		div.classList.remove('animate__' + intro);
	}, 1000);
}

// Fancy window removal
function removeWindow(win, delay = 1000) {
	if (!win.classList.contains('randwin')) playShellSound('close');
	if (win.dataset.aniDelay) {
		delay = win.dataset.aniDelay;
	}
	win.classList.add('animate__' + outro);
	taskbar(win, 'remove');
	setTimeout(() => {
		win.remove();
	}, delay);
}

const winbarmap = new Map();
const openwins = document.querySelector('.open-windows');
const namemap = {
	'randwincontrol': '💥AAAAAAA',
	'customwincontrol': '📁NEW WINDOW',
	'customwin': '✅CUSTOM WINDOW',
};

const taskbarButtAnim = 'animate__headShake';

// handles taskbar to window interaction
function taskbar(win, action) {
	if (action == 'add') {
		var winname;
		for (var classname of win.classList) {
			if (classname in namemap) {
				var winname = namemap[classname];
				break;
			}
		}
		if (!winname) {
			var winname = win.querySelector('.title-bar-text').textContent;
		}
		var taskbarbutton = document.createElement('button');
		taskbarbutton.className = 'taskbar-button animate__animated';
		taskbarbutton.textContent = winname;
		taskbarbutton.onclick = function() {
			umami.track('taskbarButton');

			taskbarbutton.classList.add(taskbarButtAnim);
			setTimeout(() => {
				taskbarbutton.classList.remove(taskbarButtAnim)
			}, 500);

			if ((parseInt(win.style.zIndex) + 1) < maxz) {
				win.style.zIndex = maxz++;
			} else {
				minimizeWindow(win);
			}
		}

		winbarmap.set(win, taskbarbutton);
		openwins.appendChild(taskbarbutton);

		taskbarbutton.classList.add(taskbarButtAnim);
		setTimeout(() => {
			taskbarbutton.classList.remove(taskbarButtAnim)
		}, 500);

		return;
	} else if (action == 'remove') {
		if (winbarmap.has(win)) {
			winbarmap.get(win).remove();
			winbarmap.delete(win);
			return;
		}
	}
}

// handles minimizing windows
const minAnimation = 'animate__fadeOutDownBig';
const unminAnimation = 'animate__fadeInUpBig';
function minimizeWindow(win) {
	if (win.style.display == 'none') {
		playShellSound('restore');
		win.classList.add(unminAnimation);
		win.style.zIndex = maxz++;
		win.style.display = '';
		setTimeout(() => {
			win.classList.remove(unminAnimation);
		}, 500);
	} else {
		// win.classList.add('animate__bounceOutDown');
		playShellSound('min');
		win.classList.add(minAnimation)
		setTimeout(() => {
			win.style.display = 'none';
			win.classList.remove(minAnimation)
		}, 500);
	}
}

// handles maximizing windows
function maximizeWindow(win) {
	const maxWidthStr = 'calc(100% - 6px)';
	const maxHeightStr = 'calc(100% - 39px)';
	if (win.style.width == maxWidthStr) {
		playShellSound('restore');
		win.style.width = win.dataset.width;
		win.style.height = win.dataset.height;
		win.style.left = win.dataset.x;
		win.style.top = win.dataset.y;
		win.children[1].style.marginLeft = null;
	} else {
		playShellSound('max');
		win.dataset.width = win.style.width;
		win.dataset.height = win.style.height;
		win.dataset.x = win.style.left;
		win.dataset.y = win.style.top;
		win.style.top = '-' + win.style.margin;
		win.style.left = '-' + win.style.margin;
		win.style.width = maxWidthStr;
		win.style.height = maxHeightStr;
		win.children[1].style.marginLeft = '7px';
	}
}

// fill the screen with random windows
function fillRandWin() {
	umami.track('fillRandWin');
	if (removing) return;
	const interval = setInterval(() => {
		randwin();
		count++;
		if (count >= winnum) {
			clearInterval(interval);
		}
	}, 10);
};

// clear all random windows
// and hide control window
function clearWins(classname, except = 'norem') {
	if (removing) return;
	removing = true;
	count = 0;
	var targets = document.querySelectorAll('.' + classname);
	targets.forEach((target) => {
		if (target.classList.contains(except)) return;
		removeWindow(target);
	});
	removing = false;
}

function closeAll() {
	window.__quietShellSounds = true;
	clearWins('window');
	maxz = 50;
	setTimeout(function () { window.__quietShellSounds = false; }, 60);
}

// MOVEABLE WINDOWS

const allowedDragClasses = ['title-bar', 'title-bar-text', 'icon', 'iconimg', 'icontext'];

// the desktop icon currently under the cursor during an icon drag, ignoring
// the icon being dragged (so the bin cannot be dropped into itself)
function binDropTargetAt(x, y, exclude) {
	var bins = document.querySelectorAll('.icon[data-bin]');
	for (var i = 0; i < bins.length; i++) {
		var bin = bins[i];
		if (bin === exclude) continue;
		var r = bin.getBoundingClientRect();
		if (x >= r.left - 4 && x <= r.right + 4 && y >= r.top - 4 && y <= r.bottom + 4) {
			return bin;
		}
	}
	return null;
}

function handleDragging(item) {
	let offsetX, offsetY, isDragging = false;
	var isIcon = false;
	var iconUpdate = true;
	var dragMoved = false;
	var pressX = 0, pressY = 0;
	var homeLeft = '', homeTop = '';

	if (item.classList.contains('icon')) {
		isIcon = true;
		var lastX, lastY;
	}
	item.style.position = 'absolute';
	let marginLeft = parseInt(item.style.marginLeft.substring(0, item.style.marginLeft.length - 2));
	let marginTop = parseInt(item.style.marginTop.substring(0, item.style.marginTop.length - 2));
	item.addEventListener('mousedown', (e) => {
		if (e.button !== 0) return;
		item.style.zIndex = maxz++;
		if (e.target.classList.contains('title-bar-controls')) return;
		if (allowedDragClasses.some((classname) => e.target.classList.contains(classname))) {
			e.preventDefault();
			// let margin = parseInt(item.style.margin.substring(0, item.style.margin.length - 2));
			offsetX = e.clientX + marginLeft - item.getBoundingClientRect().left;
			offsetY = e.clientY + marginTop - item.getBoundingClientRect().top;
			isDragging = true;
			dragMoved = false;
			pressX = e.clientX;
			pressY = e.clientY;
			homeLeft = item.style.left;
			homeTop = item.style.top;
			// disable iframe pointer events
			document.querySelectorAll('iframe').forEach((iframe) => {
				iframe.style.pointerEvents = 'none';
			});
		}
	});
	document.addEventListener('mousemove', (e) => {
		if (isDragging) {
			if (Math.abs(e.clientX - pressX) > 3 || Math.abs(e.clientY - pressY) > 3) {
				dragMoved = true;
			}
			item.style.left = e.clientX - offsetX + 'px';
			item.style.top = e.clientY - offsetY + 'px';
			iconUpdate = true;
			if (isIcon && dragMoved) {
				var hot = binDropTargetAt(e.clientX, e.clientY, item);
				document.querySelectorAll('.icon[data-bin]').forEach((bin) => {
					bin.classList.toggle('bin-hot', bin === hot);
				});
			}
		}
	});
	document.addEventListener('mouseup', (e) => {
		var wasMoved = dragMoved;
		isDragging = false;
		dragMoved = false;
		document.querySelectorAll('.icon[data-bin].bin-hot').forEach((bin) => {
			bin.classList.remove('bin-hot');
		});
		// re-enable iframe pointer events
		document.querySelectorAll('iframe').forEach((iframe) => {
			iframe.style.pointerEvents = '';
		});
		// an icon dragged onto the bin is deleted, not snapped back
		if (isIcon && wasMoved) {
			var bin = binDropTargetAt(e.clientX, e.clientY, item);
			if (bin) {
				iconUpdate = false;
				document.dispatchEvent(new CustomEvent('desktop-icon-dropped-on-bin', {
					detail: { icon: item, bin: bin, left: homeLeft, top: homeTop }
				}));
				return;
			}
		}
		// snap icon to grid
		if (isIcon && iconUpdate) {
			const grid = 90;
			var x = Math.round(parseInt(item.style.left) / grid) * grid;
			var y = Math.round(parseInt(item.style.top) / grid) * grid;
			var good = true;
			document.querySelectorAll('.icon').forEach((icon) => {
				if (icon == item) return;
				var iconx = parseInt(icon.style.left) - 3;
				var icony = parseInt(icon.style.top);
				if (x == iconx && y == icony) {
					good = false;
					return;
				}
			});

			if (good || lastX == undefined) {
				item.style.left = (x + 3) + 'px';
				item.style.top = y + 'px';
				lastX = x + 3;
				lastY = y;
			} else {
				item.style.left = lastX + 'px';
				item.style.top = lastY + 'px';
			}
			iconUpdate = false;
		}
	});
}

let items = document.querySelectorAll('.mainwin .window');
items.forEach(handleDragging);

// ---------


function toggleStartmenu(forceClose = false) {
	var startmenu = document.querySelector('.startmenu');
	if (startmenu.style.display == 'block' || forceClose) {
		startmenu.classList.add('animate__slideOutDown');
		setTimeout(() => {
			startmenu.classList.remove('animate__slideOutDown');
			startmenu.style.display = 'none';
			startmenu.style.zIndex = 0;
		}, 200);
	} else {
		umami.track('startmenu');
		startmenu.classList.add('animate__slideInUp');
		startmenu.style.display = 'block';
		startmenu.style.zIndex = maxz++;
	}
}


function desktopSelectSquare() {
	var desktop = document.querySelector('.desktop');
	var selectedIcons = [];
	desktop.addEventListener('mousedown', (e) => {
		if (e.button !== 0) return;
        toggleStartmenu(true);
		selectedIcons = [];
		var icons = document.querySelectorAll('.icon');
		if (e.target.classList.contains('icon') || e.target.classList.contains('iconimg')) return;
		let x = e.clientX;
		let y = e.clientY;
		let square = document.createElement('div');
		square.className = 'square';
		square.style.left = x + 'px';
		square.style.top = y + 'px';
		desktop.appendChild(square);
		umami.track('desktopSelectSquare');

        // disable pointer events on windows
        document.querySelectorAll('.window').forEach((win) => {
            win.style.pointerEvents = 'none';
        });

		desktop.addEventListener('mousemove', (e) => {
			let width = e.clientX - x;
			let height = e.clientY - y;
			if (width < 0) {
				square.style.left = e.clientX + 'px';
				width = -width;
			}
			if (height < 0) {
				square.style.top = e.clientY + 'px';
				height = -height;
			}
			square.style.width = width + 'px';
			square.style.height = height + 'px';
			icons.forEach((icon) => {
				if (icon.style.display == 'none') return;
				if (icon.getBoundingClientRect().left < square.getBoundingClientRect().right &&
					icon.getBoundingClientRect().right > square.getBoundingClientRect().left &&
					icon.getBoundingClientRect().top < square.getBoundingClientRect().bottom &&
					icon.getBoundingClientRect().bottom > square.getBoundingClientRect().top) {
					icon.style.background = 'rgba(0, 0, 0, 0.1)';
                    icon.style.outline = '2px dotted rgba(0,0,0,0.3)';
					selectedIcons.push(icon);
				} else {
                    icon.style.outline = null;
					icon.style.background = null;
					selectedIcons = selectedIcons.filter((selectedIcon) => selectedIcon != icon);
				}
			});
		});
		desktop.addEventListener('mouseup', () => {
			square.remove();

            // re-enable pointer events on windows
            document.querySelectorAll('.window').forEach((win) => {
                win.style.pointerEvents = '';
            });

			desktop.removeEventListener('mousemove', () => { });
			desktop.removeEventListener('mouseup', () => { });
		});
	});
}
desktopSelectSquare();

function handleEdgeResizing(resizer, dir) {
	const item = resizer.closest('.window');
	let startX, startY, startWidth, startHeight, startLeft, startTop, maxLeft, maxTop;

	var minWidth, minHeight;
	setTimeout(() => {
		minWidth = item.dataset.minWidth ? parseInt(item.dataset.minWidth) : null;
		minHeight = item.dataset.minHeight ? parseInt(item.dataset.minHeight) : null;
		if (minWidth == null || minHeight == null) {
			minWidth = item.offsetWidth - 6;
			minHeight = item.offsetHeight - 6;
		}
	}, 1000);

	resizer.addEventListener('mousedown', e => {
		e.preventDefault();

		// disable iframe pointer events
		document.querySelectorAll('iframe').forEach((iframe) => {
			iframe.style.pointerEvents = 'none';
		});

		startX = e.clientX;
		startY = e.clientY;
		startWidth = parseInt(document.defaultView.getComputedStyle(item).width, 10);
		startHeight = parseInt(document.defaultView.getComputedStyle(item).height, 10);
		startLeft = parseInt(document.defaultView.getComputedStyle(item).left, 10);
		startTop = parseInt(document.defaultView.getComputedStyle(item).top, 10);

		marginLeft = parseInt(item.style.marginLeft.substring(0, item.style.marginLeft.length - 2));
		marginTop = parseInt(item.style.marginTop.substring(0, item.style.marginTop.length - 2));

		maxLeft = item.getBoundingClientRect().right - minWidth - marginLeft - 6;
		maxTop = item.getBoundingClientRect().bottom - minHeight - marginTop - 6;

		document.body.style.userSelect = "none";

		function doDrag(ev) {
			let dx = ev.clientX - startX;
			let dy = ev.clientY - startY;
			let newWidth, newHeight, newLeft, newTop;
			if (dir.includes('e')) {
				newWidth = startWidth + dx;
				if (minWidth && newWidth < minWidth) {
					newWidth = minWidth;
				}
				item.style.width = newWidth + 'px';
			}
			if (dir.includes('s')) {
				newHeight = startHeight + dy;
				if (minHeight && newHeight < minHeight) {
					newHeight = minHeight;
				}
				item.style.height = newHeight + 'px';
			}
			if (dir.includes('w')) {
				newWidth = startWidth - dx;
				newLeft = startLeft + dx;
				if (minWidth && newWidth < minWidth) {
					newWidth = minWidth;
					newLeft = maxLeft
				}
				item.style.width = newWidth + 'px';
				item.style.left = newLeft + 'px';
			}
			if (dir.includes('n')) {
				newHeight = startHeight - dy;
				newTop = startTop + dy;
				if (minHeight && newHeight < minHeight) {
					newHeight = minHeight;
					newTop = maxTop;
				}
				item.style.height = newHeight + 'px';
				item.style.top = newTop + 'px';
			}
		}
		function stopDrag() {

			// re-enable iframe pointer events
			document.querySelectorAll('iframe').forEach((iframe) => {
				iframe.style.pointerEvents = '';
			});

			document.removeEventListener('mousemove', doDrag);
			document.removeEventListener('mouseup', stopDrag);
			document.body.style.userSelect = "";
		}
		document.addEventListener('mousemove', doDrag);
		document.addEventListener('mouseup', stopDrag);
	});
}

// opts: title, max, canResize, width, height
function simpleIframe(src, opts = {}) {
	if (!opts.title) {
		opts.title = 'Iframe';
	}
	if (opts.max == undefined) {
		opts.max = false;
	}
	if (opts.canResize == undefined) {
		opts.canResize = true;
	}
	if (opts.width == undefined) {
		opts.width = window.innerWidth / 2;
	}
	if (opts.height == undefined) {
		opts.height = window.innerHeight / 2;
	}
	var windowbody = document.createElement('div');
	windowbody.className = 'window-body';
	var iframe = windowbody.appendChild(document.createElement('iframe'));
	iframe.src = src;
	var c = createWindow({
		body: windowbody,
		title: opts.title,
		width: opts.width,
		height: opts.height,
		className: 'window',
		closeDelay: 0,
		max: opts.max,
		canResize: opts.canResize
	});
	c.dataset.aniDelay = 1;

    // TODO: testing to get title from iframe
    iframe.onload = function() {
        const iframeTitle = iframe.contentDocument.title;
        console.log('Iframe title:', iframeTitle);
    };

	return c;
}

// desktop icons
// https://win98icons.alexmeub.com/ -> get /png/* -> put into /img/icon/
function createIcon(iconPth, title, onclick) {
	var icon = document.createElement('div');
	icon.className = 'icon';
	icon.addEventListener('dblclick', function() {
		// icon.style.background = 'rgba(0, 0, 0, 0.3)';
        icon.style.outline = '2px dotted rgba(0,0,0,0.3)';
		if (window.umami) umami.track(title);
		setTimeout(() => {
			onclick();
			// icon.style.background = null;
            icon.style.outline = null;
		}, 80);
	});
	icon.style.margin = '16px';

	var iconimg = document.createElement('img');
	if (iconPth == null)
		iconPth = 'windows_slanted-1.png';
	iconimg.src = 'img/icon/' + iconPth;
	iconimg.className = 'iconimg';
	iconimg.setAttribute('draggable', false);
	var icontext = document.createElement('p');
	icontext.className = 'icontext';
	icontext.textContent = title;
	icon.appendChild(iconimg);
	icon.appendChild(icontext);

	handleDragging(icon);

	return icon;
}

var iconx = 3;
var icony = 0;
function addIcon(icon) {
	icon.style.left = iconx + 'px';
	icon.style.top = icony + 'px';
	document.querySelector('.desktop').appendChild(icon);
	var iconheight = icon.offsetHeight;
    var taskbarHeight = document.querySelector('.taskbar').offsetHeight;
    var screenHeight = window.innerHeight - taskbarHeight;
    var maxHeight = screenHeight - (iconheight + 16)*2;
    icon.dataset.test = icony + ' ' + maxHeight;
	if (icony < maxHeight) {
		icony += iconheight + 16;
	} else {
		icony = 0;
		iconx += 90;
	}
}

// desktop icons live in portfolio.js

function doClock(clockdiv) {
    clockdiv.innerHTML = new Date().toLocaleTimeString();
    setInterval(() => {
        clockdiv.innerHTML = new Date().toLocaleTimeString();
    }, 1000);
}

doClock(document.querySelector('.clock'));
