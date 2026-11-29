#!/usr/bin/env node
// Zero-dependency file://-safe Base64 asset bundler for Canvas Motion Studio.
// Usage:
//   node bundle-asset.js <input-file> <asset-key> <output-js-file> [--manifest <manifest.js>]
'use strict';

const fs = require('fs');
const path = require('path');

const MIME_MAP = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
  '.bmp': 'image/bmp',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.m4a': 'audio/mp4',
  '.aac': 'audio/aac',
  '.flac': 'audio/flac',
  '.webm': 'audio/webm'
};

function fail(msg) {
  console.error(`[bundle-asset] Error: ${msg}`);
  process.exit(1);
}

const args = process.argv.slice(2);
let manifestPath = null;
const positional = [];

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--manifest' && args[i + 1]) {
    manifestPath = args[++i];
  } else if (args[i] === '-h' || args[i] === '--help') {
    console.log('Usage: node bundle-asset.js <input-file> <asset-key> <output-js-file> [--manifest <manifest.js>]');
    process.exit(0);
  } else {
    positional.push(args[i]);
  }
}

if (positional.length < 3) {
  fail('Expected 3 arguments: <input-file> <asset-key> <output-js-file> [--manifest <manifest.js>]');
}

const [inputPath, assetKey, outputPath] = positional;

if (!fs.existsSync(inputPath)) {
  fail(`Input file not found: ${inputPath}`);
}
if (!/^[A-Za-z0-9._-]+$/.test(assetKey)) {
  fail(`Invalid asset key "${assetKey}". Use letters, numbers, dots, hyphens, or underscores.`);
}

const ext = path.extname(inputPath).toLowerCase();
const mime = MIME_MAP[ext];
if (!mime) {
  fail(`Unsupported file extension "${ext}". Supported: ${Object.keys(MIME_MAP).join(', ')}`);
}

const buf = fs.readFileSync(inputPath);
const dataUrl = `data:${mime};base64,${buf.toString('base64')}`;
const outDir = path.dirname(path.resolve(outputPath));
fs.mkdirSync(outDir, { recursive: true });

const jsContent =
  `// Auto-generated file://-safe asset (${mime}, ${(buf.length / 1024).toFixed(1)} KB)\n` +
  `window.CanvasMotionStudio.registerAsset(${JSON.stringify(assetKey)}, ${JSON.stringify(dataUrl)});\n`;

fs.writeFileSync(outputPath, jsContent, 'utf8');

let manifestNote = '';
if (manifestPath && fs.existsSync(manifestPath)) {
  const studioRoot = path.dirname(path.dirname(path.resolve(manifestPath)));
  const relEntry = path.relative(studioRoot, path.resolve(outputPath)).replace(/\\/g, '/');
  const manifestSrc = fs.readFileSync(manifestPath, 'utf8');
  if (!manifestSrc.includes(`'${relEntry}'`) && !manifestSrc.includes(`"${relEntry}"`)) {
    const updated = manifestSrc.replace(
      /(window\.CANVAS_MOTION_MANIFEST\s*=\s*\[)/,
      `$1\n  '${relEntry}',`
    );
    if (updated !== manifestSrc) {
      fs.writeFileSync(manifestPath, updated, 'utf8');
      manifestNote = ` (registered '${relEntry}' in manifest.js)`;
    }
  } else {
    manifestNote = ` ('${relEntry}' already in manifest.js)`;
  }
}

const kb = (buf.length / 1024).toFixed(1);
console.log(`OK: bundled "${assetKey}" (${mime}, ${kb} KB) -> ${outputPath}${manifestNote}`);
if (buf.length > 2 * 1024 * 1024) {
  console.warn(`[bundle-asset] Warning: asset is ${(buf.length / (1024 * 1024)).toFixed(2)} MB; consider resizing/compressing large files for smoother browser performance.`);
}
