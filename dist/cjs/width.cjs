'use strict';

const _i___ansi_cjs = require('./ansi.cjs');
const strip = _i___ansi_cjs.strip;

/**
 * Unicode character width lookup.
 * Returns 0 for combining/zero-width, 2 for wide CJK/emoji, 1 for everything else.
 * @param {number} cp - Unicode code point
 * @returns {0 | 1 | 2}
 */
function charWidth(cp) {
  // Null / C0 controls
  if (cp === 0 || (cp >= 0x0001 && cp <= 0x001F)) return 0;
  // C1 controls
  if (cp >= 0x007F && cp <= 0x009F) return 0;
  // Combining diacriticals & zero-width
  if (
    (cp >= 0x0300 && cp <= 0x036F) ||   // Combining Diacritical Marks
    (cp >= 0x0483 && cp <= 0x0489) ||
    (cp >= 0x0591 && cp <= 0x05BD) ||
    (cp >= 0x200B && cp <= 0x200F) ||   // Zero-width spaces
    cp === 0x200D ||                     // Zero-width joiner
    cp === 0xFEFF                        // BOM / zero-width no-break space
  ) return 0;

  // Wide: CJK Unified Ideographs and common wide ranges
  if (
    (cp >= 0x1100 && cp <= 0x115F) ||   // Hangul Jamo
    cp === 0x2329 || cp === 0x232A ||
    (cp >= 0x2E80 && cp <= 0x303E) ||   // CJK Radicals
    (cp >= 0x3040 && cp <= 0x33FF) ||   // Japanese / CJK
    (cp >= 0x3400 && cp <= 0x4DBF) ||   // CJK Extension A
    (cp >= 0x4E00 && cp <= 0x9FFF) ||   // CJK Unified Ideographs
    (cp >= 0xA000 && cp <= 0xA4CF) ||   // Yi
    (cp >= 0xA960 && cp <= 0xA97F) ||   // Hangul Jamo Extended-A
    (cp >= 0xAC00 && cp <= 0xD7AF) ||   // Hangul Syllables
    (cp >= 0xF900 && cp <= 0xFAFF) ||   // CJK Compatibility Ideographs
    (cp >= 0xFE10 && cp <= 0xFE19) ||
    (cp >= 0xFE30 && cp <= 0xFE6F) ||
    (cp >= 0xFF00 && cp <= 0xFF60) ||   // Fullwidth Forms
    (cp >= 0xFFE0 && cp <= 0xFFE6) ||
    (cp >= 0x1B000 && cp <= 0x1B0FF) ||
    (cp >= 0x1F004 && cp <= 0x1F0CF) ||
    (cp >= 0x1F300 && cp <= 0x1F9FF) || // Misc Symbols, Emoji
    (cp >= 0x20000 && cp <= 0x2FFFD) || // CJK Extension B–F
    (cp >= 0x30000 && cp <= 0x3FFFD)
  ) return 2;

  return 1;
}

/**
 * Calculate the visual display width of a string,
 * ignoring ANSI escape sequences and correctly handling
 * wide Unicode characters and emoji.
 *
 * @param {string} text
 * @returns {number}
 */
function width(text) {
  if (typeof text !== 'string' || text.length === 0) return 0;

  const plain = strip(text);
  let total = 0;
  let i = 0;

  while (i < plain.length) {
    const code = plain.codePointAt(i);
    if (code === undefined) break;
    total += charWidth(code);
    // Advance by 2 if this is a surrogate pair (code point > 0xFFFF)
    i += code > 0xFFFF ? 2 : 1;
  }

  return total;
}


// Named exports
if (typeof width !== 'undefined') exports.width = width;
