'use strict';

const _i___supports_cjs = require('./supports.cjs');
const supports = _i___supports_cjs.supports;
const _i___ansi_cjs = require('./ansi.cjs');
const strip = _i___ansi_cjs.strip;

/**
 * Safely output text for the current environment.
 * - In terminals with color support: passes through as-is.
 * - In terminals without color support: strips ANSI codes.
 * - In browsers (non-DevTools): strips ANSI codes.
 *
 * @param {string} text
 * @returns {string}
 */
function safe(text) {
  const cap = supports();
  if (cap.isBrowser || cap.level === 'none') {
    return strip(text);
  }
  return text;
}

/**
 * Create an OSC 8 terminal hyperlink.
 * Falls back to plain text if the terminal doesn't support it.
 *
 * Terminal hyperlink spec:
 * ESC ] 8 ; params ; uri ST text ESC ] 8 ;; ST
 *
 * @param {string} text - Link label
 * @param {string} url - Target URL
 * @param {object} [options]
 * @param {boolean} [options.force=false] - Force hyperlink even without terminal support
 * @returns {string}
 */
function link(text, url, options = {}) {
  const { force = false } = options;

  // OSC 8 is supported in: iTerm2, Kitty, WezTerm, newer VTE terminals, etc.
  // We allow it when truecolor is detected (generally modern terminals).
  const cap = supports();
  const supported = force || (!cap.isBrowser && (cap.hasTruecolor || cap.has256));

  if (!supported) return text;

  const OSC = '\x1b]';
  const ST = '\x1b\\';
  return `${OSC}8;;${url}${ST}${text}${OSC}8;;${ST}`;
}


// Named exports
if (typeof safe !== 'undefined') exports.safe = safe;
if (typeof link !== 'undefined') exports.link = link;
