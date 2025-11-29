const EMOJI_RE = /\p{Emoji_Presentation}/u;
let PALETTE;

function $(selector) {
  return document.querySelector(selector);
}
function $$(selector) {
  return document.querySelectorAll(selector);
}
function buildPalette() {
  if (PALETTE) return PALETTE;
  const ranges = [
    [0x2600, 0x26ff], // Misc Symbols
    [0x2700, 0x27bf], // Dingbats
    [0x1f300, 0x1f5ff], // Misc Symbols & Pictographs
    [0x1f600, 0x1f64f], // Emoticons
    [0x1f680, 0x1f6ff], // Transport & Map
    [0x1f700, 0x1f77f], // Alchemical (some render as text, filter below)
    [0x1f900, 0x1f9ff], // Supplemental Symbols & Pictographs
    [0x1fa70, 0x1faff] // Symbols & Pictographs Extended-A
  ];
  const list = [];
  for (const [start, end] of ranges) {
    for (let cp = start; cp <= end; cp++) {
      const ch = String.fromCodePoint(cp);
      if (EMOJI_RE.test(ch)) list.push(cp);
    }
  }
  PALETTE = Array.from(new Set(list));
  return PALETTE;
}
function toEmoji(cp) {
  return String.fromCodePoint(cp);
}
function addEmoji(a, b) {
  const palette = buildPalette();
  const sum = a.codePointAt(0) + b.codePointAt(0);
  const idx = sum % palette.length;
  return toEmoji(palette[idx]);
}
