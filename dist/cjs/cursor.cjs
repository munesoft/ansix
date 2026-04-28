'use strict';

/**
 * Cursor and terminal control sequences.
 * These return ANSI escape strings — write them to stdout to take effect.
 */

/** Hide the terminal cursor */
const hide = () => '\x1b[?25l';

/** Show the terminal cursor */
const show = () => '\x1b[?25h';

/** Move cursor up N lines */
const up = (n = 1) => `\x1b[${n}A`;

/** Move cursor down N lines */
const down = (n = 1) => `\x1b[${n}B`;

/** Move cursor forward (right) N columns */
const forward = (n = 1) => `\x1b[${n}C`;

/** Move cursor backward (left) N columns */
const backward = (n = 1) => `\x1b[${n}D`;

/** Move cursor to beginning of next line, N lines down */
const nextLine = (n = 1) => `\x1b[${n}E`;

/** Move cursor to beginning of previous line, N lines up */
const prevLine = (n = 1) => `\x1b[${n}F`;

/** Move cursor to absolute column position (1-indexed) */
const column = (col = 1) => `\x1b[${col}G`;

/** Move cursor to absolute row and column (1-indexed) */
const moveTo = (row = 1, col = 1) => `\x1b[${row};${col}H`;

/** Save cursor position (ANSI/VT100) */
const save = () => '\x1b[s';

/** Restore cursor position (ANSI/VT100) */
const restore = () => '\x1b[u';

/** Clear from cursor to end of screen */
const clearScreenDown = () => '\x1b[0J';

/** Clear from cursor to beginning of screen */
const clearScreenUp = () => '\x1b[1J';

/** Clear entire screen */
const clearScreen = () => '\x1b[2J';

/** Clear from cursor to end of line */
const clearLineRight = () => '\x1b[0K';

/** Clear from cursor to beginning of line */
const clearLineLeft = () => '\x1b[1K';

/** Clear entire current line */
const clearLine = () => '\x1b[2K';

/** Scroll up N lines */
const scrollUp = (n = 1) => `\x1b[${n}S`;

/** Scroll down N lines */
const scrollDown = (n = 1) => `\x1b[${n}T`;

/** Enter alternate screen buffer */
const enterAltScreen = () => '\x1b[?1049h';

/** Exit alternate screen buffer */
const exitAltScreen = () => '\x1b[?1049l';

/**
 * Write cursor sequences directly to process.stdout (Node.js only).
 * In browser environments these are no-ops.
 */
function write(sequence) {
  if (typeof process !== 'undefined' && process.stdout && typeof process.stdout.write === 'function') {
    process.stdout.write(sequence);
  }
}


// Named exports
if (typeof hide !== 'undefined') exports.hide = hide;
if (typeof show !== 'undefined') exports.show = show;
if (typeof up !== 'undefined') exports.up = up;
if (typeof down !== 'undefined') exports.down = down;
if (typeof forward !== 'undefined') exports.forward = forward;
if (typeof backward !== 'undefined') exports.backward = backward;
if (typeof nextLine !== 'undefined') exports.nextLine = nextLine;
if (typeof prevLine !== 'undefined') exports.prevLine = prevLine;
if (typeof column !== 'undefined') exports.column = column;
if (typeof moveTo !== 'undefined') exports.moveTo = moveTo;
if (typeof save !== 'undefined') exports.save = save;
if (typeof restore !== 'undefined') exports.restore = restore;
if (typeof clearScreenDown !== 'undefined') exports.clearScreenDown = clearScreenDown;
if (typeof clearScreenUp !== 'undefined') exports.clearScreenUp = clearScreenUp;
if (typeof clearScreen !== 'undefined') exports.clearScreen = clearScreen;
if (typeof clearLineRight !== 'undefined') exports.clearLineRight = clearLineRight;
if (typeof clearLineLeft !== 'undefined') exports.clearLineLeft = clearLineLeft;
if (typeof clearLine !== 'undefined') exports.clearLine = clearLine;
if (typeof scrollUp !== 'undefined') exports.scrollUp = scrollUp;
if (typeof scrollDown !== 'undefined') exports.scrollDown = scrollDown;
if (typeof enterAltScreen !== 'undefined') exports.enterAltScreen = enterAltScreen;
if (typeof exitAltScreen !== 'undefined') exports.exitAltScreen = exitAltScreen;
if (typeof write !== 'undefined') exports.write = write;
