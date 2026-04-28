/**
 * @munesoft/ansix — TypeScript declarations
 */

// ─── Regex ────────────────────────────────────────────────────────────────────

/** Returns a RegExp matching all ANSI escape sequences. */
export declare function ansiRegex(): RegExp;

/** Returns a RegExp matching only SGR (color/style) sequences. */
export declare function sgrRegex(): RegExp;

/** Returns a RegExp matching OSC 8 hyperlink sequences. */
export declare function hyperlinkRegex(): RegExp;

// ─── ANSI detection & stripping ───────────────────────────────────────────────

/** Returns true if the string contains any ANSI escape sequences. */
export declare function has(text: string): boolean;

/** Strips all ANSI escape sequences from a string. */
export declare function strip(text: string): string;

// ─── Terminal capabilities ────────────────────────────────────────────────────

export type ColorLevel = 'none' | 'basic' | '256' | 'truecolor';

export interface ColorSupport {
  level: ColorLevel;
  hasBasic: boolean;
  has256: boolean;
  hasTruecolor: boolean;
  isBrowser: boolean;
}

/** Detect the terminal's color support level. */
export declare function supports(): ColorSupport;

/** Returns true if the environment supports any color output. */
export declare function supportsColor(): boolean;

// ─── Color formatting ─────────────────────────────────────────────────────────

export type NamedColor =
  | 'black' | 'red' | 'green' | 'yellow' | 'blue'
  | 'magenta' | 'cyan' | 'white' | 'gray' | 'grey'
  | 'brightRed' | 'brightGreen' | 'brightYellow' | 'brightBlue'
  | 'brightMagenta' | 'brightCyan' | 'brightWhite';

export type StyleName =
  | 'bold' | 'dim' | 'italic' | 'underline'
  | 'blink' | 'inverse' | 'hidden' | 'strikethrough';

/** Apply a named foreground color. */
export declare function color(colorName: NamedColor | string, text: string): string;

/** Apply a named background color. */
export declare function bgColor(colorName: NamedColor | string, text: string): string;

/** Apply a text style (bold, italic, underline, etc.) */
export declare function style(styleName: StyleName | string, text: string): string;

/** Apply a 256-palette foreground color (index 0–255). */
export declare function color256(index: number, text: string): string;

/** Apply a 256-palette background color (index 0–255). */
export declare function bgColor256(index: number, text: string): string;

/** Apply a truecolor (24-bit) RGB foreground color. */
export declare function rgb(r: number, g: number, b: number, text: string): string;

/** Apply a truecolor (24-bit) RGB background color. */
export declare function bgRgb(r: number, g: number, b: number, text: string): string;

/** Apply a HEX foreground color (e.g. '#ff6600'). */
export declare function hex(hexColor: string, text: string): string;

/** Apply a HEX background color. */
export declare function bgHex(hexColor: string, text: string): string;

/** All supported named foreground color names. */
export declare const colorNames: string[];

/** All supported style names. */
export declare const styleNames: string[];

// ─── Width & layout ───────────────────────────────────────────────────────────

/**
 * Calculate the visual display width of a string,
 * ignoring ANSI codes and accounting for wide Unicode/emoji.
 */
export declare function width(text: string): number;

export interface TruncateOptions {
  /** Ellipsis appended when text is truncated. Default: '…' */
  ellipsis?: string;
}

/** Truncate text to a maximum visual width, preserving ANSI codes. */
export declare function truncate(text: string, maxWidth: number, options?: TruncateOptions): string;

export interface WrapOptions {
  /** Hard wrap: break mid-word if necessary. Default: false */
  hard?: boolean;
  /** Trim leading whitespace on wrapped lines. Default: true */
  trim?: boolean;
}

/** Wrap text to a maximum number of columns per line, preserving ANSI codes. */
export declare function wrap(text: string, columns: number, options?: WrapOptions): string;

// ─── Cursor ───────────────────────────────────────────────────────────────────

