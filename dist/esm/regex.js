/**
 * ANSI escape sequence regex patterns.
 * Covers: CSI sequences, OSC sequences, and other common escape codes.
 */

/** Matches all ANSI escape sequences */
export function ansiRegex() {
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
export function sgrRegex() {
  return /\x1b\[[\d;]*m/g;
}

/** Matches OSC 8 hyperlink sequences */
export function hyperlinkRegex() {
  return /\x1b]8;[^;]*;[^\x1b]*\x1b\\/g;
}
