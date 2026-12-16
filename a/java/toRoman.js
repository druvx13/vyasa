/* ============================================================================
 * Vyasa Sanskrit Converter — Unicode Devanagari -> Roman / Legacy 99
 * Schemes: IAST (Unicode + Vedic), ISO 15919:2001, Harvard-Kyoto (HK),
 *          ITRANS v5.30, and Sanskrit 99 (Legacy 8-bit Windows-1252).
 * ========================================================================== */
function toRoman() {
  "use strict";

  var inp = document.getElementById("devin").value;
  var transChoice = document.getElementById("SelectTranSchemeRom").value;
  var outEl = document.getElementById("romout");

  if (transChoice === "S99") {
    var s99 = (window.Sanskrit99 && typeof window.Sanskrit99.devaToSanskrit99 === "function")
      ? window.Sanskrit99.devaToSanskrit99(inp)
      : inp;
    outEl.dataset.rawText = s99;
    var escHtml = function (str) {
      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    };
    outEl.innerHTML = escHtml(s99).replace(/##([\s\S]*?)##/g, function (_, inner) {
      return '<span class="s99-latin">' + inner + '</span>';
    });
    return;
  }
  delete outEl.dataset.rawText;

  // Decompose precomposed nukta consonants so base + nukta are handled uniformly
  var NUKTA_DECOMP = {
    "\u0958": "क़", "\u0959": "ख़", "\u095a": "ग़", "\u095b": "ज़",
    "\u095c": "ड़", "\u095d": "ढ़", "\u095e": "फ़", "\u095f": "य़"
  };

  function buildScheme(scheme) {
    var isISO = scheme === "ISO";
    var isHK = scheme === "HK";
    var isITX = scheme === "ITRANS";

    var cons = {
      "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": isHK ? "G" : (isITX ? "~N" : "ṅ"),
      "च": isITX ? "ch" : "c", "छ": isITX ? "Ch" : "ch", "ज": "j", "झ": "jh", "ञ": isHK ? "J" : (isITX ? "~n" : "ñ"),
      "ट": isHK || isITX ? "T" : "ṭ", "ठ": isHK || isITX ? "Th" : "ṭh",
      "ड": isHK || isITX ? "D" : "ḍ", "ढ": isHK || isITX ? "Dh" : "ḍh",
      "ण": isHK || isITX ? "N" : "ṇ",
      "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n",
      "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m",
      "य": "y", "र": "r", "ल": "l", "व": "v",
      "ळ": isISO ? "ḷ" : (isHK || isITX ? "L" : "ḻ"),
      "श": isHK ? "z" : (isITX ? "sh" : "ś"),
      "ष": isHK ? "S" : (isITX ? "Sh" : "ṣ"),
      "स": "s", "ह": "h"
    };

    var nuktaCons = isISO ? {
      "क": "q", "ख": "k\u035fh", "ग": "ġ", "ज": "z", "ड": "ṛ", "ढ": "ṛh", "फ": "f", "य": "ẏ"
    } : (isITX ? {
      "क": "q", "ख": "K", "ग": "G", "ज": "z", "ड": ".D", "ढ": ".Dh", "फ": "f", "य": "Y"
    } : {});

    var indep = {
      "अ": "a", "आ": isHK || isITX ? "A" : "ā",
      "इ": "i", "ई": isHK || isITX ? "I" : "ī",
      "उ": "u", "ऊ": isHK || isITX ? "U" : "ū",
      "ऋ": isISO ? "r\u0325" : (isHK ? "R" : (isITX ? "RRi" : "ṛ")),
      "ॠ": isISO ? "r\u0325\u0304" : (isHK ? "RR" : (isITX ? "RRI" : "ṝ")),
      "ऌ": isISO ? "l\u0325" : (isHK ? "lR" : (isITX ? "LLi" : "ḷ")),
      "ॡ": isISO ? "l\u0325\u0304" : (isHK ? "lRR" : (isITX ? "LLI" : "ḹ")),
      "ऎ": "e", "ए": isISO ? "ē" : "e", "ऐ": "ai", "ऍ": isISO ? "ê" : (isITX ? "E" : "ê"),
      "ऒ": "o", "ओ": isISO ? "ō" : "o", "औ": "au", "ऑ": isISO ? "ô" : (isITX ? "O" : "ô")
    };

    var matras = {
      "ा": indep["आ"], "ि": indep["इ"], "ी": indep["ई"],
      "ु": indep["उ"], "ू": indep["ऊ"],
      "ृ": indep["ऋ"], "ॄ": indep["ॠ"], "ॢ": indep["ऌ"], "ॣ": indep["ॡ"],
      "ॆ": "e", "े": indep["ए"], "ै": "ai", "ॅ": isISO ? "ê" : (isITX ? ".c" : "ê"),
      "ॊ": "o", "ो": indep["ओ"], "ौ": "au", "ॉ": isISO ? "ô" : (isITX ? "o.c" : "ô")
    };

    var marks = {
      "ॐ": isITX ? "AUM" : (isHK ? "OM" : (isISO ? "ōṁ" : "oṃ")),
      "ं": isISO ? "ṁ" : (isHK || isITX ? "M" : "ṃ"),
      "ः": isHK || isITX ? "H" : "ḥ",
      "ँ": isISO ? "m\u0310" : (isHK ? "~" : (isITX ? ".N" : "m\u0310")),
      "ꣳ": isISO ? "m\u0310" : "m\u0310",
      "ऽ": isHK ? "'" : (isITX ? ".a" : "ʼ"),
      "ॽ": "'",
      "।": "|",
      "॥": "||",
      "॑": isITX ? "'" : "\u030d",
      "॒": isITX ? "_" : "\u0331",
      "᳚": "\u030e"
    };

    return { cons: cons, nuktaCons: nuktaCons, indep: indep, matras: matras, marks: marks };
  }

  var cfg = buildScheme(transChoice);
  var s = "";
  for (var k = 0; k < inp.length; k++) {
    s += NUKTA_DECOMP[inp[k]] || inp[k];
  }

  var out = "";
  var i = 0;
  while (i < s.length) {
    var ch = s[i];

    if (cfg.cons[ch]) {
      var base = cfg.cons[ch];
      i++;
      if (i < s.length && s[i] === "़") {
        if (cfg.nuktaCons[ch]) base = cfg.nuktaCons[ch];
        i++;
      }
      if (i < s.length && s[i] === "्") {
        out += base;
        i++;
      } else if (i < s.length && cfg.matras[s[i]]) {
        out += base + cfg.matras[s[i]];
        i++;
      } else {
        out += base + "a";
      }
      continue;
    }

    if (cfg.indep[ch]) {
      out += cfg.indep[ch];
      i++;
      continue;
    }

    if (cfg.marks[ch]) {
      out += cfg.marks[ch];
      i++;
      continue;
    }

    if (ch >= "०" && ch <= "९") {
      out += String(ch.charCodeAt(0) - 0x0966);
      i++;
      continue;
    }

    out += ch;
    i++;
  }

  // Reorder svara before anusvara/visarga for Roman display consistency
  out = out
    .replace(/(ṁ|ṃ|ḥ|M|H)(\u030d|\u0331|\u030e)/g, "$2$1");

  outEl.textContent = out;
}
