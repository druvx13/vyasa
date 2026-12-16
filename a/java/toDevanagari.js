/* ============================================================================
 * Vyasa Sanskrit Converter — Roman / Legacy 99 -> Unicode Devanagari
 * Schemes: IAST (Unicode + Vedic), ISO 15919:2001, Harvard-Kyoto (HK),
 *          ITRANS v5.30, and Sanskrit 99 (Legacy 8-bit Windows-1252).
 * ========================================================================== */
function toDevanagari() {
  "use strict";

  var inp = document.getElementById("romin").value;
  var transChoice = document.getElementById("SelectTranSchemeRom").value;
  var outEl = document.getElementById("devout");
  outEl.setAttribute("lang", "sa");

  if (transChoice === "S99") {
    outEl.textContent = (window.Sanskrit99 && typeof window.Sanskrit99.sanskrit99ToDeva === "function")
      ? window.Sanskrit99.sanskrit99ToDeva(inp)
      : inp;
    return;
  }

  function convertWithTables(text, vowels, consonants, marks, extraReplacements, opts) {
    var escaped = [];
    var rawText = text;
    if (opts && opts.preserveHash) {
      rawText = rawText.replace(/##([\s\S]*?)##/g, function (_, inner) {
        escaped.push(inner);
        return "\uE000" + (escaped.length - 1).toString(16).split("").map(function(c){return String.fromCharCode(0xE010 + parseInt(c, 16));}).join("") + "\uE001";
      });
    }
    var s = rawText.normalize("NFC");
    if (opts && opts.lowercase) {
      s = s.toLowerCase();
    }
    if (extraReplacements) {
      for (var r = 0; r < extraReplacements.length; r++) {
        s = s.replace(extraReplacements[r][0], extraReplacements[r][1]);
      }
    }

    var out = "";
    var i = 0;
    while (i < s.length) {
      // Check multi-codepoint vocalic overrides (e.g. ISO r̥, r̥̄, l̥, l̥̄) before single-letter consonants r/l
      if (opts && opts.vocalicFirst) {
        var vfMatch = null;
        for (var vfi = 0; vfi < opts.vocalicFirst.length; vfi++) {
          if (s.startsWith(opts.vocalicFirst[vfi][0], i)) {
            vfMatch = opts.vocalicFirst[vfi];
            break;
          }
        }
        if (vfMatch) {
          out += vfMatch[1];
          i += vfMatch[0].length;
          continue;
        }
      }

      // Check consonant (longest match)
      var cMatch = null;
      for (var ci = 0; ci < consonants.length; ci++) {
        var cKey = consonants[ci][0];
        if (s.startsWith(cKey, i)) {
          cMatch = consonants[ci];
          break;
        }
      }

      if (cMatch) {
        out += cMatch[1];
        i += cMatch[0].length;

        // Explicit virama in ITRANS (.h)
        if (opts && opts.explicitVirama && s.startsWith(opts.explicitVirama, i)) {
          out += "्";
          i += opts.explicitVirama.length;
          continue;
        }

        // Check following vowel
        var vAfter = null;
        for (var vi = 0; vi < vowels.length; vi++) {
          var vKey = vowels[vi][0];
          if (s.startsWith(vKey, i)) {
            vAfter = vowels[vi];
            break;
          }
        }
        if (vAfter) {
          out += vAfter[2];
          i += vAfter[0].length;
        } else {
          out += "्";
        }
        continue;
      }

      // Independent vowel (at any non-consonant position)
      var vMatch = null;
      for (var vj = 0; vj < vowels.length; vj++) {
        if (s.startsWith(vowels[vj][0], i)) {
          vMatch = vowels[vj];
          break;
        }
      }
      if (vMatch) {
        out += vMatch[1];
        i += vMatch[0].length;
        continue;
      }

      // Marks / punctuation
      var mMatch = null;
      for (var mi = 0; mi < marks.length; mi++) {
        if (s.startsWith(marks[mi][0], i)) {
          mMatch = marks[mi];
          break;
        }
      }
      if (mMatch) {
        out += mMatch[1];
        i += mMatch[0].length;
        continue;
      }

      var ch = s[i];
      if (ch >= "0" && ch <= "9") {
        out += String.fromCharCode(0x0966 + Number(ch));
      } else {
        out += ch;
      }
      i++;
    }

    // Reorder Vedic svaras after anusvara/visarga per Unicode Devanagari canonical order
    out = out
      .replace(/\u0951\u0902/g, "\u0902\u0951")
      .replace(/\u0951\u0903/g, "\u0903\u0951")
      .replace(/\u0952\u0902/g, "\u0902\u0952")
      .replace(/\u0952\u0903/g, "\u0903\u0952")
      .replace(/\u1cda\u0902/g, "\u0902\u1cda")
      .replace(/\u1cda\u0903/g, "\u0903\u1cda");

    if (escaped.length > 0) {
      out = out.replace(/\uE000([\uE010-\uE01F]+)\uE001/g, function (_, tok) {
        var hex = ""; for (var k = 0; k < tok.length; k++) hex += (tok.charCodeAt(k) - 0xE010).toString(16);
        return escaped[parseInt(hex, 16)];
      });
    }
    return out;
  }

  var result = "";

  if (transChoice === "HK") {
    // Harvard-Kyoto (latest standard + extended Vedic L)
    var hkVowels = [
      ["lRR", "ॡ", "ॣ"], ["lR", "ऌ", "ॢ"], ["RR", "ॠ", "ॄ"],
      ["ai", "ऐ", "ै"], ["au", "औ", "ौ"],
      ["A", "आ", "ा"], ["I", "ई", "ी"], ["U", "ऊ", "ू"], ["R", "ऋ", "ृ"],
      ["a", "अ", ""], ["i", "इ", "ि"], ["u", "उ", "ु"], ["e", "ए", "े"], ["o", "ओ", "ो"]
    ];
    var hkCons = [
      ["kh", "ख"], ["gh", "घ"], ["ch", "छ"], ["jh", "झ"],
      ["Th", "ठ"], ["Dh", "ढ"], ["th", "थ"], ["dh", "ध"], ["ph", "फ"], ["bh", "भ"],
      ["k", "क"], ["g", "ग"], ["G", "ङ"], ["c", "च"], ["j", "ज"], ["J", "ञ"],
      ["T", "ट"], ["D", "ड"], ["N", "ण"], ["t", "त"], ["d", "द"], ["n", "न"],
      ["p", "प"], ["b", "ब"], ["m", "म"], ["y", "य"], ["r", "र"], ["l", "ल"], ["L", "ळ"], ["v", "व"],
      ["z", "श"], ["S", "ष"], ["s", "स"], ["h", "ह"]
    ];
    var hkMarks = [
      ["||", "॥"], ["|", "।"], ["M", "ं"], ["H", "ः"], ["~", "ँ"], ["'", "ऽ"],
      ["\u030e", "᳚"], ["\u030d", "॑"], ["\u0331", "॒"]
    ];
    result = convertWithTables(inp, hkVowels, hkCons, hkMarks, [
      [/\bOM\b/g, "ॐ"]
    ], { lowercase: false, preserveHash: true });
  } else if (transChoice === "ITRANS") {
    // ITRANS v5.30 official standard
    var itxVowels = [
      ["RRI", "ॠ", "ॄ"], ["R^I", "ॠ", "ॄ"], ["RRi", "ऋ", "ृ"], ["R^i", "ऋ", "ृ"],
      ["LLI", "ॡ", "ॣ"], ["L^I", "ॡ", "ॣ"], ["LLi", "ऌ", "ॢ"], ["L^i", "ऌ", "ॢ"],
      ["aa", "आ", "ा"], ["ii", "ई", "ी"], ["ee", "ई", "ी"], ["uu", "ऊ", "ू"], ["oo", "ऊ", "ू"],
      ["ai", "ऐ", "ै"], ["au", "औ", "ौ"],
      ["e.c", "ऍ", "ॅ"], ["o.c", "ऑ", "ॉ"],
      ["A", "आ", "ा"], ["I", "ई", "ी"], ["U", "ऊ", "ू"], ["E", "ऍ", "ॅ"], ["O", "ऑ", "ॉ"],
      ["a", "अ", ""], ["i", "इ", "ि"], ["u", "उ", "ु"], ["e", "ए", "े"], ["o", "ओ", "ो"]
    ];
    var itxCons = [
      ["kSha", "क्ष"], ["kSh", "क्ष"], ["kS", "क्ष"], ["x", "क्ष"],
      ["j~n", "ज्ञ"], ["GY", "ज्ञ"], ["dny", "ज्ञ"],
      ["shh", "ष"], ["Sh", "ष"], ["sh", "श"], ["S", "श"],
      ["chh", "छ"], ["Ch", "छ"], ["ch", "च"], ["c", "च"],
      ["kh", "ख"], ["gh", "घ"], ["~N", "ङ"], ["N^", "ङ"],
      ["jh", "झ"], ["~n", "ञ"], ["JN", "ञ"],
      [".Dh", "ढ़"], [".D", "ड़"],
      ["Th", "ठ"], ["Dh", "ढ"], ["th", "थ"], ["dh", "ध"], ["ph", "फ"], ["bh", "भ"],
      ["ld", "ळ"], ["L", "ळ"],
      ["k", "क"], ["g", "ग"], ["j", "ज"], ["T", "ट"], ["D", "ड"], ["N", "ण"],
      ["t", "त"], ["d", "द"], ["n", "न"], ["p", "प"], ["b", "ब"], ["m", "म"],
      ["y", "य"], ["r", "र"], ["l", "ल"], ["v", "व"], ["w", "व"], ["s", "स"], ["h", "ह"],
      ["q", "क़"], ["K", "ख़"], ["G", "ग़"], ["z", "ज़"], ["f", "फ़"], ["Y", "य़"]
    ];
    var itxMarks = [
      ["||", "॥"], ["|", "।"], [".a", "ऽ"], [".N", "ँ"], [".m", "ं"], [".n", "ं"],
      ["M", "ं"], ["H", "ः"], [".c", "ॅ"], ["'", "॑"], ["_", "॒"]
    ];
    result = convertWithTables(inp, itxVowels, itxCons, itxMarks, [
      [/AUM|OM/g, "ॐ"], [/SRI/g, "श्री"]
    ], { lowercase: false, explicitVirama: ".h", preserveHash: true });
  } else if (transChoice === "ISO") {
    // ISO 15919:2001 official standard
    var isoVowels = [
      ["r\u0325\u0304", "ॠ", "ॄ"], ["r\u0304\u0325", "ॠ", "ॄ"], ["r\u0325", "ऋ", "ृ"],
      ["l\u0325\u0304", "ॡ", "ॣ"], ["l\u0304\u0325", "ॡ", "ॣ"], ["l\u0325", "ऌ", "ॢ"],
      ["ai", "ऐ", "ै"], ["au", "औ", "ौ"],
      ["ā", "आ", "ा"], ["ī", "ई", "ी"], ["ū", "ऊ", "ू"],
      ["ē", "ए", "े"], ["ō", "ओ", "ो"],
      ["ê", "ऍ", "ॅ"], ["ô", "ऑ", "ॉ"],
      ["a", "अ", ""], ["i", "इ", "ि"], ["u", "उ", "ु"], ["e", "ऎ", "ॆ"], ["o", "ऒ", "ॊ"]
    ];
    var isoCons = [
      ["k\u035fh", "ख़"], ["kh", "ख"], ["gh", "घ"], ["ch", "छ"], ["jh", "झ"],
      ["ṭh", "ठ"], ["ḍh", "ढ"], ["ṛh", "ढ़"], ["th", "थ"], ["dh", "ध"], ["ph", "फ"], ["bh", "भ"],
      ["k", "क"], ["g", "ग"], ["ṅ", "ङ"], ["c", "च"], ["j", "ज"], ["ñ", "ञ"],
      ["ṭ", "ट"], ["ḍ", "ड"], ["ṇ", "ण"], ["t", "त"], ["d", "द"], ["n", "न"],
      ["p", "प"], ["b", "ब"], ["m", "म"], ["y", "य"], ["r", "र"], ["l", "ल"], ["ḷ", "ळ"], ["v", "व"],
      ["ś", "श"], ["ṣ", "ष"], ["s", "स"], ["h", "ह"],
      ["q", "क़"], ["ġ", "ग़"], ["z", "ज़"], ["ṛ", "ड़"], ["f", "फ़"], ["ẏ", "य़"]
    ];
    var isoMarks = [
      ["||", "॥"], ["|", "।"], ["m\u0310", "ँ"], ["\u0310", "ँ"], ["\uf141", "ँ"],
      ["ṁ", "ं"], ["ṃ", "ं"], ["ḥ", "ः"],
      ["ʼ", "ऽ"], ["’", "ऽ"], ["'", "ऽ"],
      ["\u030e", "᳚"], ["\u030d", "॑"], ["\u0331", "॒"],
      [".", "॥"], [",", "।"]
    ];
    result = convertWithTables(inp, isoVowels, isoCons, isoMarks, null, {
      lowercase: true,
      preserveHash: true,
      vocalicFirst: [
        ["r\u0325\u0304", "ॠ"], ["r\u0304\u0325", "ॠ"], ["r\u0325", "ऋ"],
        ["l\u0325\u0304", "ॡ"], ["l\u0304\u0325", "ॡ"], ["l\u0325", "ऌ"]
      ]
    });
  } else {
    // IAST (standard + Vedic extensions)
    var iastVowels = [
      ["ai", "ऐ", "ै"], ["au", "औ", "ौ"],
      ["ā", "आ", "ा"], ["ī", "ई", "ी"], ["ū", "ऊ", "ू"],
      ["ṛ", "ऋ", "ृ"], ["ṝ", "ॠ", "ॄ"], ["ḷ", "ऌ", "ॢ"], ["ḹ", "ॡ", "ॣ"],
      ["a", "अ", ""], ["i", "इ", "ि"], ["u", "उ", "ु"], ["e", "ए", "े"], ["o", "ओ", "ो"]
    ];
    var iastCons = [
      ["kh", "ख"], ["gh", "घ"], ["ch", "छ"], ["jh", "झ"],
      ["ṭh", "ठ"], ["ḍh", "ढ"], ["th", "थ"], ["dh", "ध"], ["ph", "फ"], ["bh", "भ"],
      ["k", "क"], ["g", "ग"], ["ṅ", "ङ"], ["c", "च"], ["j", "ज"], ["ñ", "ञ"],
      ["ṭ", "ट"], ["ḍ", "ड"], ["ṇ", "ण"], ["t", "त"], ["d", "द"], ["n", "न"],
      ["p", "प"], ["b", "ब"], ["m", "म"], ["y", "य"], ["r", "र"], ["l", "ल"], ["ḻ", "ळ"], ["v", "व"],
      ["ś", "श"], ["ṣ", "ष"], ["s", "स"], ["h", "ह"]
    ];
    var iastMarks = [
      ["||", "॥"], ["|", "।"], ["m\u0310", "ँ"], ["\u0310", "ँ"], ["\uf141", "ँ"],
      ["ṃ", "ं"], ["ṁ", "ं"], ["ḥ", "ः"],
      ["ʼ", "ऽ"], ["’", "ऽ"], ["'", "ऽ"],
      ["\u030e", "᳚"], ["\u030d", "॑"], ["\u0331", "॒"],
      [".", "॥"], [",", "।"]
    ];
    result = convertWithTables(inp, iastVowels, iastCons, iastMarks, null, { lowercase: true, preserveHash: true });
  }

  outEl.textContent = result;
}

function toDevanagariUpdate() {
  "use strict";
  toDevanagari();
}
