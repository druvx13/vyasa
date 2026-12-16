// =========================================================================
// 1. Font Application Engine (Updated to honor CSS custom variables)
// =========================================================================
var setFont = function() {
    // Target dropdown elements
    var devEl = document.getElementById('SelectSansFont');
    var romEl = document.getElementById('SelectRomFont');
    
    // Target all content fields
    var devIn = document.getElementById("devin");
    var devOut = document.getElementById("devout");
    var romIn = document.getElementById("romin");
    var romOut = document.getElementById("romout");

    // Define mapping tables managing family ONLY (Sizes are handled by your CSS variables)
    var devFontMap = {
        "Sanskrit 2003":               { family: "'sanskrit_2003', serif" },
        "Shobhika":                    { family: "'shobhika', serif" },
        "Siddhanta":                   { family: "'siddhanta', serif" },
        "Chandas":                     { family: "'chandas', serif" },
        "Sanskrit 99 Unicode":         { family: "'sanskrit99_unicode', 'urw_palladio_itu', serif" },
        "Ancient Sanskrit 99 Unicode": { family: "'ancientsanskrit99_unicode', 'urw_palladio_itu', serif" },
        "Gudakesa 99 Unicode":         { family: "'gudakesa99_unicode', 'urw_palladio_itu', serif" },
        "Santipur 99 Unicode":         { family: "'santipur99_unicode', 'urw_palladio_itu', serif" }
    };

    var romFontMap = {
        "URW Palladio ITU":           { family: "'urw_palladio_itu', serif" },
        "Shobhika":                   { family: "'shobhika', serif" },
        "Siddhanta":                  { family: "'siddhanta', serif" },
        "Chandas":                    { family: "'chandas', serif" },
        "Sanskrit 99 Legacy":         { family: "'sanskrit99_legacy', 'urw_palladio_itu', serif" },
        "Ancient Sanskrit 99 Legacy": { family: "'ancientsanskrit99_legacy', 'urw_palladio_itu', serif" },
        "Gudakesa 99 Legacy":         { family: "'gudakesa99_legacy', 'urw_palladio_itu', serif" },
        "Santipur 99 Legacy":         { family: "'santipur99_legacy', 'urw_palladio_itu', serif" }
    };

    // Update Devanagari Font Styles
    if (devEl) {
        var devChoice = (devEl.selectedIndex === 0) ? devEl.options[1].value : devEl.value;
        if (devFontMap[devChoice]) {
            if (devIn)  devIn.style.fontFamily = devFontMap[devChoice].family;
            if (devOut) devOut.style.fontFamily = devFontMap[devChoice].family;
        }
    }

    // Update Roman Font Styles
    if (romEl) {
        var romChoice = (romEl.selectedIndex === 0) ? romEl.options[1].value : romEl.value;
        if (romFontMap[romChoice]) {
            if (romIn)  romIn.style.fontFamily = romFontMap[romChoice].family;
            if (romOut) romOut.style.fontFamily = romFontMap[romChoice].family;
        }
    }
};

// =========================================================================
// 2. Custom Select UI Logic (With Stacked Sub-label Layout)
// =========================================================================
var buildCustomSelects = function() {
    var existingSelected = document.querySelectorAll(".select-selected, .select-items");
    existingSelected.forEach(function(el) { el.remove(); });

    var x = document.getElementsByClassName("custom-select");
    var l = x.length;

    for (var i = 0; i < l; i++) {
      var selElmnt = x[i].getElementsByTagName("select")[0];
      var ll = selElmnt.length;
      var permanentLabel = selElmnt.options[0].innerHTML; 

      var a = document.createElement("DIV");
      a.setAttribute("class", "select-selected");
      
      if (selElmnt.selectedIndex > 0) {
          a.innerHTML = '<div style="display: flex; flex-direction: column; line-height: 1.2; padding: 2px 0;">' +
                          '<span style="font-size: 0.9em; color: #555;">' + permanentLabel + '</span>' +
                          '<span style="color: #A04000; font-weight: bold; font-size: 0.95em;">' + selElmnt.options[selElmnt.selectedIndex].innerHTML + '</span>' +
                        '</div>';
      } else {
          a.innerHTML = permanentLabel; 
      }
      
      x[i].appendChild(a);
      
      var b = document.createElement("DIV");
      b.setAttribute("class", "select-items select-hide");
      
      for (var j = 1; j < ll; j++) {
        if (selElmnt.options[j].disabled || selElmnt.options[j].style.display === 'none') {
            continue;
        }

        var c = document.createElement("DIV");
        c.innerHTML = selElmnt.options[j].innerHTML;
        if (j === selElmnt.selectedIndex) {
            c.setAttribute("class", "same-as-selected");
        }
        
        (function(label, currentSelectIndex) {
            c.addEventListener("click", function(e) {
                var s = this.parentNode.parentNode.getElementsByTagName("select")[0];
                var h = this.parentNode.previousSibling;
                
                for (var k = 0; k < s.length; k++) {
                  if (s.options[k].innerHTML == this.innerHTML) {
                    s.selectedIndex = k;
                    
                    h.innerHTML = '<div style="display: flex; flex-direction: column; line-height: 1.2; padding: 2px 0;">' +
                                    '<span style="font-size: 0.9em; color: #555;">' + label + '</span>' +
                                    '<span style="color: #A04000; font-weight: bold; font-size: 0.95em;">' + this.innerHTML + '</span>' +
                                  '</div>';
                    break;
                  }
                }
                h.click();
                setTimeout(function() {
                    var event = new Event('change', { bubbles: true });
                    s.dispatchEvent(event);
                }, 10); 
            });
        })(permanentLabel, j);
        
        b.appendChild(c);
      }
      x[i].appendChild(b);
      
      a.replaceWith(a.cloneNode(true));
      x[i].getElementsByClassName("select-selected")[0].addEventListener("click", function(e) {
        e.stopPropagation();
        closeAllSelect(this);
        this.nextSibling.classList.toggle("select-hide");
        this.classList.toggle("select-arrow-active");
      });
    }
};

