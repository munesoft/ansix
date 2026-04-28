/**
 * Cursor and terminal control sequences.
 * These return ANSI escape strings — write them to stdout to take effect.
 */

/** Hide the terminal cursor */
export const hide = () => '\x1b[?25l';

/** Show the terminal cursor */
export const show = () => '\x1b[?25h';

/** Move cursor up N lines */
export const up = (n = 1) => `\x1b[${n}A`;

/** Move cursor down N lines */
export const down = (n = 1) => `\x1b[${n}B`;

/** Move cursor forward (right) N columns */
export const forward = (n = 1) => `\x1b[${n}C`;

/** Move cursor backward (left) N columns */
export const backward = (n = 1) => `\x1b[${n}D`;

/** Move cursor to beginning of next line, N lines down */
export const nextLine = (n = 1) => `\x1b[${n}E`;

/** Move cursor to beginning of previous line, N lines up */
export const prevLine = (n = 1) => `\x1b[${n}F`;

/** Move cursor to absolute column position (1-indexed) */
export const column = (col = 1) => `\x1b[${col}G`;

/** Move cursor to absolute row and column (1-indexed) */
export const moveTo = (row = 1, col = 1) => `\x1b[${row};${col}H`;

/** Save cursor position (ANSI/VT100) */
export const save = () => '\x1b[s';

/** Restore cursor position (ANSI/VT100) */
export const restore = () => '\x1b[u';

/** Clear from cursor to end of screen */
export const clearScreenDown = () => '\x1b[0J';

/** Clear from cursor to beginning of screen */
export const clearScreenUp = () => '\x1b[1J';

/** Clear entire screen */
export const clearScreen = () => '\x1b[2J';

/** Clear from cursor to end of line */
export const clearLineRight = () => '\x1b[0K';

/** Clear from cursor to beginning of line */
export const clearLineLeft = () => '\x1b[1K';

/** Clear entire current line */
export const clearLine = () => '\x1b[2K';

/** Scroll up N lines */
export const scrollUp = (n = 1) => `\x1b[${n}S`;

/** Scroll down N lines */
export const scrollDown = (n = 1) => `\x1b[${n}T`;

/** Enter alternate screen buffer */
export const enterAltScreen = () => '\x1b[?1049h';

/** Exit alternate screen buffer */
export const exitAltScreen = () => '\x1b[?1049l';

/**
 * Write cursor sequences directly to process.stdout (Node.js only).
 * In browser environments these are no-ops.
 */
export function write(sequence) {
  if (typeof process !== 'undefined' && process.stdout && typeof process.stdout.write === 'function') {
    process.stdout.write(sequence);
  }
}