export declare namespace cursor {
  /** Hide the terminal cursor. Returns the escape sequence. */
  function hide(): string;
  /** Show the terminal cursor. Returns the escape sequence. */
  function show(): string;
  /** Move cursor up N lines. */
  function up(n?: number): string;
  /** Move cursor down N lines. */
  function down(n?: number): string;
  /** Move cursor forward (right) N columns. */
  function forward(n?: number): string;
  /** Move cursor backward (left) N columns. */
  function backward(n?: number): string;
  /** Move to beginning of next line, N lines down. */
  function nextLine(n?: number): string;
  /** Move to beginning of previous line, N lines up. */
  function prevLine(n?: number): string;
  /** Move to absolute column (1-indexed). */
  function column(col?: number): string;
  /** Move to absolute row and column (1-indexed). */
  function moveTo(row?: number, col?: number): string;
  /** Save cursor position. */
  function save(): string;
  /** Restore cursor position. */
  function restore(): string;
  /** Clear from cursor to end of screen. */
  function clearScreenDown(): string;
  /** Clear from cursor to beginning of screen. */
  function clearScreenUp(): string;
  /** Clear entire screen. */
  function clearScreen(): string;
  /** Clear from cursor to end of current line. */
  function clearLineRight(): string;
  /** Clear from cursor to beginning of current line. */
  function clearLineLeft(): string;
  /** Clear entire current line. */
  function clearLine(): string;
  /** Scroll up N lines. */
  function scrollUp(n?: number): string;
  /** Scroll down N lines. */
  function scrollDown(n?: number): string;
  /** Enter alternate screen buffer. */
  function enterAltScreen(): string;
  /** Exit alternate screen buffer. */
  function exitAltScreen(): string;
  /** Write a sequence directly to process.stdout (Node.js only). */
  function write(sequence: string): void;
}

// ─── Output ───────────────────────────────────────────────────────────────────

/**
 * Safely output text for the current environment.
 * Strips ANSI codes when the terminal or environment doesn't support them.
 */
export declare function safe(text: string): string;

export interface LinkOptions {
  /** Force hyperlink output even without detected terminal support. */
  force?: boolean;
}

/** Create an OSC 8 terminal hyperlink. Falls back to plain text if unsupported. */
export declare function link(text: string, url: string, options?: LinkOptions): string;

// ─── Parser / pipeline ────────────────────────────────────────────────────────

export type AnsiKind = 'sgr' | 'cursor' | 'osc' | 'other';

export interface TextToken {
  type: 'text';
  value: string;
}

export interface AnsiToken {
  type: 'ansi';
  value: string;
  kind: AnsiKind;
}

export type Token = TextToken | AnsiToken;

/** Parse a string into a stream of text and ANSI tokens. */
export declare function parse(text: string): Token[];

/** Reconstruct a string from a token array. */
export declare function stringify(tokens: Token[]): string;

/** Create a transform pipeline that processes a string through multiple token transforms. */
export declare function pipeline(...transforms: Array<(tokens: Token[]) => Token[]>): (text: string) => string;

/** Built-in transform: strip all ANSI tokens. */
export declare function stripTransform(tokens: Token[]): Token[];

/** Built-in transform: strip only SGR (color/style) tokens. */
export declare function stripColorsTransform(tokens: Token[]): Token[];

/** Built-in transform: apply a function to all text token values. */
export declare function mapText(fn: (text: string) => string): (tokens: Token[]) => Token[];

// ─── Default export ───────────────────────────────────────────────────────────

export interface Ansix {
  has: typeof has;
  strip: typeof strip;
  ansiRegex: typeof ansiRegex;
  sgrRegex: typeof sgrRegex;
  hyperlinkRegex: typeof hyperlinkRegex;
  supports: typeof supports;
  supportsColor: typeof supportsColor;
  color: typeof color;
  bgColor: typeof bgColor;
  style: typeof style;
  color256: typeof color256;
  bgColor256: typeof bgColor256;
  rgb: typeof rgb;
  bgRgb: typeof bgRgb;
  hex: typeof hex;
  bgHex: typeof bgHex;
  colorNames: typeof colorNames;
  styleNames: typeof styleNames;
  width: typeof width;
  truncate: typeof truncate;
  wrap: typeof wrap;
  cursor: typeof cursor;
  safe: typeof safe;
  link: typeof link;
  parse: typeof parse;
  stringify: typeof stringify;
  pipeline: typeof pipeline;
  stripTransform: typeof stripTransform;
  stripColorsTransform: typeof stripColorsTransform;
  mapText: typeof mapText;
}

declare const ansix: Ansix;
export default ansix;
