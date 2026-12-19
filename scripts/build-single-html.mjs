import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import os from 'node:os';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const DIST_HTML = path.join(DIST_DIR, 'index.html');
const IMAGES_DIR = path.join(ROOT, 'src', 'assets', 'images');
const OUT_ROOT = path.join(ROOT, 'pulidos-maravilla.html');
const OUT_PUBLIC = path.join(ROOT, 'public', 'pulidos-maravilla.html');
const OUT_DIST = path.join(DIST_DIR, 'pulidos-maravilla.html');

function optimizeImageToDataUri(filePath) {
  const tmpFile = path.join(
    os.tmpdir(),
    `pm-opt-${path.basename(filePath)}-${Date.now()}.jpg`
  );
  try {
    // Resize to max 1400px wide and compress to crisp progressive JPEG for fast standalone loading
    execFileSync('convert', [
      filePath,
      '-auto-orient',
      '-strip',
      '-resize',
      '1400x1400>',
      '-sampling-factor',
      '4:2:0',
      '-quality',
      '78',
      tmpFile,
    ]);
    const buf = fs.readFileSync(tmpFile);
    return `data:image/jpeg;base64,${buf.toString('base64')}`;
  } catch {
    const buf = fs.readFileSync(filePath);
    return `data:image/jpeg;base64,${buf.toString('base64')}`;
  } finally {
    if (fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  }
}

function main() {
  if (!fs.existsSync(DIST_HTML)) {
    throw new Error('dist/index.html not found. Run `npm run build` first.');
  }

  let html = fs.readFileSync(DIST_HTML, 'utf8');

  // 1. Prepare base64 data URIs for all images in src/assets/images
  const imageDataMap = new Map();
  if (fs.existsSync(IMAGES_DIR)) {
    const files = fs.readdirSync(IMAGES_DIR).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
    for (const file of files) {
      const fullPath = path.join(IMAGES_DIR, file);
      const dataUri = optimizeImageToDataUri(fullPath);
      imageDataMap.set(`/src/assets/images/${file}`, dataUri);
      console.log(`Inlined image ${file} (${Math.round(dataUri.length / 1024)} KB base64)`);
    }
  }

  // 2. Inline all local <link rel="stylesheet" href="/assets/..."> tags
  html = html.replace(
    /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["'](\/assets\/[^"']+)["'][^>]*>/gi,
    (_match, href) => {
      const cssPath = path.join(DIST_DIR, href.replace(/^\//, ''));
      if (!fs.existsSync(cssPath)) {
        throw new Error(`Stylesheet not found: ${cssPath}`);
      }
      let css = fs.readFileSync(cssPath, 'utf8');
      css = css.replace(/<\/style/gi, '<\\/style');
      return `<style>${css}</style>`;
    }
  );

  // Also handle reversed attribute order: href before rel
  html = html.replace(
    /<link\b[^>]*href=["'](\/assets\/[^"']+)["'][^>]*rel=["']stylesheet["'][^>]*>/gi,
    (_match, href) => {
      const cssPath = path.join(DIST_DIR, href.replace(/^\//, ''));
      if (!fs.existsSync(cssPath)) {
        throw new Error(`Stylesheet not found: ${cssPath}`);
      }
      let css = fs.readFileSync(cssPath, 'utf8');
      css = css.replace(/<\/style/gi, '<\\/style');
      return `<style>${css}</style>`;
    }
  );

  // Remove modulepreload hints for external assets
  html = html.replace(/<link\b[^>]*rel=["']modulepreload["'][^>]*>\s*/gi, '');

  // 3. Inline all local <script type="module" ... src="/assets/..."></script>
  // Note: mark standalone mode so UI hides the redundant "Descargar documento" link inside the exported file
  html = html.replace(
    /<script\b[^>]*type=["']module["'][^>]*src=["'](\/assets\/[^"']+)["'][^>]*><\/script>/gi,
    (_match, src) => {
      const jsPath = path.join(DIST_DIR, src.replace(/^\//, ''));
      if (!fs.existsSync(jsPath)) {
        throw new Error(`Script not found: ${jsPath}`);
      }
      let js = fs.readFileSync(jsPath, 'utf8');
      for (const [assetPath, dataUri] of imageDataMap.entries()) {
        js = js.split(assetPath).join(dataUri);
      }
      js = js.replace(/<\/script/gi, '<\\/script');
      return `<script>window.__STANDALONE_HTML__ = true;</script>\n    <script type="module">${js}</script>`;
    }
  );

  // Replace any remaining image URLs inside HTML attributes (just in case)
  for (const [assetPath, dataUri] of imageDataMap.entries()) {
    html = html.split(assetPath).join(dataUri);
  }

  // Ensure no external relative /assets/ references remain
  const leftoverAssets = html.match(/["']\/assets\/[^"']+["']/g);
  if (leftoverAssets && leftoverAssets.length > 0) {
    throw new Error(`Unresolved /assets/ references found: ${leftoverAssets.join(', ')}`);
  }

  // Ensure no unresolved /src/assets/ references remain
  const leftoverSrcAssets = html.match(/\/src\/assets\/[^"'\s)]+/g);
  if (leftoverSrcAssets && leftoverSrcAssets.length > 0) {
    throw new Error(`Unresolved /src/assets/ references found: ${leftoverSrcAssets.join(', ')}`);
  }

  // Write standalone HTML to root, public/, and dist/
  fs.mkdirSync(path.dirname(OUT_PUBLIC), { recursive: true });
  fs.writeFileSync(OUT_ROOT, html, 'utf8');
  fs.writeFileSync(OUT_PUBLIC, html, 'utf8');
  fs.writeFileSync(OUT_DIST, html, 'utf8');

  const sizeKB = Math.round(fs.statSync(OUT_ROOT).size / 1024);
  console.log(`Generated single-file HTML: ${OUT_ROOT} (${sizeKB} KB)`);
  console.log(`Copied for live download: ${OUT_PUBLIC} & ${OUT_DIST}`);
}

main();
