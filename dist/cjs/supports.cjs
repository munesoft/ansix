'use strict';

/**
 * Terminal capability detection.
 * Works in Node.js (process.env, process.stdout) and browser environments.
 */

const IS_BROWSER = typeof window !== 'undefined' && typeof process === 'undefined';

/**
 * @typedef {'none' | 'basic' | '256' | 'truecolor'} ColorLevel
 */

/**
 * Detect the color support level of the current environment.
 * @returns {{ level: ColorLevel, hasBasic: boolean, has256: boolean, hasTruecolor: boolean }}
 */
function supports() {
  if (IS_BROWSER) {
    // Browsers support truecolor via CSS, but not ANSI in the DOM.
    // In DevTools console, most modern browsers support basic color.
    return {
      level: 'basic',
      hasBasic: true,
      has256: false,
      hasTruecolor: false,
      isBrowser: true,
    };
  }

  // Node.js environment
  const env = (typeof process !== 'undefined' && process.env) ? process.env : {};
  const stdout = (typeof process !== 'undefined' && process.stdout) ? process.stdout : null;

  // Explicit disable flags
  if ('NO_COLOR' in env || env.TERM === 'dumb') {
    return { level: 'none', hasBasic: false, has256: false, hasTruecolor: false, isBrowser: false };
  }

  // Forced flags
  if ('FORCE_COLOR' in env) {
    const forced = env.FORCE_COLOR;
    if (forced === '0') return { level: 'none', hasBasic: false, has256: false, hasTruecolor: false, isBrowser: false };
    if (forced === '1') return { level: 'basic', hasBasic: true, has256: false, hasTruecolor: false, isBrowser: false };
    if (forced === '2') return { level: '256', hasBasic: true, has256: true, hasTruecolor: false, isBrowser: false };
    if (forced === '3') return { level: 'truecolor', hasBasic: true, has256: true, hasTruecolor: true, isBrowser: false };
  }

  // CI environments
  if ('CI' in env) {
    const ciVars = ['TRAVIS', 'CIRCLECI', 'APPVEYOR', 'GITLAB_CI', 'GITHUB_ACTIONS', 'BUILDKITE', 'DRONE'];
    if (ciVars.some(v => v in env)) {
      return { level: 'basic', hasBasic: true, has256: false, hasTruecolor: false, isBrowser: false };
    }
  }

  // COLORTERM env var (truecolor)
  if (env.COLORTERM === 'truecolor' || env.COLORTERM === '24bit') {
    return { level: 'truecolor', hasBasic: true, has256: true, hasTruecolor: true, isBrowser: false };
  }

  // TERM_PROGRAM
  const termProgram = env.TERM_PROGRAM;
  if (termProgram === 'iTerm.app') {
    const version = parseInt((env.TERM_PROGRAM_VERSION || '').split('.')[0], 10);
    if (version >= 3) return { level: 'truecolor', hasBasic: true, has256: true, hasTruecolor: true, isBrowser: false };
    return { level: '256', hasBasic: true, has256: true, hasTruecolor: false, isBrowser: false };
  }
  if (termProgram === 'Hyper' || termProgram === 'Apple_Terminal') {
    return { level: '256', hasBasic: true, has256: true, hasTruecolor: false, isBrowser: false };
  }

  // TERM
  const term = env.TERM || '';
  if (/-256(color)?$/i.test(term)) {
    return { level: '256', hasBasic: true, has256: true, hasTruecolor: false, isBrowser: false };
  }
  if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(term)) {
    return { level: 'basic', hasBasic: true, has256: false, hasTruecolor: false, isBrowser: false };
  }

  // stdout.hasColors() (Node 12+)
  if (stdout && typeof stdout.hasColors === 'function') {
    if (stdout.hasColors(16777216)) return { level: 'truecolor', hasBasic: true, has256: true, hasTruecolor: true, isBrowser: false };
    if (stdout.hasColors(256)) return { level: '256', hasBasic: true, has256: true, hasTruecolor: false, isBrowser: false };
    if (stdout.hasColors()) return { level: 'basic', hasBasic: true, has256: false, hasTruecolor: false, isBrowser: false };
  }

  return { level: 'none', hasBasic: false, has256: false, hasTruecolor: false, isBrowser: false };
}

/**
 * Check if the environment supports any color output.
 * @returns {boolean}
 */
function supportsColor() {
  return supports().level !== 'none';
}


// Named exports
if (typeof supports !== 'undefined') exports.supports = supports;
if (typeof supportsColor !== 'undefined') exports.supportsColor = supportsColor;
