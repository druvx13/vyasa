document.addEventListener('DOMContentLoaded', function () {
    var live = document.getElementById('copy-status');
    var toast = document.getElementById('copy-toast');
    var toastTimer = null;

    function showFeedback(btn, text) {
        btn.classList.add('is-copied');
        setTimeout(function () {
            btn.classList.remove('is-copied');
        }, 500);

        if (live) {
            live.textContent = '';
            setTimeout(function () {
                live.textContent = 'Copied ' + text + ' to clipboard.';
            }, 20);
        }

        if (toast) {
            toast.textContent = 'Copied: ' + text;
            toast.classList.add('is-visible');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(function () {
                toast.classList.remove('is-visible');
            }, 1500);
        }
    }

    document.querySelectorAll('.cell-copy-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var textToCopy = btn.dataset.copy !== undefined ? btn.dataset.copy : btn.innerText.trim();
            if (!textToCopy) return;

            navigator.clipboard.writeText(textToCopy).then(function () {
                showFeedback(btn, textToCopy);
            }).catch(function (err) {
                console.error('Clipboard action failed', err);
            });
        });
    });
});
