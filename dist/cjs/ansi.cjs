'use strict';

const _i___regex_cjs = require('./regex.cjs');
const ansiRegex = _i___regex_cjs.ansiRegex;

/**
 * Detect whether a string contains ANSI escape sequences.
 * @param {string} text - Input string
 * @returns {boolean}
 */
function has(text) {
  if (typeof text !== 'string') return false;
  // Reset lastIndex since ansiRegex returns a /g regex
  const re = ansiRegex();
  return re.test(text);
}

/**
 * Strip all ANSI escape sequences from a string.
 * @param {string} text - Input string
 * @returns {string} Plain text without ANSI codes
 */
function strip(text) {
  if (typeof text !== 'string') return String(text ?? '');
  return text.replace(ansiRegex(), '');
}


// Named exports
if (typeof has !== 'undefined') exports.has = has;
if (typeof strip !== 'undefined') exports.strip = strip;
