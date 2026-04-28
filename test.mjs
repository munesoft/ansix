/**
 * @munesoft/ansix test suite
 * Run with: node --experimental-vm-modules node_modules/.bin/jest
 * Or: node test.mjs
 */

// We'll run this as plain Node.js ESM for simplicity
import assert from 'assert';

import { has, strip } from './src/ansi.js';
import { ansiRegex } from './src/regex.js';
import { supports, supportsColor } from './src/supports.js';
import { color, bgColor, style, color256, bgColor256, rgb, bgRgb, hex, bgHex } from './src/color.js';
import { width } from './src/width.js';
import { truncate, wrap } from './src/text.js';
import * as cursor from './src/cursor.js';
import { safe, link } from './src/output.js';
import { parse, stringify, pipeline, stripTransform, stripColorsTransform, mapText } from './src/parser.js';

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌ ${name}`);
    console.error(`     ${err.message}`);
    failed++;
  }
}

function eq(a, b) {
  assert.strictEqual(a, b);
}

function ok(v) {
  assert.ok(v);
}

// ─── ANSI detection & stripping ───────────────────────────────────────────────
console.log('\n🔍 ANSI detection & stripping');

test('has() returns true for colored string', () => {
  ok(has('\x1b[31mHello\x1b[0m'));
});

test('has() returns false for plain string', () => {
  ok(!has('Hello World'));
});

test('has() returns false for empty string', () => {
  ok(!has(''));
});

test('strip() removes color codes', () => {
  eq(strip('\x1b[31mHello\x1b[0m'), 'Hello');
});

test('strip() handles multiple codes', () => {
  eq(strip('\x1b[1m\x1b[32mBold Green\x1b[0m'), 'Bold Green');
});

test('strip() is a no-op on plain text', () => {
  eq(strip('Hello World'), 'Hello World');
});

test('strip() handles empty string', () => {
  eq(strip(''), '');
});

test('strip() handles non-string input gracefully', () => {
  eq(strip(null), '');
  eq(strip(undefined), '');
  eq(strip(42), '42');
});

// ─── Color formatting ─────────────────────────────────────────────────────────
console.log('\n🎨 Color formatting');

test('color() wraps text with SGR codes', () => {
  const result = color('red', 'Error');
  ok(result.includes('\x1b[31m'));
  ok(result.includes('Error'));
  ok(result.includes('\x1b[0m'));
});

test('color() round-trip: strip gives back original text', () => {
  eq(strip(color('green', 'OK')), 'OK');
});

test('bgColor() wraps with background code', () => {
  const result = bgColor('blue', 'note');
  ok(result.includes('\x1b[44m'));
  eq(strip(result), 'note');
});

test('style() bold', () => {
  const result = style('bold', 'Title');
  ok(result.includes('\x1b[1m'));
  eq(strip(result), 'Title');
});

test('color256() uses 256-palette codes', () => {
  const result = color256(200, 'pink');
  ok(result.includes('\x1b[38;5;200m'));
  eq(strip(result), 'pink');
});

test('color256() throws on out-of-range index', () => {
  assert.throws(() => color256(256, 'x'), RangeError);
  assert.throws(() => color256(-1, 'x'), RangeError);
});

test('bgColor256() uses 256-palette background codes', () => {
  const result = bgColor256(100, 'text');
  ok(result.includes('\x1b[48;5;100m'));
});

test('rgb() uses truecolor codes', () => {
  const result = rgb(255, 100, 0, 'orange');
  ok(result.includes('\x1b[38;2;255;100;0m'));
  eq(strip(result), 'orange');
});

test('bgRgb() uses truecolor background codes', () => {
  const result = bgRgb(0, 0, 255, 'blue bg');
  ok(result.includes('\x1b[48;2;0;0;255m'));
});

test('hex() parses #rrggbb and applies truecolor', () => {
  const result = hex('#ff6600', 'link');
  ok(result.includes('\x1b[38;2;255;102;0m'));
  eq(strip(result), 'link');
});

test('hex() works without leading #', () => {
  const result = hex('00ff00', 'go');
  ok(result.includes('\x1b[38;2;0;255;0m'));
});

test('hex() throws on invalid hex', () => {
  assert.throws(() => hex('zzz', 'x'), Error);
});

test('bgHex() applies HEX background', () => {
  const result = bgHex('#123456', 'text');
  ok(result.includes('\x1b[48;2;18;52;86m'));
});

// ─── Width ────────────────────────────────────────────────────────────────────
console.log('\n📏 Width calculation');

test('width() counts ASCII chars as 1', () => {
  eq(width('Hello'), 5);
});

test('width() ignores ANSI codes', () => {
  eq(width('\x1b[31mHello\x1b[0m'), 5);
});

test('width() counts CJK as 2', () => {
  eq(width('你好'), 4);
});

test('width() counts emoji as 2', () => {
  eq(width('🚀'), 2);
});

test('width() handles mixed', () => {
  eq(width('Hi 你'), 5); // H(1)+i(1)+space(1)+你(2)
});

test('width() returns 0 for empty string', () => {
  eq(width(''), 0);
});

// ─── Truncate ─────────────────────────────────────────────────────────────────
console.log('\n✂️  Truncate');

test('truncate() leaves short strings unchanged', () => {
  eq(truncate('Hello', 10), 'Hello');
});

test('truncate() cuts long strings and appends ellipsis', () => {
  const result = truncate('Hello World', 8);
  ok(result.length <= 10);
  ok(result.endsWith('…'));
});

test('truncate() respects ANSI codes (strip gives correct visual width)', () => {
  const colored = color('red', 'Hello World');
  const result = truncate(colored, 7);
  ok(width(result) <= 8); // 7 + 1 ellipsis
});

test('truncate() custom ellipsis', () => {
  const result = truncate('Hello World', 7, { ellipsis: '...' });
  ok(result.endsWith('...'));
});

// ─── Wrap ─────────────────────────────────────────────────────────────────────
console.log('\n🔀 Wrap');

test('wrap() leaves short strings unchanged', () => {
  eq(wrap('Hello', 40), 'Hello');
});

test('wrap() splits at word boundaries', () => {
  const result = wrap('Hello World Foo Bar', 10);
  const lines = result.split('\n');
  ok(lines.length > 1);
  for (const line of lines) {
    ok(width(line) <= 10);
  }
});

test('wrap() preserves existing newlines', () => {
  const result = wrap('Hello\nWorld', 40);
  ok(result.includes('\n'));
});

test('wrap() hard mode breaks mid-word', () => {
  const result = wrap('Superlongword', 5, { hard: true });
  const lines = result.split('\n');
  for (const line of lines) {
    ok(line.length <= 5);
  }
});

// ─── Cursor ───────────────────────────────────────────────────────────────────
console.log('\n🖱️  Cursor');

test('cursor.hide() returns correct sequence', () => {
  eq(cursor.hide(), '\x1b[?25l');
});

test('cursor.show() returns correct sequence', () => {
  eq(cursor.show(), '\x1b[?25h');
});

test('cursor.up() returns correct sequence', () => {
  eq(cursor.up(3), '\x1b[3A');
});

test('cursor.moveTo() returns correct sequence', () => {
  eq(cursor.moveTo(5, 10), '\x1b[5;10H');
});

test('cursor.clearScreen() returns correct sequence', () => {
  eq(cursor.clearScreen(), '\x1b[2J');
});

test('cursor.enterAltScreen() returns correct sequence', () => {
  eq(cursor.enterAltScreen(), '\x1b[?1049h');
});

// ─── Safe output ──────────────────────────────────────────────────────────────
console.log('\n🛡️  Safe output');

test('safe() returns a string', () => {
  ok(typeof safe(color('red', 'test')) === 'string');
});

test('safe() stripped result contains the original text', () => {
  ok(safe(color('green', 'hello')).includes('hello'));
});

// ─── Link ─────────────────────────────────────────────────────────────────────
console.log('\n🔗 Hyperlinks');

test('link() with force=true returns OSC 8 sequence', () => {
  const result = link('Click', 'https://example.com', { force: true });
  ok(result.includes('\x1b]8;;'));
  ok(result.includes('Click'));
});

test('link() without force falls back gracefully to text', () => {
  // In CI/test environments without truecolor, returns plain text
  const result = link('Click', 'https://example.com');
  ok(result.includes('Click'));
});

// ─── Parser ───────────────────────────────────────────────────────────────────
console.log('\n🔬 Parser');

test('parse() returns text tokens for plain string', () => {
  const tokens = parse('Hello');
  eq(tokens.length, 1);
  eq(tokens[0].type, 'text');
  eq(tokens[0].value, 'Hello');
});

test('parse() returns mixed tokens for colored string', () => {
  const tokens = parse('\x1b[31mHello\x1b[0m');
  ok(tokens.some(t => t.type === 'ansi'));
  ok(tokens.some(t => t.type === 'text'));
});

test('parse() classifies SGR tokens correctly', () => {
  const tokens = parse('\x1b[31mHello\x1b[0m');
  const ansiTokens = tokens.filter(t => t.type === 'ansi');
  ok(ansiTokens.every(t => t.kind === 'sgr'));
});

test('stringify() reconstructs original string', () => {
  const original = '\x1b[31mHello\x1b[0m World';
  eq(stringify(parse(original)), original);
});

test('pipeline() with stripTransform removes ANSI', () => {
  const process = pipeline(stripTransform);
  eq(process('\x1b[31mHello\x1b[0m'), 'Hello');
});

test('pipeline() with mapText uppercases text', () => {
  const process = pipeline(mapText(t => t.toUpperCase()));
  eq(process('\x1b[31mhello\x1b[0m'), '\x1b[31mHELLO\x1b[0m');
});

test('pipeline() chains multiple transforms', () => {
  const process = pipeline(
    mapText(t => t.toUpperCase()),
    stripColorsTransform
  );
  eq(process('\x1b[31mhello\x1b[0m'), 'HELLO');
});

test('stripColorsTransform removes SGR but keeps text', () => {
  const tokens = parse('\x1b[31mHello\x1b[0m');
  const stripped = stripColorsTransform(tokens);
  ok(!stripped.some(t => t.type === 'ansi' && t.kind === 'sgr'));
  ok(stripped.some(t => t.type === 'text'));
});

// ─── Results ──────────────────────────────────────────────────────────────────
console.log(`\n${'─'.repeat(40)}`);
console.log(`  ${passed} passed, ${failed} failed`);
console.log(`${'─'.repeat(40)}\n`);

if (failed > 0) process.exit(1);
