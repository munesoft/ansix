'use strict';

/**
 * Color formatting utilities.
 * Supports: named colors, 256-color palette, RGB, and HEX.
 */

/** @type {Record<string, number>} SGR code map for named colors */
const FG_COLORS = {
  black: 30, red: 31, green: 32, yellow: 33,
  blue: 34, magenta: 35, cyan: 36, white: 37,
  gray: 90, grey: 90,
  brightRed: 91, brightGreen: 92, brightYellow: 93,
  brightBlue: 94, brightMagenta: 95, brightCyan: 96, brightWhite: 97,
};

/** @type {Record<string, number>} SGR code map for background colors */
const BG_COLORS = {
  black: 40, red: 41, green: 42, yellow: 43,
  blue: 44, magenta: 45, cyan: 46, white: 47,
  gray: 100, grey: 100,
  brightRed: 101, brightGreen: 102, brightYellow: 103,
  brightBlue: 104, brightMagenta: 105, brightCyan: 106, brightWhite: 107,
};

/** @type {Record<string, number>} SGR codes for text styles */
const STYLES = {
  bold: 1, dim: 2, italic: 3, underline: 4,
  blink: 5, inverse: 7, hidden: 8, strikethrough: 9,
};

const RESET = '\x1b[0m';

function sgr(...codes) {
  return `\x1b[${codes.join(';')}m`;
}

/**
 * Apply a named foreground color to text.
 * @param {string} colorName - Named color (e.g. 'red', 'green', 'cyan')
 * @param {string} text
 * @returns {string}
 */
function color(colorName, text) {
  const code = FG_COLORS[colorName];
  if (code === undefined) throw new Error(`Unknown color: "${colorName}"`);
  return `${sgr(code)}${text}${RESET}`;
}

/**
 * Apply a named background color to text.
 * @param {string} colorName
 * @param {string} text
 * @returns {string}
 */
function bgColor(colorName, text) {
  const code = BG_COLORS[colorName];
  if (code === undefined) throw new Error(`Unknown background color: "${colorName}"`);
  return `${sgr(code)}${text}${RESET}`;
}

/**
 * Apply a text style (bold, italic, underline, etc.)
 * @param {string} styleName
 * @param {string} text
 * @returns {string}
 */
function style(styleName, text) {
  const code = STYLES[styleName];
  if (code === undefined) throw new Error(`Unknown style: "${styleName}"`);
  return `${sgr(code)}${text}${RESET}`;
}

/**
 * Apply a 256-palette foreground color.
 * @param {number} index - 0–255
 * @param {string} text
 * @returns {string}
 */
function color256(index, text) {
  if (index < 0 || index > 255) throw new RangeError(`Color index must be 0–255, got ${index}`);
  return `${sgr(38, 5, index)}${text}${RESET}`;
}

/**
 * Apply a 256-palette background color.
 * @param {number} index - 0–255
 * @param {string} text
 * @returns {string}
 */
function bgColor256(index, text) {
  if (index < 0 || index > 255) throw new RangeError(`Color index must be 0–255, got ${index}`);
  return `${sgr(48, 5, index)}${text}${RESET}`;
}

/**
 * Apply a truecolor (24-bit) RGB foreground color.
 * @param {number} r - 0–255
 * @param {number} g - 0–255
 * @param {number} b - 0–255
 * @param {string} text
 * @returns {string}
 */
function rgb(r, g, b, text) {
  return `${sgr(38, 2, r, g, b)}${text}${RESET}`;
}

/**
 * Apply a truecolor (24-bit) RGB background color.
 * @param {number} r
 * @param {number} g
 * @param {number} b
 * @param {string} text
 * @returns {string}
 */
function bgRgb(r, g, b, text) {
  return `${sgr(48, 2, r, g, b)}${text}${RESET}`;
}

/**
 * Apply a HEX foreground color.
 * @param {string} hex - e.g. '#ff6600' or 'ff6600'
 * @param {string} text
 * @returns {string}
 */
function hex(hexColor, text) {
  const [r, g, b] = parseHex(hexColor);
  return rgb(r, g, b, text);
}

/**
 * Apply a HEX background color.
 * @param {string} hex
 * @param {string} text
 * @returns {string}
 */
function bgHex(hexColor, text) {
  const [r, g, b] = parseHex(hexColor);
  return bgRgb(r, g, b, text);
}

/**
 * Parse a hex color string to [r, g, b].
 * @param {string} hex
 * @returns {[number, number, number]}
 */
function parseHex(hex) {
  const clean = hex.replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    throw new Error(`Invalid HEX color: "${hex}"`);
  }
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

/** Convenience: all named foreground color names */
const colorNames = Object.keys(FG_COLORS);

/** Convenience: all style names */
const styleNames = Object.keys(STYLES);


// Named exports
if (typeof color !== 'undefined') exports.color = color;
if (typeof bgColor !== 'undefined') exports.bgColor = bgColor;
if (typeof style !== 'undefined') exports.style = style;
if (typeof color256 !== 'undefined') exports.color256 = color256;
if (typeof bgColor256 !== 'undefined') exports.bgColor256 = bgColor256;
if (typeof rgb !== 'undefined') exports.rgb = rgb;
if (typeof bgRgb !== 'undefined') exports.bgRgb = bgRgb;
if (typeof hex !== 'undefined') exports.hex = hex;
if (typeof bgHex !== 'undefined') exports.bgHex = bgHex;
if (typeof colorNames !== 'undefined') exports.colorNames = colorNames;
if (typeof styleNames !== 'undefined') exports.styleNames = styleNames;