function closeAllSelect(elmnt) {
  var x = document.getElementsByClassName("select-items");
  var y = document.getElementsByClassName("select-selected");
  var xl = x.length;
  var yl = y.length;
  var arrNo = [];
  for (var i = 0; i < yl; i++) {
    if (elmnt == y[i]) arrNo.push(i);
    else y[i].classList.remove("select-arrow-active");
  }
  for (var i = 0; i < xl; i++) {
    if (arrNo.indexOf(i) === -1) x[i].classList.add("select-hide");
  }
}
document.addEventListener("click", closeAllSelect);

// =========================================================================
// 3. Dynamic Filtering Core Engine
// =========================================================================
// =========================================================================
// 3. Dynamic Filtering Core Engine (Updated to default to Siddhanta for ISO)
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

    for (var i = 0; i < fontRomEl.length; i++) {
        var valRom = fontRomEl.options[i].value;
        if (legacy99Set[valRom]) {
            if (selectedScheme === "S99") {
                fontRomEl.options[i].disabled = false;
                fontRomEl.options[i].style.display = 'block';
            } else {
                fontRomEl.options[i].disabled = true;
                fontRomEl.options[i].style.display = 'none';
            }
        } else if (valRom === "URW Palladio ITU" || valRom === "Shobhika") {
            if (selectedScheme === "ISO") {
                fontRomEl.options[i].disabled = true;
                fontRomEl.options[i].style.display = 'none';
            } else {
                fontRomEl.options[i].disabled = false;
                fontRomEl.options[i].style.display = 'block';
            }
        }
    }

    if (selectedScheme === "ISO") {
        for (var j = 0; j < fontRomEl.length; j++) {
            if (fontRomEl.options[j].value === "Siddhanta") {
                fontRomEl.selectedIndex = j;
                break;
            }
        }
    } else if (selectedScheme === "S99") {
        if (!legacy99Set[fontRomEl.value]) {
            for (var j = 0; j < fontRomEl.length; j++) {
                if (fontRomEl.options[j].value === "Sanskrit 99 Legacy") {
                    fontRomEl.selectedIndex = j;
                    break;
                }
            }
        }
    } else if (legacy99Set[fontRomEl.value]) {
        for (var j = 0; j < fontRomEl.length; j++) {
            if (fontRomEl.options[j].value === "URW Palladio ITU") {
                fontRomEl.selectedIndex = j;
                break;
            }
        }
    }

    filterRomanFonts();
}
// =========================================================================
// 4. Global Listener & Transliteration Update Logic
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

    var devPlaceholder = '<div class="OutputPlaceholder">Devanagari will appear in this box when Roman Transliteration is typed or pasted in the box above.</div>';
    var romPlaceholder = '<div class="OutputPlaceholder">Roman will appear in this box when Devanagari is typed or pasted in the box above.</div>';

    if (romIn && romIn.value.trim() !== "") {
        if (typeof toDevanagari === "function") toDevanagari();
    } 
    else if (devOut) {
        if (!devOut.querySelector(".OutputPlaceholder")) {
            devOut.innerHTML = devPlaceholder;
        }
    }

    if (devIn && devIn.value.trim() !== "") {
        if (typeof toRoman === "function") toRoman(); 
    } 
    else if (romOut) {
        if (!romOut.querySelector(".OutputPlaceholder")) {
            romOut.innerHTML = romPlaceholder;
        }
    }
}

// Instantiate custom drop down views explicitly
buildCustomSelects();

// Bind handleAllUpdates event tracking uniformly to all matching select nodes
document.querySelectorAll('.custom-select select').forEach(function(select) {
    select.addEventListener('change', handleAllUpdates);
});

// Run immediate global pass on initial load execution
handleAllUpdates();