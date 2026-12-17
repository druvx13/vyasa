/*jslint plusplus: true */

function fromUni(text) {
    "use strict";
    return text.replace(/\\u[\dA-F]{4}/gi, function (match) {
        return String.fromCharCode(parseInt(match.replace(/\\u/g, ''), 16));
    });
}

function toUni(input) {
    "use strict";
    var i, l, output = '';
    function pad_four(str) {
        while (str.length < 4) { str = '0' + str; }
        return str;
    }
    for (i = 0, l = input.length; i < l; i++) {
        output += '\\u' + pad_four(input.charCodeAt(i).toString(16));
    }
    return output;
}

function openTab(evt, direction) {
    "use strict";
    var i, tabcontent, tablinks, targetPanel, activeBtn;

    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].hidden = true;
    }

    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
        tablinks[i].setAttribute("aria-selected", "false");
        tablinks[i].setAttribute("tabindex", "-1");
    }

    targetPanel = document.getElementById(direction);
    if (targetPanel) {
        targetPanel.hidden = false;
    }

    activeBtn = (evt && evt.currentTarget) ? evt.currentTarget : document.querySelector('[aria-controls="' + direction + '"]');
    if (activeBtn) {
        activeBtn.classList.add("active");
        activeBtn.setAttribute("aria-selected", "true");
        activeBtn.setAttribute("tabindex", "0");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    var defaultBtn = document.getElementById("defaultOpen");
    if (defaultBtn) {
        defaultBtn.click();
    }

    document.querySelectorAll('[role="tablist"]').forEach(function (tablist) {
        var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
        tablist.addEventListener("keydown", function (e) {
            var idx = tabs.indexOf(document.activeElement);
            if (idx === -1) return;
            var nextIdx = -1;
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                nextIdx = (idx + 1) % tabs.length;
            } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                nextIdx = (idx - 1 + tabs.length) % tabs.length;
            } else if (e.key === "Home") {
                nextIdx = 0;
            } else if (e.key === "End") {
                nextIdx = tabs.length - 1;
            }
            if (nextIdx !== -1) {
                e.preventDefault();
                tabs[nextIdx].focus();
                tabs[nextIdx].click();
            }
        });
    });
});
