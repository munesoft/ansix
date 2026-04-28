'use strict';

const _i___ansi_cjs = require('./ansi.cjs');
const strip = _i___ansi_cjs.strip;
const _i___width_cjs = require('./width.cjs');
const width = _i___width_cjs.width;
const _i___regex_cjs = require('./regex.cjs');
const ansiRegex = _i___regex_cjs.ansiRegex;

/**
 * Tokenize a string into plain-text and ANSI-escape segments.
 * @param {string} text
 * @returns {Array<{ type: 'text' | 'ansi', value: string }>}
 */
function tokenize(text) {
  const tokens = [];
  const re = ansiRegex();
  let lastIndex = 0;
  let match;

  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }
    tokens.push({ type: 'ansi', value: match[0] });
    lastIndex = re.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return tokens;
}

/**
 * Truncate a string to a maximum visual width, preserving ANSI codes.
 * Appends an ellipsis if the string was truncated.
 *
 * @param {string} text
 * @param {number} maxWidth - Maximum visual width (columns)
 * @param {object} [options]
 * @param {string} [options.ellipsis='…'] - Suffix appended when truncated
 * @returns {string}
 */
function truncate(text, maxWidth, options = {}) {
  const { ellipsis = '…' } = options;

  if (typeof text !== 'string') return String(text ?? '');
  if (maxWidth <= 0) return '';

  const plainWidth = width(text);
  if (plainWidth <= maxWidth) return text;

  const ellipsisWidth = width(ellipsis);
  const targetWidth = maxWidth - ellipsisWidth;
  if (targetWidth <= 0) return ellipsis.slice(0, maxWidth);

  const tokens = tokenize(text);
  let result = '';
  let currentWidth = 0;
  let openCodes = [];

  for (const token of tokens) {
    if (token.type === 'ansi') {
      result += token.value;
      // Track open SGR codes for reset
      if (token.value === '\x1b[0m' || token.value === '\x1b[m') {
        openCodes = [];
      } else {
        openCodes.push(token.value);
      }
      continue;
    }

    // Process text character by character
    let i = 0;
    while (i < token.value.length) {
      const cp = token.value.codePointAt(i);
      if (cp === undefined) break;
      const cw = charWidthLocal(cp);
      if (currentWidth + cw > targetWidth) {
        // Close any open ANSI codes
        if (openCodes.length > 0) result += '\x1b[0m';
        return result + ellipsis;
      }
      const char = String.fromCodePoint(cp);
      result += char;
      currentWidth += cw;
      i += cp > 0xFFFF ? 2 : 1;
    }
  }

  // Shouldn't reach here due to early width check, but just in case
  if (openCodes.length > 0) result += '\x1b[0m';
  return result + ellipsis;
}

/**
 * Wrap text to a maximum visual width per line, preserving ANSI codes.
 * Respects existing newlines.
 *
 * @param {string} text
 * @param {number} columns - Maximum visual columns per line
 * @param {object} [options]
 * @param {boolean} [options.hard=false] - Hard wrap: break mid-word if needed
 * @param {boolean} [options.trim=true] - Trim leading whitespace on wrapped lines
 * @returns {string}
 */
function wrap(text, columns, options = {}) {
  const { hard = false, trim: trimLines = true } = options;

  if (typeof text !== 'string') return String(text ?? '');
  if (columns <= 0) return text;

  const lines = text.split('\n');
  return lines.map(line => wrapLine(line, columns, hard, trimLines)).join('\n');
}

function wrapLine(line, columns, hard, trimLines) {
  if (width(line) <= columns) return line;

  const tokens = tokenize(line);
  const resultLines = [];
  let currentLine = '';
  let currentWidth = 0;
  let wordBuffer = '';
  let wordWidth = 0;
  let openCodes = [];

  function flushWord() {
    if (wordBuffer === '') return;
    if (currentWidth + wordWidth > columns) {
      if (currentLine !== '') {
        resultLines.push(currentLine + (openCodes.length ? '\x1b[0m' : ''));
        currentLine = (trimLines ? '' : '') + (openCodes.length ? openCodes.join('') : '');
        currentWidth = 0;
      }
    }
    currentLine += wordBuffer;
    currentWidth += wordWidth;
    wordBuffer = '';
    wordWidth = 0;
  }

  for (const token of tokens) {
    if (token.type === 'ansi') {
      wordBuffer += token.value;
      if (token.value === '\x1b[0m' || token.value === '\x1b[m') {
        openCodes = [];
      } else {
        openCodes.push(token.value);
      }
      continue;
    }

    // Process text
    let i = 0;
    while (i < token.value.length) {
      const cp = token.value.codePointAt(i);
      if (cp === undefined) break;
      const char = String.fromCodePoint(cp);
      const cw = charWidthLocal(cp);
      const isSpace = char === ' ' || char === '\t';

      if (isSpace) {
        flushWord();
        if (currentWidth + cw <= columns) {
          currentLine += char;
          currentWidth += cw;
        } else {
          resultLines.push(currentLine + (openCodes.length ? '\x1b[0m' : ''));
          currentLine = openCodes.length ? openCodes.join('') : '';
          currentWidth = 0;
        }
      } else {
        if (hard && wordWidth + cw > columns) {
          flushWord();
        }
        wordBuffer += char;
        wordWidth += cw;
      }

      i += cp > 0xFFFF ? 2 : 1;
    }
  }

  flushWord();
  if (currentLine) {
    resultLines.push(currentLine + (openCodes.length ? '\x1b[0m' : ''));
  }

  return resultLines.join('\n');
}

// Local char width without importing to avoid circular dep
function charWidthLocal(cp) {
  if (cp === 0 || (cp >= 0x0001 && cp <= 0x001F)) return 0;
  if (cp >= 0x007F && cp <= 0x009F) return 0;
  if ((cp >= 0x0300 && cp <= 0x036F) || (cp >= 0x200B && cp <= 0x200F) || cp === 0x200D || cp === 0xFEFF) return 0;
  if (
    (cp >= 0x1100 && cp <= 0x115F) || cp === 0x2329 || cp === 0x232A ||
    (cp >= 0x2E80 && cp <= 0x303E) || (cp >= 0x3040 && cp <= 0x33FF) ||
    (cp >= 0x4E00 && cp <= 0x9FFF) || (cp >= 0xAC00 && cp <= 0xD7AF) ||
    (cp >= 0xFF00 && cp <= 0xFF60) || (cp >= 0x1F300 && cp <= 0x1F9FF) ||
    (cp >= 0x20000 && cp <= 0x2FFFD)
  ) return 2;
  return 1;
}


// Named exports
if (typeof truncate !== 'undefined') exports.truncate = truncate;
if (typeof wrap !== 'undefined') exports.wrap = wrap;
