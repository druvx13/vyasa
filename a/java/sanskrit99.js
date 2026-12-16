/* Sanskrit 99 Legacy 8-bit <-> Unicode Devanagari Engine
 * Verified against Itranslator 99 DLLs (Devanagari.dll, IPlacing.dll, Ligature.dll)
 */
(function (global) {
  "use strict";
  const CP1252 = {"32": " ", "33": "!", "34": "\"", "35": "#", "36": "$", "37": "%", "38": "&", "39": "'", "40": "(", "41": ")", "42": "*", "43": "+", "44": ",", "45": "-", "46": ".", "47": "/", "48": "0", "49": "1", "50": "2", "51": "3", "52": "4", "53": "5", "54": "6", "55": "7", "56": "8", "57": "9", "58": ":", "59": ";", "60": "<", "61": "=", "62": ">", "63": "?", "64": "@", "65": "A", "66": "B", "67": "C", "68": "D", "69": "E", "70": "F", "71": "G", "72": "H", "73": "I", "74": "J", "75": "K", "76": "L", "77": "M", "78": "N", "79": "O", "80": "P", "81": "Q", "82": "R", "83": "S", "84": "T", "85": "U", "86": "V", "87": "W", "88": "X", "89": "Y", "90": "Z", "91": "[", "92": "\\", "93": "]", "94": "^", "95": "_", "96": "`", "97": "a", "98": "b", "99": "c", "100": "d", "101": "e", "102": "f", "103": "g", "104": "h", "105": "i", "106": "j", "107": "k", "108": "l", "109": "m", "110": "n", "111": "o", "112": "p", "113": "q", "114": "r", "115": "s", "116": "t", "117": "u", "118": "v", "119": "w", "120": "x", "121": "y", "122": "z", "123": "{", "124": "|", "125": "}", "126": "~", "127": "", "130": "‚", "131": "ƒ", "132": "„", "133": "…", "134": "†", "135": "‡", "136": "ˆ", "137": "‰", "138": "Š", "139": "‹", "140": "Œ", "145": "‘", "146": "’", "147": "“", "148": "”", "149": "•", "150": "–", "151": "—", "152": "˜", "153": "™", "154": "š", "155": "›", "156": "œ", "159": "Ÿ", "160": " ", "161": "¡", "162": "¢", "163": "£", "164": "¤", "165": "¥", "166": "¦", "167": "§", "168": "¨", "169": "©", "170": "ª", "171": "«", "172": "¬", "173": "­", "174": "®", "175": "¯", "176": "°", "177": "±", "178": "²", "179": "³", "180": "´", "181": "µ", "182": "¶", "183": "·", "184": "¸", "185": "¹", "186": "º", "187": "»", "188": "¼", "189": "½", "190": "¾", "191": "¿", "192": "À", "193": "Á", "194": "Â", "195": "Ã", "196": "Ä", "197": "Å", "198": "Æ", "199": "Ç", "200": "È", "201": "É", "202": "Ê", "203": "Ë", "204": "Ì", "205": "Í", "206": "Î", "207": "Ï", "208": "Ð", "209": "Ñ", "210": "Ò", "211": "Ó", "212": "Ô", "213": "Õ", "214": "Ö", "215": "×", "216": "Ø", "217": "Ù", "218": "Ú", "219": "Û", "220": "Ü", "221": "Ý", "222": "Þ", "223": "ß", "224": "à", "225": "á", "226": "â", "227": "ã", "228": "ä", "229": "å", "230": "æ", "231": "ç", "232": "è", "233": "é", "234": "ê", "235": "ë", "236": "ì", "237": "í", "238": "î", "239": "ï", "240": "ð", "241": "ñ", "242": "ò", "243": "ó", "244": "ô", "245": "õ", "246": "ö", "247": "÷", "248": "ø", "249": "ù", "250": "ú", "251": "û", "252": "ü", "253": "ý", "254": "þ", "255": "ÿ"};
  function b(code) {
    return CP1252[code] || "";
  }

  // Reverse map char -> Windows-1252 byte
  const CHAR_TO_BYTE = {};
  for (const [k, v] of Object.entries(CP1252)) {
    CHAR_TO_BYTE[v] = Number(k);
  }

  
// 3. Devanagari -> Legacy Sanskrit 99 (8-bit)
  const FULL_CONS = {
    "क": b(107), "ख": b(111), "ग": b(103), "घ": b(34),  "ङ": b(39),
    "च": b(99),  "छ": b(68),  "ज": b(106), "झ": b(72),  "ञ": b(124),
    "ट": b(113), "ठ": b(81),  "ड": b(102), "ढ": b(70),  "ण": b(91),
    "त": b(116), "थ": b(119), "द": b(100), "ध": b(120), "न": b(110),
    "प": b(112), "फ": b(41), "ब": b(98),  "भ": b(201), "म": b(109),
    "य": b(121), "र": b(114), "ल": b(108), "ळ": b(166), "व": b(118),
    "श": b(122), "ष": b(59),  "स": b(115), "ह": b(104)
  };

  const HALF_CONS = {
    "क": b(75),  "ख": b(79),  "ग": b(71),  "घ": b(184),
    "च": b(67),  "ज": b(74),  "ण": b(123),
    "त": b(84),  "थ": b(87),  "द": b(134), "ध": b(88),  "न": b(78),
    "प": b(80),  "फ": b(225), "ब": b(66),  "भ": b(95),  "म": b(77),
    "य": b(89),  "ल": b(76),  "व": b(86),
    "श": b(90),  "ष": b(58),  "स": b(83)
  };

  // Multi-consonant ligatures (longest match first on consonant array)
  const LIGATURES = {
    "द,ग,र": b(205), "द,व,य": b(213), "द,ध,य": b(153),
    "न,त,र": b(217), "स,त,र": b(244),
    "क,ष": b(93),    "ज,ञ": b(125),
    "क,क": b(138),   "क,त": b(180),   "क,र": b(177),   "क,ल": b(172),
    "ख,र": b(181),   "ग,न": b(182),   "ग,र": b(162),
    "घ,न": b(185),   "घ,र": b(186),
    "ङ,क": b(187),   "ङ,ख": b(140),   "ङ,ग": b(188),
    "च,च": b(189),   "छ,र": b(192),
    "ज,ज": b(190),   "ज,र": b(191),
    "ञ,च": b(193),   "ञ,ज": b(195),
    "ट,ट": b(148),
    "त,त": b(196),   "त,न": b(198),   "त,र": b(199),
    "द,ग": b(204),   "द,द": b(206),   "द,ध": b(207),   "द,न": b(208),
    "द,भ": b(209),   "द,म": b(210),   "द,ब": b(211),   "द,र": b(212),
    "द,य": b(42),    "द,व": b(214),
    "ध,न": b(215),   "ध,र": b(216),
    "न,न": b(218),   "न,र": b(220),
    "प,त": b(221),   "प,न": b(222),   "प,र": b(224),
    "ब,ज": b(226),   "ब,न": b(227),   "ब,र": b(228),
    "भ,न": b(229),   "भ,र": b(230),
    "म,न": b(231),   "म,र": b(232),
    "ल,ल": b(145),   "व,न": b(235),   "व,र": b(236),
    "श,च": b(237),   "श,न": b(238),   "श,र": b(239),   "श,ल": b(240), "श,व": b(241),
    "ष,ट": b(242),   "ष,ठ": b(243),
    "स,न": b(245),   "स,र": b(246),
    "ह,ण": b(159),   "ह,न": b(251),   "ह,म": b(252),   "ह,य": b(253),
    "ह,ल": b(146),   "ह,व": b(254),   "ह,र": b(255),
    "क,ष,र": b(93) + b(43), "ज,ञ,र": b(125) + b(43),
    "ङ,र": b(39) + b(43),  "ञ,र": b(124) + b(43),
    "ट,र": b(113) + b(43), "ठ,र": b(81) + b(43),
    "ड,र": b(102) + b(43), "ढ,र": b(70) + b(43),
    "ण,र": b(91) + b(43),  "थ,र": b(119) + b(43)
  };

  const HALF_LIGATURES = {
    "क,ष": b(250),
    "त,त": b(197),
    "त,र": b(200),
    "न,न": b(219)
  };

  const DEEP_LIGS = new Set([
    b(204), b(205), b(206), b(207), b(208), b(209), b(211), b(212), b(214),
    b(146), b(159), b(251), b(252), b(253), b(254), b(255),
    b(187), b(140), b(188), b(145), b(148), b(192), b(172), b(125), b(93)
  ]);
  const CENTER_GLYPHS = new Set([
    b(107), b(39), b(41), b(138), b(180), b(172), b(177)
  ]);
  const SEMI_CENTER_GLYPHS = new Set([
    b(113), b(81), b(102), b(70)
  ]);
  const DESC_VIRAMA_GLYPHS = new Set([
    b(107), b(39), b(41), b(68), b(72), b(113), b(81), b(102), b(70), b(100), b(114), b(104), b(138), b(180), b(172), b(177)
  ]);

  const INDEP_VOWELS = {
    "अ": b(65),
    "आ": b(65) + b(97),
    "इ": b(35),
    "ई": b(36),
    "उ": b(37),
    "ऊ": b(94),
    "ऋ": b(92),
    "ॠ": b(167),
    "ऌ": b(164),
    "ॡ": b(165),
    "ऍ": b(64) + b(163),
    "ए": b(64),
    "ऐ": b(64) + b(101),
    "ऑ": b(65) + b(97) + b(163),
    "ओ": b(65) + b(97) + b(101),
    "औ": b(65) + b(97) + b(69)
  };

  const SIMPLE_TOKENS = {
    "ॐ": b(96),
    "ँ": b(126),
    "ं": b(60),
    "ः": b(62),
    "ऽ": b(61),
    "॑": b(63),
    "॒": b(47),
    "᳚": b(154),
    "ꣳ": b(135),
    "ॽ": b(149),
    "।": b(44),
    "॥": b(46),
    "·": b(183),
    "-": b(45)
  };

  const NUKTA_DECOMP = {
    "क़": "क", "ख़": "ख", "ग़": "ग", "ज़": "ज",
    "ड़": "ड", "ढ़": "ढ", "फ़": "फ", "य़": "य"
  };

  function isCons(ch) {
    return ch in FULL_CONS;
  }

  function encodeCluster(consList, hasTrailingVirama, hasNukta, matra, marks) {
    let hasReph = false;
    let c = consList.slice();

    // Leading ra + virama -> reph (unless it's just "र" with trailing virama)
    if (c.length > 1 && c[0] === "र") {
      hasReph = true;
      c.shift();
    }

    let baseGlyphs = "";
    let lastGlyph = "";

    let idx = 0;
    while (idx < c.length) {
      const rem = c.length - idx;
      let matched = false;
      for (const len of [3, 2]) {
        if (rem >= len) {
          const key = c.slice(idx, idx + len).join(",");
          if ((idx + len < c.length || hasTrailingVirama) && HALF_LIGATURES[key]) {
            baseGlyphs += HALF_LIGATURES[key];
            lastGlyph = HALF_LIGATURES[key];
            idx += len;
            matched = true;
            break;
          }
          if (LIGATURES[key]) {
            const lg = LIGATURES[key];
            baseGlyphs += lg;
            lastGlyph = lg;
            idx += len;
            if (idx < c.length || hasTrailingVirama) {
              const isDeep = DEEP_LIGS.has(lg) || lg.endsWith(b(43));
              const vMark = isDeep ? b(137) : (DESC_VIRAMA_GLYPHS.has(lg) ? b(156) : b(33));
              baseGlyphs += vMark;
            }
            matched = true;
            break;
          }
        }
      }
      if (matched) continue;

      const ch = c[idx];
      if (idx < c.length - 1) {
        if (HALF_CONS[ch]) {
          baseGlyphs += HALF_CONS[ch];
          lastGlyph = HALF_CONS[ch];
        } else {
          const fg = FULL_CONS[ch] || ch;
          const vMark = DESC_VIRAMA_GLYPHS.has(fg) ? b(156) : b(33);
          baseGlyphs += fg + vMark;
          lastGlyph = fg;
        }
      } else if (hasTrailingVirama) {
        const fg = FULL_CONS[ch] || ch;
        const isDeep = DEEP_LIGS.has(fg) || fg.endsWith(b(43));
        const vMark = isDeep ? b(137) : (DESC_VIRAMA_GLYPHS.has(fg) ? b(156) : b(33));
        baseGlyphs += fg + vMark;
        lastGlyph = fg;
      } else {
        baseGlyphs += FULL_CONS[ch] || ch;
        lastGlyph = FULL_CONS[ch] || ch;
      }
      idx++;
    }

    if (hasNukta) {
      baseGlyphs += b(150);
    }

    // Special base + matra ligatures
    let pre = "";
    let post = "";

    if (!hasTrailingVirama && matra) {
      if (c.length === 1 && c[0] === "द" && matra === "ु") {
        baseGlyphs = b(202);
      } else if (c.length === 1 && c[0] === "द" && matra === "ू") {
        baseGlyphs = b(203);
      } else if (c.length === 1 && c[0] === "र" && matra === "ु") {
        baseGlyphs = b(233);
      } else if (c.length === 1 && c[0] === "र" && matra === "ू") {
        baseGlyphs = b(234);
      } else if (c.length === 1 && c[0] === "ह" && matra === "ु") {
        baseGlyphs = b(247);
      } else if (c.length === 1 && c[0] === "ह" && matra === "ू") {
        baseGlyphs = b(248);
      } else if (c.length === 1 && c[0] === "ह" && matra === "ृ") {
        baseGlyphs = b(249);
      } else if (c.length === 1 && c[0] === "क" && matra === "ॢ") {
        baseGlyphs = b(132);
      } else if (matra === "ि") {
        pre = b(105);
      } else if (matra === "ा") {
        post = b(97);
      } else if (matra === "ी") {
        post = b(73);
      } else if (matra === "ु") {
        const isDeep = DEEP_LIGS.has(lastGlyph) || lastGlyph.endsWith(b(43));
        post = isDeep ? b(130) : (CENTER_GLYPHS.has(lastGlyph) ? b(133) : b(117));
      } else if (matra === "ू") {
        const isDeep = DEEP_LIGS.has(lastGlyph) || lastGlyph.endsWith(b(43));
        post = isDeep ? b(131) : ((CENTER_GLYPHS.has(lastGlyph) || SEMI_CENTER_GLYPHS.has(lastGlyph)) ? b(170) : b(85));
      } else if (matra === "ृ") {
        const isDeep = DEEP_LIGS.has(lastGlyph) || lastGlyph.endsWith(b(43));
        post = isDeep ? b(175) : (CENTER_GLYPHS.has(lastGlyph) ? b(171) : b(38));
      } else if (matra === "ॄ") {
        const isDeep = DEEP_LIGS.has(lastGlyph) || lastGlyph.endsWith(b(43)) || lastGlyph === b(100) || lastGlyph === b(104);
        post = isDeep ? b(176) : (CENTER_GLYPHS.has(lastGlyph) ? b(169) : b(168));
      } else if (matra === "ॅ") {
        post = b(163);
      } else if (matra === "े") {
        post = b(101);
      } else if (matra === "ै") {
        post = b(69);
      } else if (matra === "ॉ") {
        post = b(97) + b(163);
      } else if (matra === "ो") {
        post = b(97) + b(101);
      } else if (matra === "ौ") {
        post = b(97) + b(69);
      }
    }

    // Combine reph + marks (e.g., reph + anusvara -> byte 161)
    let markOut = "";
    let rephPlaced = false;
    for (const m of marks) {
      if (hasReph && !rephPlaced && m === "ं") {
        markOut += b(161);
        rephPlaced = true;
      } else if (m === "ँ") {
        markOut += b(126);
      } else if (m === "ं") {
        markOut += b(60);
      } else if (m === "ः") {
        markOut += b(62);
      } else if (m === "॑") {
        markOut += b(63);
      } else if (m === "॒") {
        markOut += b(47);
      } else if (m === "᳚") {
        markOut += b(154);
      }
    }
    if (hasReph && !rephPlaced) {
      markOut = b(82) + markOut;
    }

    return pre + baseGlyphs + post + markOut;
  }

  const MATRAS = new Set(["ा","ि","ी","ु","ू","ृ","ॄ","ॢ","ॅ","े","ै","ॉ","ो","ौ"]);
  const MARKS = new Set(["ँ","ं","ः","॑","॒","᳚"]);

  function devaToSanskrit99(raw) {
    const escaped = [];
    const maskedRaw = raw.replace(/##([\s\S]*?)##/g, (_, inner) => {
      escaped.push(inner);
      return "\uE000" + (escaped.length - 1).toString(16).replace(/./g, c => String.fromCharCode(0xE010 + parseInt(c, 16))) + "\uE001";
    });
    // Decompose precomposed nukta consonants
    let s = "";
    for (const ch of maskedRaw.normalize("NFC")) {
      if (NUKTA_DECOMP[ch]) {
        s += NUKTA_DECOMP[ch] + "़";
      } else {
        s += ch;
      }
    }

    let out = "";
    let i = 0;
    while (i < s.length) {
      const ch = s[i];

      if (isCons(ch)) {
        const consList = [ch];
        let hasNukta = false;
        let hasTrailingVirama = false;
        i++;

        while (i < s.length) {
          if (s[i] === "़") {
            hasNukta = true;
            i++;
          } else if (s[i] === "्") {
            if (i + 1 < s.length && isCons(s[i + 1])) {
              consList.push(s[i + 1]);
              i += 2;
            } else {
              hasTrailingVirama = true;
              i++;
              break;
            }
          } else {
            break;
          }
        }

        let matra = "";
        if (!hasTrailingVirama && i < s.length && MATRAS.has(s[i])) {
          matra = s[i];
          i++;
        }

        const marks = [];
        while (i < s.length && MARKS.has(s[i])) {
          marks.push(s[i]);
          i++;
        }

        out += encodeCluster(consList, hasTrailingVirama, hasNukta, matra, marks);
        continue;
      }

      if (INDEP_VOWELS[ch]) {
        out += INDEP_VOWELS[ch];
        i++;
        continue;
      }

      if (SIMPLE_TOKENS[ch]) {
        out += SIMPLE_TOKENS[ch];
        i++;
        continue;
      }

      if (ch >= "०" && ch <= "९") {
        out += String(ch.charCodeAt(0) - 0x0966);
        i++;
        continue;
      }

      // Preserve non-Devanagari Latin/punctuation (e.g. '(', ')', ',', '[', ']', A-Z, a-z) that collide with Sanskrit99 slots
      if (ch !== "\uE000" && ch !== "\uE001" && !/^[\s\u00A0\-0-9]$/.test(ch) && (ch.charCodeAt(0) < 0x0900 || (ch in CHAR_TO_BYTE))) {
        let latinRun = ch;
        i++;
        while (i < s.length) {
          const nx = s[i];
          if (nx === "\uE000" || nx === "\uE001" || nx === "\n" || nx === "\r" || (nx.charCodeAt(0) >= 0x0900 && !(nx in CHAR_TO_BYTE))) break;
          if (/^[\s\u00A0]$/.test(nx) && (i + 1 >= s.length || (s[i + 1].charCodeAt(0) >= 0x0900 && !(s[i + 1] in CHAR_TO_BYTE)) || s[i + 1] === "\uE000")) break;
          latinRun += nx;
          i++;
        }
        out += "##" + latinRun + "##";
        continue;
      }

      out += ch;
      i++;
    }
    return out.replace(/\uE000([\uE010-\uE01F]+)\uE001/g, (_, tok) => "##" + escaped[parseInt([...tok].map(c => (c.charCodeAt(0) - 0xE010).toString(16)).join(""), 16)] + "##");
  }


  // 4. Reverse: Legacy Sanskrit 99 -> Unicode Devanagari
  const REV_FULL = {};
  for (const [k, v] of Object.entries(FULL_CONS)) REV_FULL[v] = k;
  const REV_HALF = {};
  for (const [k, v] of Object.entries(HALF_CONS)) REV_HALF[v] = k + "्";
  const REV_LIG = {};
  for (const [k, v] of Object.entries(LIGATURES)) REV_LIG[v] = k.split(",").join("्");
  const REV_HALF_LIG = {};
  for (const [k, v] of Object.entries(HALF_LIGATURES)) REV_HALF_LIG[v] = k.split(",").join("्") + "्";

  const REV_SPECIAL = {
    [b(202)]: "दु", [b(203)]: "दू",
    [b(233)]: "रु", [b(234)]: "रू",
    [b(247)]: "हु", [b(248)]: "हू", [b(249)]: "हृ",
    [b(132)]: "कॢ",
    [b(65)]: "अ", [b(35)]: "इ", [b(36)]: "ई", [b(37)]: "उ", [b(94)]: "ऊ",
    [b(92)]: "ऋ", [b(167)]: "ॠ", [b(164)]: "ऌ", [b(165)]: "ॡ", [b(64)]: "ए",
    [b(96)]: "ॐ", [b(126)]: "ँ", [b(60)]: "ं", [b(151)]: "ं", [b(62)]: "ः",
    [b(61)]: "ऽ", [b(63)]: "॑", [b(47)]: "॒", [b(154)]: "᳚",
    [b(135)]: "ꣳ", [b(149)]: "ॽ", [b(44)]: "।", [b(46)]: "॥",
    [b(183)]: "·", [b(45)]: "-", [b(150)]: "़", [b(136)]: "़"
  };

  const REV_MATRA = {
    [b(97)]: "ा", [b(73)]: "ी",
    [b(117)]: "ु", [b(130)]: "ु", [b(133)]: "ु",
    [b(85)]: "ू", [b(131)]: "ू", [b(170)]: "ू",
    [b(38)]: "ृ", [b(171)]: "ृ", [b(175)]: "ृ",
    [b(168)]: "ॄ", [b(169)]: "ॄ", [b(176)]: "ॄ",
    [b(163)]: "ॅ", [b(101)]: "े", [b(69)]: "ै"
  };

  const REV_VIRAMA = new Set([b(33), b(137), b(156)]);
  const REV_REPH = new Set([b(82), b(155)]);
  const REV_REPH_M = b(161);
  const REV_I_MATRA = b(105);

  function sanskrit99ToDeva(input) {
    const escaped = [];
    const maskedInput = input.replace(/##([\s\S]*?)##/g, (_, inner) => {
      escaped.push(inner);
      return "\uE000" + (escaped.length - 1).toString(16).replace(/./g, c => String.fromCharCode(0xE010 + parseInt(c, 16))) + "\uE001";
    });
    // Pass 1: tokenize into base/half/matra/mark tokens, resolving multi-char vowels & o/au matras
    let raw = maskedInput
      .replaceAll(b(65) + b(97) + b(69), "औ")
      .replaceAll(b(65) + b(97) + b(101), "ओ")
      .replaceAll(b(65) + b(97) + b(163), "ऑ")
      .replaceAll(b(65) + b(97), "आ")
      .replaceAll(b(64) + b(101), "ऐ")
      .replaceAll(b(64) + b(163), "ऍ")
      .replaceAll(b(97) + b(69), "ौ")
      .replaceAll(b(97) + b(101), "ो")
      .replaceAll(b(97) + b(163), "ॉ");

    const tokens = [];
    for (const ch of raw) {
      if (ch === REV_I_MATRA) {
        tokens.push({ type: "i_matra", val: "ि" });
      } else if (REV_HALF[ch]) {
        tokens.push({ type: "half", val: REV_HALF[ch] });
      } else if (REV_HALF_LIG[ch]) {
        tokens.push({ type: "half", val: REV_HALF_LIG[ch] });
      } else if (REV_FULL[ch]) {
        tokens.push({ type: "base", val: REV_FULL[ch] });
      } else if (REV_LIG[ch]) {
        tokens.push({ type: "base", val: REV_LIG[ch] });
      } else if (REV_VIRAMA.has(ch)) {
        tokens.push({ type: "virama", val: "्" });
      } else if (REV_REPH.has(ch)) {
        tokens.push({ type: "reph", val: "र्" });
      } else if (ch === REV_REPH_M) {
        tokens.push({ type: "reph_m", val: "र्" });
      } else if (ch === b(43)) {
        tokens.push({ type: "rakar", val: "्र" });
      } else if (REV_MATRA[ch]) {
        tokens.push({ type: "matra", val: REV_MATRA[ch] });
      } else if ("ाोौॉ".includes(ch)) {
        tokens.push({ type: "matra", val: ch });
      } else if (REV_SPECIAL[ch]) {
        tokens.push({ type: "other", val: REV_SPECIAL[ch] });
      } else if (ch >= "0" && ch <= "9") {
        tokens.push({ type: "other", val: String.fromCharCode(0x0966 + Number(ch)) });
      } else {
        tokens.push({ type: "other", val: ch });
      }
    }

    // Pass 2: reorder pre-base i_matra and post-base reph around consonant clusters
    let out = "";
    let i = 0;
    while (i < tokens.length) {
      let hasIMatra = false;
      if (tokens[i].type === "i_matra") {
        hasIMatra = true;
        i++;
      }
      if (i < tokens.length && (tokens[i].type === "half" || tokens[i].type === "base")) {
        let cluster = "";
        while (i < tokens.length) {
          if (tokens[i].type === "half") {
            cluster += tokens[i].val;
            i++;
          } else if (tokens[i].type === "base") {
            cluster += tokens[i].val;
            i++;
            if (i < tokens.length && tokens[i].type === "rakar") {
              cluster += tokens[i].val;
              i++;
            }
            if (i + 1 < tokens.length && tokens[i].type === "virama" && (tokens[i + 1].type === "half" || tokens[i + 1].type === "base")) {
              cluster += "्";
              i++;
            } else {
              break;
            }
          } else {
            break;
          }
        }
        let post = "";
        if (i < tokens.length && tokens[i].type === "virama") {
          post += "्";
          i++;
        } else if (i < tokens.length && tokens[i].type === "matra") {
          post += tokens[i].val;
          i++;
        }
        if (hasIMatra) post = "ि" + post;

        let rephPrefix = "";
        while (i < tokens.length && (tokens[i].type === "reph" || tokens[i].type === "reph_m")) {
          rephPrefix = "र्";
          if (tokens[i].type === "reph_m") post += "ं";
          i++;
        }
        out += rephPrefix + cluster + post;
      } else {
        if (hasIMatra) out += "ि";
        if (i < tokens.length) {
          out += tokens[i].val;
          i++;
        }
      }
    }
    return out.replace(/\uE000([\uE010-\uE01F]+)\uE001/g, (_, tok) => escaped[parseInt([...tok].map(c => (c.charCodeAt(0) - 0xE010).toString(16)).join(""), 16)]);
  }


  global.Sanskrit99 = {
    devaToSanskrit99: devaToSanskrit99,
    sanskrit99ToDeva: sanskrit99ToDeva
  };
})(window);
