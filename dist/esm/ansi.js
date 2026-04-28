import { ansiRegex } from './regex.js';

/**
 * Detect whether a string contains ANSI escape sequences.
 * @param {string} text - Input string
 * @returns {boolean}
 */
export function has(text) {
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
export function strip(text) {
  if (typeof text !== 'string') return String(text ?? '');
  return text.replace(ansiRegex(), '');
}
