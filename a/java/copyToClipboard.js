function announceStatus(message) {
    var live = document.getElementById('copy-status');
    if (live) {
        live.textContent = '';
        setTimeout(function () {
            live.textContent = message;
        }, 20);
    }
}

function flashButton(btn, label) {
    if (!btn) return;
    var originalText = btn.dataset.originalText || btn.innerText;
    btn.dataset.originalText = originalText;
    btn.innerText = label;
    btn.classList.add('is-copied');

    setTimeout(function () {
        btn.innerText = originalText;
        btn.classList.remove('is-copied');
    }, 2000);
}

function copyDevanagari() {
    var devBox = document.getElementById('devout');
    var btn = document.getElementById('copy-dev-btn');
    if (!devBox) return;

    var textToCopy = devBox.innerText.includes("appear in this box") ? "" : devBox.innerText;
    if (textToCopy.trim() === "") return;

    navigator.clipboard.writeText(textToCopy).then(function () {
        flashButton(btn, 'Copied');
        announceStatus('Devanāgarī output copied to clipboard.');
    });
}

function copyRoman() {
    var romBox = document.getElementById('romout');
    var btn = document.getElementById('copy-rom-btn');
    if (!romBox) return;

    var textToCopy = (romBox.dataset.rawText !== undefined)
        ? romBox.dataset.rawText
        : (romBox.innerText.includes("appear in this box") ? "" : romBox.innerText);
    if (textToCopy.trim() === "") return;

    navigator.clipboard.writeText(textToCopy).then(function () {
        flashButton(btn, 'Copied');
        announceStatus('Roman transliteration output copied to clipboard.');
    });
}

function clearDevanagari() {
    var romIn = document.getElementById('romin');
    var devOut = document.getElementById('devout');
    var btn = document.getElementById('clear-dev-btn');

    if (romIn) romIn.value = '';
    if (devOut) {
        devOut.innerHTML = '<div class="OutputPlaceholder">Devan\u0101gar\u012B will appear in this box when Roman transliteration is typed or pasted in the box above.</div>';
    }
    flashButton(btn, 'Deleted');
    announceStatus('Roman input and Devanāgarī output cleared.');
    if (romIn) romIn.focus();
}

function clearRoman() {
    var devIn = document.getElementById('devin');
    var romOut = document.getElementById('romout');
    var btn = document.getElementById('clear-rom-btn');

    if (devIn) devIn.value = '';
    if (romOut) {
        romOut.innerHTML = '<div class="OutputPlaceholder">Roman transliteration will appear in this box when Devan\u0101gar\u012B is typed or pasted in the box above.</div>';
        delete romOut.dataset.rawText;
    }
    flashButton(btn, 'Deleted');
    announceStatus('Devanāgarī input and Roman output cleared.');
    if (devIn) devIn.focus();
}