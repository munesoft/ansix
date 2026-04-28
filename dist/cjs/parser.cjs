'use strict';

const _i___regex_cjs = require('./regex.cjs');
const ansiRegex = _i___regex_cjs.ansiRegex;

/**
 * @typedef {{ type: 'text', value: string }} TextToken
 * @typedef {{ type: 'ansi', value: string, kind: AnsiKind }} AnsiToken
 * @typedef {TextToken | AnsiToken} Token
 * @typedef {'sgr' | 'cursor' | 'osc' | 'other'} AnsiKind
 */

/**
 * Classify an ANSI escape sequence.
 * @param {string} seq
 * @returns {AnsiKind}
 */
function classifyAnsi(seq) {
  if (/^\x1b\[[\d;]*m$/.test(seq)) return 'sgr';
  if (/^\x1b\[[\d;]*[ABCDEFGHJKST]$/.test(seq)) return 'cursor';
  if (/^\x1b\]/.test(seq)) return 'osc';
  return 'other';
}

/**
 * Parse a string into a stream of tokens (text + ANSI escapes).
 *
 * @param {string} text
 * @returns {Token[]}
 */
function parse(text) {
  if (typeof text !== 'string') return [];

  const tokens = [];
  const re = ansiRegex();
  let lastIndex = 0;
  let match;

  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }
    tokens.push({
      type: 'ansi',
      value: match[0],
      kind: classifyAnsi(match[0]),
    });
    lastIndex = re.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return tokens;
}

/**
 * Reconstruct a string from a token array.
 * @param {Token[]} tokens
 * @returns {string}
 */
function stringify(tokens) {
  return tokens.map(t => t.value).join('');
}

/**
 * Create a transform pipeline.
 * Each transform is a function: (tokens: Token[]) => Token[]
 *
 * @param {...((tokens: Token[]) => Token[])} transforms
 * @returns {(text: string) => string}
 */
function pipeline(...transforms) {
  return function (text) {
    let tokens = parse(text);
    for (const transform of transforms) {
      tokens = transform(tokens);
    }
    return stringify(tokens);
  };
}

// ─── Built-in transforms ──────────────────────────────────────────────────────

/**
 * Strip all ANSI tokens from the stream.
 * @param {Token[]} tokens
 * @returns {Token[]}
 */
function stripTransform(tokens) {
  return tokens.filter(t => t.type === 'text');
}

/**
 * Strip only SGR (color/style) tokens but keep cursor/OSC sequences.
 * @param {Token[]} tokens
 * @returns {Token[]}
 */
function stripColorsTransform(tokens) {
  return tokens.filter(t => !(t.type === 'ansi' && t.kind === 'sgr'));
}

/**
 * Apply a function to all text tokens.
 * @param {(text: string) => string} fn
 * @returns {(tokens: Token[]) => Token[]}
 */
function mapText(fn) {
  return function (tokens) {
    return tokens.map(t => t.type === 'text' ? { ...t, value: fn(t.value) } : t);
  };
}


// Named exports
if (typeof parse !== 'undefined') exports.parse = parse;
if (typeof stringify !== 'undefined') exports.stringify = stringify;
if (typeof pipeline !== 'undefined') exports.pipeline = pipeline;
if (typeof stripTransform !== 'undefined') exports.stripTransform = stripTransform;
if (typeof stripColorsTransform !== 'undefined') exports.stripColorsTransform = stripColorsTransform;
if (typeof mapText !== 'undefined') exports.mapText = mapText;
