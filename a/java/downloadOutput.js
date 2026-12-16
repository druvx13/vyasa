/* ============================================================================
 * Vyasa Sanskrit Converter — Download Output (TXT, PDF, PNG, HTML)
 * Renders PDF and PNG centered horizontally & vertically with active font.
 * ========================================================================== */
(function (global) {
  "use strict";

  function getOutputInfo(targetId) {
    var el = document.getElementById(targetId);
    if (!el) return null;
    if (el.querySelector(".OutputPlaceholder")) return null;

    var rawText = (el.dataset.rawText !== undefined) ? el.dataset.rawText : el.innerText;
    if (!rawText || rawText.trim() === "") return null;

    var cs = global.getComputedStyle(el);
    var fontFamily = cs.fontFamily || "'sanskrit_2003', serif";
    var fontSize = parseFloat(cs.fontSize) || 24;
    var color = cs.color || "#1e1e1e";

    // Build styled segments for mixed S99 + .s99-latin output
    var segments = [];
    if (el.dataset.rawText !== undefined && el.querySelector(".s99-latin")) {
      el.childNodes.forEach(function (node) {
        if (node.nodeType === 3) {
          if (node.textContent) segments.push({ text: node.textContent, latin: false });
        } else if (node.nodeType === 1) {
          var isLatin = node.classList && node.classList.contains("s99-latin");
          segments.push({ text: node.textContent || "", latin: isLatin });
        }
      });
    } else {
      segments.push({ text: rawText, latin: false });
    }

    return {
      el: el,
      rawText: rawText,
      fontFamily: fontFamily,
      fontSize: fontSize,
      color: color,
      segments: segments
    };
  }

  function triggerDownload(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 500);
  }

  function wrapStyledLines(ctx, segments, maxWidth, mainFont, latinFont) {
    // Split segments into lines on \n first, then wrap words to maxWidth
    var rawLines = [[]];
    segments.forEach(function (seg) {
      var parts = seg.text.split(/\r?\n/);
      parts.forEach(function (part, idx) {
        if (idx > 0) rawLines.push([]);
        if (part.length > 0) rawLines[rawLines.length - 1].push({ text: part, latin: seg.latin });
      });
    });

    var wrapped = [];
    rawLines.forEach(function (lineSegs) {
      if (lineSegs.length === 0) {
        wrapped.push([]);
        return;
      }
      // Tokenize into words keeping spaces attached
      var tokens = [];
      lineSegs.forEach(function (seg) {
        var chunks = seg.text.match(/\S+\s*|\s+/g) || [seg.text];
        chunks.forEach(function (c) {
          tokens.push({ text: c, latin: seg.latin });
        });
      });

      var curLine = [];
      var curW = 0;
      tokens.forEach(function (tok) {
        ctx.font = tok.latin ? latinFont : mainFont;
        var tw = ctx.measureText(tok.text).width;
        if (curLine.length > 0 && curW + tw > maxWidth) {
          wrapped.push(curLine);
          curLine = [{ text: tok.text.replace(/^\s+/, ""), latin: tok.latin }];
          ctx.font = tok.latin ? latinFont : mainFont;
          curW = ctx.measureText(curLine[0].text).width;
        } else {
          curLine.push(tok);
          curW += tw;
        }
      });
      if (curLine.length > 0) wrapped.push(curLine);
    });
    return wrapped;
  }

  function renderCenteredCanvas(info, width, minHeight) {
    var scale = 2;
    var padX = 90;
    var padY = 90;
    var drawSize = Math.max(28, Math.min(44, info.fontSize * 1.45));
    var latinSize = Math.round(drawSize * 0.85);
    var mainFont = drawSize + "px " + info.fontFamily;
    var latinFont = latinSize + "px 'urw_palladio_itu', system-ui, -apple-system, serif";
    var lineHeight = Math.round(drawSize * 1.55);

    var probe = document.createElement("canvas").getContext("2d");
    var lines = wrapStyledLines(probe, info.segments, width - padX * 2, mainFont, latinFont);
    var blockHeight = lines.length * lineHeight;
    var height = Math.max(minHeight, blockHeight + padY * 2);

    var canvas = document.createElement("canvas");
    canvas.width = width * scale;
    canvas.height = height * scale;
    var ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);

    // Clean warm paper background
    ctx.fillStyle = "#fdfcf8";
    ctx.fillRect(0, 0, width, height);

    // Subtle border frame
    ctx.strokeStyle = "#d8d4c5";
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, width - 48, height - 48);

    // Vertically & horizontally centered block
    var startY = (height - blockHeight) / 2 + drawSize * 0.88;
    ctx.textBaseline = "alphabetic";

    lines.forEach(function (lineToks, li) {
      var totalW = 0;
      lineToks.forEach(function (tok) {
        ctx.font = tok.latin ? latinFont : mainFont;
        totalW += ctx.measureText(tok.text).width;
      });

      var x = (width - totalW) / 2;
      var y = startY + li * lineHeight;
      lineToks.forEach(function (tok) {
        ctx.font = tok.latin ? latinFont : mainFont;
        ctx.fillStyle = tok.latin ? "#334155" : info.color;
        ctx.fillText(tok.text, x, y);
        x += ctx.measureText(tok.text).width;
      });
    });

    return { canvas: canvas, width: width, height: height };
  }

  function buildPdfFromJpeg(jpegBytes, imgW, imgH) {
    // A4 portrait (595.28 x 841.89 pt) or landscape if wide, centered in the middle
    var pageW = 595.28;
    var pageH = 841.89;
    if (imgW > imgH * 1.15) {
      pageW = 841.89;
      pageH = 595.28;
    }
    var margin = 36;
    var maxW = pageW - margin * 2;
    var maxH = pageH - margin * 2;
    var ratio = Math.min(maxW / imgW, maxH / imgH);
    var drawW = imgW * ratio;
    var drawH = imgH * ratio;
    var drawX = (pageW - drawW) / 2;
    var drawY = (pageH - drawH) / 2;

    var enc = new TextEncoder();
    var chunks = [];
    var offsets = [0];
    var byteLen = 0;

    function pushBytes(u8) {
      chunks.push(u8);
      byteLen += u8.length;
    }
    function pushStr(s) {
      pushBytes(enc.encode(s));
    }

    pushStr("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");

    offsets.push(byteLen);
    pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    offsets.push(byteLen);
    pushStr("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

    offsets.push(byteLen);
    pushStr(
      "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " +
        pageW.toFixed(2) + " " + pageH.toFixed(2) +
        "] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>\nendobj\n"
    );

    var contentStream =
      "q\n" +
      drawW.toFixed(2) + " 0 0 " + drawH.toFixed(2) + " " +
      drawX.toFixed(2) + " " + drawY.toFixed(2) + " cm\n/Im0 Do\nQ\n";
    offsets.push(byteLen);
    pushStr(
      "4 0 obj\n<< /Length " + contentStream.length + " >>\nstream\n" +
        contentStream + "endstream\nendobj\n"
    );

    offsets.push(byteLen);
    pushStr(
      "5 0 obj\n<< /Type /XObject /Subtype /Image /Width " + imgW +
        " /Height " + imgH + " /ColorSpace /DeviceRGB /BitsPerComponent 8 " +
        "/Filter /DCTDecode /Length " + jpegBytes.length + " >>\nstream\n"
    );
    pushBytes(jpegBytes);
    pushStr("\nendstream\nendobj\n");

    var xrefPos = byteLen;
    pushStr("xref\n0 " + offsets.length + "\n0000000000 65535 f \n");
    for (var i = 1; i < offsets.length; i++) {
      pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
    }
    pushStr(
      "trailer\n<< /Size " + offsets.length + " /Root 1 0 R >>\nstartxref\n" +
        xrefPos + "\n%%EOF\n"
    );

    return new Blob(chunks, { type: "application/pdf" });
  }

  function downloadOutput(targetId, fmt) {
    var info = getOutputInfo(targetId);
    if (!info) return;
    var baseName = targetId === "devout" ? "vyasa-devanagari" : "vyasa-transliteration";

    if (fmt === "txt") {
      var blob = new Blob([info.rawText], { type: "text/plain;charset=utf-8" });
      triggerDownload(blob, baseName + ".txt");
      return;
    }

    if (fmt === "html") {
      var esc = function (s) {
        return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      };
      var bodyHtml = info.segments.map(function (seg) {
        var t = esc(seg.text).replace(/\r?\n/g, "<br>");
        return seg.latin ? '<span style="font-family: Georgia, serif; color: #334155;">' + t + "</span>" : t;
      }).join("");
      var htmlDoc =
        '<!DOCTYPE html>\n<html lang="sa"><head><meta charset="UTF-8"><title>' + baseName + "</title>" +
        "<style>html,body{height:100%;margin:0;background:#fdfcf8;}body{display:flex;align-items:center;justify-content:center;padding:40px;box-sizing:border-box;text-align:center;font-family:" +
        info.fontFamily + ";font-size:" + info.fontSize + "px;color:" + info.color + ";line-height:1.6;}</style></head>" +
        "<body><div>" + bodyHtml + "</div></body></html>";
      triggerDownload(new Blob([htmlDoc], { type: "text/html;charset=utf-8" }), baseName + ".html");
      return;
    }

    var rendered = renderCenteredCanvas(info, 1200, 800);
    if (fmt === "png") {
      rendered.canvas.toBlob(function (pngBlob) {
        if (pngBlob) triggerDownload(pngBlob, baseName + ".png");
      }, "image/png");
      return;
    }

    if (fmt === "pdf") {
      var dataUrl = rendered.canvas.toDataURL("image/jpeg", 0.96);
      var binStr = atob(dataUrl.split(",")[1]);
      var u8 = new Uint8Array(binStr.length);
      for (var i = 0; i < binStr.length; i++) u8[i] = binStr.charCodeAt(i);
      var pdfBlob = buildPdfFromJpeg(u8, rendered.canvas.width, rendered.canvas.height);
      triggerDownload(pdfBlob, baseName + ".pdf");
    }
  }

  global.downloadOutput = downloadOutput;
})(window);
