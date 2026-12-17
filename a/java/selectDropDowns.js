// =========================================================================
// 1. Font Application Engine (Native Accessible Selects)
// =========================================================================
var setFont = function () {
    var devEl = document.getElementById('SelectSansFont');
    var romEl = document.getElementById('SelectRomFont');

    var devIn = document.getElementById("devin");
    var devOut = document.getElementById("devout");
    var romIn = document.getElementById("romin");
    var romOut = document.getElementById("romout");

    var devFontMap = {
        "Sanskrit 2003":               { family: "'sanskrit_2003', serif" },
        "Shobhika":                    { family: "'shobhika', serif" },
        "Siddhanta":                   { family: "'siddhanta', serif" },
        "Chandas":                     { family: "'chandas', serif" },
        "Sanskrit 99 Unicode":         { family: "'sanskrit99_unicode', 'EB Garamond', 'urw_palladio_itu', serif" },
        "Ancient Sanskrit 99 Unicode": { family: "'ancientsanskrit99_unicode', 'EB Garamond', 'urw_palladio_itu', serif" },
        "Gudakesa 99 Unicode":         { family: "'gudakesa99_unicode', 'EB Garamond', 'urw_palladio_itu', serif" },
        "Santipur 99 Unicode":         { family: "'santipur99_unicode', 'EB Garamond', 'urw_palladio_itu', serif" }
    };

    var romFontMap = {
        "EB Garamond":                { family: "'EB Garamond', serif" },
        "URW Palladio ITU":           { family: "'urw_palladio_itu', serif" },
        "Shobhika":                   { family: "'shobhika', serif" },
        "Siddhanta":                  { family: "'siddhanta', serif" },
        "Chandas":                    { family: "'chandas', serif" },
        "Sanskrit 99 Legacy":         { family: "'sanskrit99_legacy', 'EB Garamond', 'urw_palladio_itu', serif" },
        "Ancient Sanskrit 99 Legacy": { family: "'ancientsanskrit99_legacy', 'EB Garamond', 'urw_palladio_itu', serif" },
        "Gudakesa 99 Legacy":         { family: "'gudakesa99_legacy', 'EB Garamond', 'urw_palladio_itu', serif" },
        "Santipur 99 Legacy":         { family: "'santipur99_legacy', 'EB Garamond', 'urw_palladio_itu', serif" }
    };

    if (devEl && devFontMap[devEl.value]) {
        if (devIn)  devIn.style.fontFamily = devFontMap[devEl.value].family;
        if (devOut) devOut.style.fontFamily = devFontMap[devEl.value].family;
    }

    if (romEl && romFontMap[romEl.value]) {
        if (romIn)  romIn.style.fontFamily = romFontMap[romEl.value].family;
        if (romOut) romOut.style.fontFamily = romFontMap[romEl.value].family;
    }
};

// =========================================================================
// 2. Dynamic Filtering Core Engine (No recursive loop)
// =========================================================================
function filterRomanFonts() {
    var schemeEl = document.getElementById('SelectTranSchemeRom');
    var fontRomEl = document.getElementById('SelectRomFont');
    if (!schemeEl || !fontRomEl) return;

    var selectedScheme = schemeEl.value;
    var legacy99Set = {
        "Sanskrit 99 Legacy": true,
        "Ancient Sanskrit 99 Legacy": true,
        "Gudakesa 99 Legacy": true,
        "Santipur 99 Legacy": true
    };

    for (var i = 0; i < fontRomEl.options.length; i++) {
        var opt = fontRomEl.options[i];
        var valRom = opt.value;
        if (legacy99Set[valRom]) {
            opt.disabled = (selectedScheme !== "S99");
            opt.hidden = (selectedScheme !== "S99");
        } else if (valRom === "URW Palladio ITU" || valRom === "Shobhika") {
            opt.disabled = (selectedScheme === "ISO");
            opt.hidden = (selectedScheme === "ISO");
        } else {
            opt.disabled = false;
            opt.hidden = false;
        }
    }

    if (selectedScheme === "ISO") {
        fontRomEl.value = "Siddhanta";
    } else if (selectedScheme === "S99") {
        if (!legacy99Set[fontRomEl.value]) {
            fontRomEl.value = "Sanskrit 99 Legacy";
        }
    } else if (legacy99Set[fontRomEl.value]) {
        fontRomEl.value = "EB Garamond";
    }
}

// =========================================================================
// 3. Global Listener & Transliteration Update Logic
// =========================================================================
function handleAllUpdates(e) {
    if (e && e.target && e.target.id === 'SelectTranSchemeRom') {
        filterRomanFonts();
    }

    setFont();

    var romIn = document.getElementById("romin");
    var devIn = document.getElementById("devin");
    var devOut = document.getElementById("devout");
    var romOut = document.getElementById("romout");

    var devPlaceholder = '<div class="OutputPlaceholder">Devanāgarī will appear in this box when Roman transliteration is typed or pasted in the box above.</div>';
    var romPlaceholder = '<div class="OutputPlaceholder">Roman transliteration will appear in this box when Devanāgarī is typed or pasted in the box above.</div>';

    if (romIn && romIn.value.trim() !== "") {
        if (typeof toDevanagari === "function") toDevanagari();
    } else if (devOut && !devOut.querySelector(".OutputPlaceholder")) {
        devOut.innerHTML = devPlaceholder;
    }

    if (devIn && devIn.value.trim() !== "") {
        if (typeof toRoman === "function") toRoman();
    } else if (romOut && !romOut.querySelector(".OutputPlaceholder")) {
        romOut.innerHTML = romPlaceholder;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    filterRomanFonts();

    document.querySelectorAll('.settings-sidebar select').forEach(function (select) {
        select.addEventListener('change', handleAllUpdates);
    });

    handleAllUpdates();
});