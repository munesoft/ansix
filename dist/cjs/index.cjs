'use strict';

/**
 * @munesoft/ansix
 * The modern ANSI and terminal toolkit for Node.js and browser.
 */

// ─── Core ─────────────────────────────────────────────────────────────────────
const _r___ansi_cjs = require('./ansi.cjs');
exports.has = _r___ansi_cjs.has;
exports.strip = _r___ansi_cjs.strip;
const _r___regex_cjs = require('./regex.cjs');
exports.ansiRegex = _r___regex_cjs.ansiRegex;
exports.sgrRegex = _r___regex_cjs.sgrRegex;
exports.hyperlinkRegex = _r___regex_cjs.hyperlinkRegex;

// ─── Terminal capabilities ────────────────────────────────────────────────────
const _r___supports_cjs = require('./supports.cjs');
exports.supports = _r___supports_cjs.supports;
exports.supportsColor = _r___supports_cjs.supportsColor;

// ─── Color formatting ─────────────────────────────────────────────────────────
const _r___color_cjs = require('./color.cjs');
exports.color = _r___color_cjs.color;
exports.bgColor = _r___color_cjs.bgColor;
exports.style = _r___color_cjs.style;
exports.color256 = _r___color_cjs.color256;
exports.bgColor256 = _r___color_cjs.bgColor256;
exports.rgb = _r___color_cjs.rgb;
exports.bgRgb = _r___color_cjs.bgRgb;
exports.hex = _r___color_cjs.hex;
exports.bgHex = _r___color_cjs.bgHex;
exports.colorNames = _r___color_cjs.colorNames;
exports.styleNames = _r___color_cjs.styleNames;

// ─── Width / layout ───────────────────────────────────────────────────────────
const _r___width_cjs = require('./width.cjs');
exports.width = _r___width_cjs.width;
const _r___text_cjs = require('./text.cjs');
exports.truncate = _r___text_cjs.truncate;
exports.wrap = _r___text_cjs.wrap;

// ─── Cursor ───────────────────────────────────────────────────────────────────
const cursor = require('./cursor.cjs');
exports.cursor = cursor;

// ─── Output ───────────────────────────────────────────────────────────────────
const _r___output_cjs = require('./output.cjs');
exports.safe = _r___output_cjs.safe;
exports.link = _r___output_cjs.link;

// ─── Parser / pipeline ────────────────────────────────────────────────────────
const _r___parser_cjs = require('./parser.cjs');
exports.parse = _r___parser_cjs.parse;
exports.stringify = _r___parser_cjs.stringify;
exports.pipeline = _r___parser_cjs.pipeline;
exports.stripTransform = _r___parser_cjs.stripTransform;
exports.stripColorsTransform = _r___parser_cjs.stripColorsTransform;
exports.mapText = _r___parser_cjs.mapText;

// ─── Default export (namespace object) ───────────────────────────────────────
const _i___ansi_cjs = require('./ansi.cjs');
const has = _i___ansi_cjs.has;
const strip = _i___ansi_cjs.strip;
const _i___regex_cjs = require('./regex.cjs');
const ansiRegex = _i___regex_cjs.ansiRegex;
const sgrRegex = _i___regex_cjs.sgrRegex;
const hyperlinkRegex = _i___regex_cjs.hyperlinkRegex;
const _i___supports_cjs = require('./supports.cjs');
const supports = _i___supports_cjs.supports;
const supportsColor = _i___supports_cjs.supportsColor;
const _i___color_cjs = require('./color.cjs');
const color = _i___color_cjs.color;
const bgColor = _i___color_cjs.bgColor;
const style = _i___color_cjs.style;
const color256 = _i___color_cjs.color256;
const bgColor256 = _i___color_cjs.bgColor256;
const rgb = _i___color_cjs.rgb;
const bgRgb = _i___color_cjs.bgRgb;
const hex = _i___color_cjs.hex;
const bgHex = _i___color_cjs.bgHex;
const colorNames = _i___color_cjs.colorNames;
const styleNames = _i___color_cjs.styleNames;
const _i___width_cjs = require('./width.cjs');
const width = _i___width_cjs.width;
const _i___text_cjs = require('./text.cjs');
const truncate = _i___text_cjs.truncate;
const wrap = _i___text_cjs.wrap;
const _i___output_cjs = require('./output.cjs');
const safe = _i___output_cjs.safe;
const link = _i___output_cjs.link;
const _i___parser_cjs = require('./parser.cjs');
const parse = _i___parser_cjs.parse;
const stringify = _i___parser_cjs.stringify;
const pipeline = _i___parser_cjs.pipeline;
const stripTransform = _i___parser_cjs.stripTransform;
const stripColorsTransform = _i___parser_cjs.stripColorsTransform;
const mapText = _i___parser_cjs.mapText;

const ansix = {
  // Detection & stripping
  has,
  strip,
  ansiRegex,
  sgrRegex,
  hyperlinkRegex,

  // Terminal capabilities
  supports,
  supportsColor,

  // Color formatting
  color,
  bgColor,
  style,
  color256,
  bgColor256,
  rgb,
  bgRgb,
  hex,
  bgHex,
  colorNames,
  styleNames,

  // Width & layout
  width,
  truncate,
  wrap,

  // Cursor
  cursor,

  // Output
  safe,
  link,

  // Parser / pipeline
  parse,
  stringify,
  pipeline,
  stripTransform,
  stripColorsTransform,
  mapText,
};

exports.default = ansix;
module.exports = Object.assign(ansix, exports);
module.exports.default = ansix;
