import { ansiRegex } from './regex.js';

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
export function parse(text) {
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
export function stringify(tokens) {
  return tokens.map(t => t.value).join('');
}

/**
 * Create a transform pipeline.
 * Each transform is a function: (tokens: Token[]) => Token[]
 *
 * @param {...((tokens: Token[]) => Token[])} transforms
 * @returns {(text: string) => string}
 */
export function pipeline(...transforms) {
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
export function stripTransform(tokens) {
  return tokens.filter(t => t.type === 'text');
}

/**
 * Strip only SGR (color/style) tokens but keep cursor/OSC sequences.
 * @param {Token[]} tokens
 * @returns {Token[]}
 */
export function stripColorsTransform(tokens) {
  return tokens.filter(t => !(t.type === 'ansi' && t.kind === 'sgr'));
}

/**
 * Apply a function to all text tokens.
 * @param {(text: string) => string} fn
 * @returns {(tokens: Token[]) => Token[]}
 */
export function mapText(fn) {
  return function (tokens) {
    return tokens.map(t => t.type === 'text' ? { ...t, value: fn(t.value) } : t);
  };
}
