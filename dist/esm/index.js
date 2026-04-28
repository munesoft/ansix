/**
 * @munesoft/ansix
 * The modern ANSI and terminal toolkit for Node.js and browser.
 */

// ─── Core ─────────────────────────────────────────────────────────────────────
export { has, strip } from './ansi.js';
export { ansiRegex, sgrRegex, hyperlinkRegex } from './regex.js';

// ─── Terminal capabilities ────────────────────────────────────────────────────
export { supports, supportsColor } from './supports.js';

// ─── Color formatting ─────────────────────────────────────────────────────────
export {
  color, bgColor, style,
  color256, bgColor256,
  rgb, bgRgb,
  hex, bgHex,
  colorNames, styleNames,
} from './color.js';

// ─── Width / layout ───────────────────────────────────────────────────────────
export { width } from './width.js';
export { truncate, wrap } from './text.js';

// ─── Cursor ───────────────────────────────────────────────────────────────────
import * as cursor from './cursor.js';
export { cursor };

// ─── Output ───────────────────────────────────────────────────────────────────
export { safe, link } from './output.js';

// ─── Parser / pipeline ────────────────────────────────────────────────────────
export {
  parse, stringify, pipeline,
  stripTransform, stripColorsTransform, mapText,
} from './parser.js';

// ─── Default export (namespace object) ───────────────────────────────────────
import { has, strip } from './ansi.js';
import { ansiRegex, sgrRegex, hyperlinkRegex } from './regex.js';
import { supports, supportsColor } from './supports.js';
import { color, bgColor, style, color256, bgColor256, rgb, bgRgb, hex, bgHex, colorNames, styleNames } from './color.js';
import { width } from './width.js';
import { truncate, wrap } from './text.js';
import { safe, link } from './output.js';
import { parse, stringify, pipeline, stripTransform, stripColorsTransform, mapText } from './parser.js';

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

export default ansix;
