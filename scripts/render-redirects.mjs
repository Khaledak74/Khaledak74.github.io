#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const routesPath = path.join(root, 'scripts', 'legacy-routes.json');
const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));
for (const [oldPath, target] of Object.entries(routes)) {
  if (!oldPath.startsWith('/') || !target.startsWith('/') || target.startsWith('//')) {
    throw new Error(`Unsafe legacy route: ${oldPath} -> ${target}`);
  }
  const output = path.resolve(root, '.' + oldPath);
  if (!output.startsWith(root + path.sep)) throw new Error(`Refusing to write outside site root: ${oldPath}`);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  const label = path.basename(oldPath, path.extname(oldPath)).replaceAll('-', ' ').replace(/\b\w/g, c => c.toUpperCase());
  const targetSplit = target.search(/[?#]/);
  const targetPath = targetSplit < 0 ? target : target.slice(0, targetSplit);
  const targetSuffix = targetSplit < 0 ? '' : target.slice(targetSplit);
  const sourceDir = path.posix.dirname(oldPath.slice(1));
  let relativeTarget = path.posix.relative(sourceDir, targetPath.slice(1)) || './';
  if (targetPath.endsWith('/') && !relativeTarget.endsWith('/')) relativeTarget += '/';
  relativeTarget += targetSuffix;
  const canonical = `https://khaledak74.github.io${target}`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,follow">
<meta http-equiv="refresh" content="0;url=${relativeTarget}">
<link rel="canonical" href="${canonical}">
<title>Moved: ${label} | Motaw3</title>
<script>const to=new URL(${JSON.stringify(relativeTarget)},location.href);if(location.search&&!to.search)to.search=location.search;if(location.hash&&!to.hash)to.hash=location.hash;location.replace(to.pathname+to.search+to.hash);</script>
</head>
<body><p>This page moved. <a href="${relativeTarget}">Continue to the updated page</a>.</p></body>
</html>
`;
  fs.writeFileSync(output, html);
  console.log(oldPath, '->', target);
}
