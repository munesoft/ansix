import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'fs';
import { join } from 'path';

const SRC = './src';
function mkdir(d) { mkdirSync(d, { recursive: true }); }
function read(f) { return readFileSync(f, 'utf8'); }
function write(f, c) { writeFileSync(f, c, 'utf8'); console.log(`  wrote ${f}`); }
function srcFiles() { return readdirSync(SRC).filter(f => f.endsWith('.js')); }

function esmToCjs(src) {
  let s = src;

  // 1. Rewrite all .js extension imports/exports to .cjs (in path strings)
  s = s.replace(/(from\s*'[^']+)\.js'/g, "$1.cjs'");

  // 2. export { ... } from './mod.cjs'  (multi-line)
  s = s.replace(/export\s*\{([^}]+)\}\s*from\s*'([^']+)'\s*;?/gs, (_, names, path) => {
    const v = '_r_' + path.replace(/[^a-zA-Z0-9]/g, '_');
    const bindings = names.split(',').map(n => n.trim()).filter(Boolean).map(n => {
      const [orig, alias] = n.split(/\s+as\s+/);
      return `exports.${(alias||orig).trim()} = ${v}.${orig.trim()};`;
    }).join('\n');
    return `const ${v} = require('${path}');\n${bindings}`;
  });

  // 3. import { ... } from './mod.cjs'  (multi-line)
  s = s.replace(/import\s*\{([^}]+)\}\s*from\s*'([^']+)'\s*;?/gs, (_, names, path) => {
    const v = '_i_' + path.replace(/[^a-zA-Z0-9]/g, '_');
    const bindings = names.split(',').map(n => n.trim()).filter(Boolean).map(n => {
      const [orig, alias] = n.split(/\s+as\s+/);
      return `const ${(alias||orig).trim()} = ${v}.${orig.trim()};`;
    }).join('\n');
    return `const ${v} = require('${path}');\n${bindings}`;
  });

  // 4. import * as foo from './mod.cjs'
  s = s.replace(/import\s*\*\s*as\s+(\w+)\s+from\s*'([^']+)'\s*;?/g, (_, name, path) =>
    `const ${name} = require('${path}');`);

  // 5. import foo from './mod.cjs'
  s = s.replace(/import\s+(\w+)\s+from\s*'([^']+)'\s*;?/g, (_, name, path) =>
    `const ${name} = require('${path}');`);

  // 6. export { a, b } (local, no from) — now all 'from' ones are gone
  s = s.replace(/export\s*\{([^}]+)\}\s*;?/g, (_, names) =>
    names.split(',').map(n => n.trim()).filter(Boolean).map(n => {
      const [orig, alias] = n.split(/\s+as\s+/);
      return `exports.${(alias||orig).trim()} = ${orig.trim()};`;
    }).join('\n'));

  // 7. export default <name>
  s = s.replace(/export\s+default\s+(\w+)\s*;?/g, (_, name) =>
    `exports.default = ${name};\nmodule.exports = Object.assign(${name}, exports);\nmodule.exports.default = ${name};`);

  // 8. export const/let/var/function/class — strip the export keyword, collect names
  const exportedNames = new Set();
  s = s.replace(/export\s+((?:const|let|var|function|class)\s+(\w+))/g, (_, rest, name) => {
    exportedNames.add(name);
    return rest;
  });

  // 9. Add 'use strict' header
  s = `'use strict';\n\n` + s;

  // 10. Append named exports
  if (exportedNames.size > 0) {
    s += '\n\n// Named exports\n';
    for (const name of exportedNames) {
      s += `if (typeof ${name} !== 'undefined') exports.${name} = ${name};\n`;
    }
  }

  return s;
}

function buildESM() {
  mkdir('./dist/esm');
  for (const f of srcFiles()) write(join('./dist/esm', f), read(join(SRC, f)));
}

function buildCJS() {
  mkdir('./dist/cjs');
  for (const f of srcFiles()) {
    write(join('./dist/cjs', f.replace(/\.js$/, '.cjs')), esmToCjs(read(join(SRC, f))));
  }
}

function buildTypes() {
  mkdir('./dist/types');
  const dts = read(join(SRC, 'index.d.ts'));
  write('./dist/types/index.d.ts', dts);
  write('./dist/types/index.d.cts', dts);
}

if (existsSync('./dist')) rmSync('./dist', { recursive: true });
console.log('\n🔨 Building @munesoft/ansix...\n');
console.log('📦 ESM:'); buildESM();
console.log('\n📦 CJS:'); buildCJS();
console.log('\n📘 Types:'); buildTypes();
console.log('\n✅ Build complete.\n');
