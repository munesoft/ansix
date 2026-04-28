'use strict';

/**
 * ANSI escape sequence regex patterns.
 * Covers: CSI sequences, OSC sequences, and other common escape codes.
 */

/** Matches all ANSI escape sequences */
function ansiRegex() {
  return new RegExp(
    [
      // CSI sequences: ESC [ ... (colors, cursor, etc.)
      '[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_+]*)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_+]*)*)?\\u0007)',
      // OSC sequences: ESC ] ... ST or BEL (hyperlinks, etc.)
      '(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-nq-uy=><~]))',
    ].join('|'),
    'g'
  );
}

/** Matches only SGR (color/style) sequences */
function sgrRegex() {
  return /\x1b\[[\d;]*m/g;
}

/** Matches OSC 8 hyperlink sequences */
function hyperlinkRegex() {
  return /\x1b]8;[^;]*;[^\x1b]*\x1b\\/g;
}


// Named exports
if (typeof ansiRegex !== 'undefined') exports.ansiRegex = ansiRegex;
if (typeof sgrRegex !== 'undefined') exports.sgrRegex = sgrRegex;
if (typeof hyperlinkRegex !== 'undefined') exports.hyperlinkRegex = hyperlinkRegex;
