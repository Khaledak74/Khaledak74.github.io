#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tabs = [
  { label: 'Home', href: '/', active: 'home', local: true },
  { label: 'Knowledge', href: '/knowledge/', active: 'knowledge', local: true },
  { label: 'Research', href: '/research.html', active: 'research', local: true },
  { label: 'ManaZone', href: '/manazone.html', active: 'manazone', local: true },
  { label: 'About', href: '/about.html', active: 'about', local: true },
];
const categoryNames = {
  'platform-labs': 'Platform Labs',
  'home-lab': 'Home Lab',
  'red-team-labs': 'Red Teaming Labs',
  detections: 'Detections',
  'web-attacks': 'Web Attacks',
  'book-summaries': 'Book Summaries',
  'sdn-nfv': 'SDN / NFV',
};

function relativeToSiteRoot(rel, value) {
  if (!value.startsWith('/') || value.startsWith('//')) return value;
  const split = value.search(/[?#]/);
  const pathPart = split < 0 ? value : value.slice(0, split);
  const suffix = split < 0 ? '' : value.slice(split);
  const trailingSlash = pathPart.endsWith('/');
  let target = pathPart === '/' ? '.' : pathPart.slice(1);
  if (trailingSlash && target !== '.') target = target.replace(/\/$/, '');
  const fromDir = path.posix.dirname(rel);
  let result = path.posix.relative(fromDir, target || '.');
  if (trailingSlash || pathPart === '/') result = !result || result === '.' ? './' : `${result}/`;
  else if (!result) result = './';
  return result + suffix;
}

function linkFor(rel, tab) {
  return tab.local ? relativeToSiteRoot(rel, tab.href) : tab.href;
}

function primaryNav(active, rel) {
  const links = tabs.map(tab => {
    const current = tab.active === active;
    return `                <li><a href="${linkFor(rel, tab)}"${current ? ' class="active" aria-current="page"' : ''}>${tab.label}</a></li>`;
  }).join('\n');
  return `    <nav class="navbar" aria-label="Primary">
        <div class="container">
            <a href="${relativeToSiteRoot(rel, '/')}" class="logo" aria-label="Motaw3 - home"><img src="${relativeToSiteRoot(rel, '/assets/motaw3-logo.svg')}" alt="" class="logo-mark">Motaw3</a>
            <button type="button" class="hamburger" aria-label="Toggle navigation" aria-controls="site-navigation" aria-expanded="false">
                <span></span><span></span><span></span>
            </button>
            <ul id="site-navigation" class="nav-links">
${links}
            </ul>
        </div>
    </nav>`;
}

function footerNav(active, rel) {
  const links = tabs.map(tab => {
    const current = tab.active === active;
    return `                <a href="${linkFor(rel, tab)}"${current ? ' class="active" aria-current="page"' : ''}>${tab.label}</a>`;
  }).join('\n');
  return `            <nav class="footer-nav" aria-label="Footer">
${links}
            </nav>`;
}

function pageActive(rel) {
  if (rel === 'index.html' || rel === '') return 'home';
  if (rel === 'research.html') return 'research';
  if (rel === 'manazone.html') return 'manazone';
  if (rel === 'about.html') return 'about';
  return 'knowledge';
}

function breadcrumb(rel) {
  if (!rel.startsWith('knowledge/')) return '';
  const parts = rel.split('/');
  if (parts.length === 2 && parts[1] === 'index.html') return '';
  const category = categoryNames[parts[1]] || 'Knowledge';
  const last = parts.at(-1);
  let label = category;
  if (last !== 'index.html') label = path.basename(last, '.html').replaceAll('-', ' ').replace(/\b\w/g, x => x.toUpperCase());
  const knowledgeHref = relativeToSiteRoot(rel, '/knowledge/');
  return `    <div class="container knowledge-breadcrumb" aria-label="Breadcrumb">
        <a href="${knowledgeHref}">Knowledge</a><span aria-hidden="true">/</span><span>${category}</span>${last === 'index.html' ? '' : `<span aria-hidden="true">/</span><span aria-current="page">${label}</span>`}
    </div>`;
}

function localLinksFromRoot(rel, html) {
  if (!rel.startsWith('knowledge/')) return html;
  const re = /\b(href|src|poster|action)=("|')([^"']*)\2/gi;
  return html.replace(re, (whole, key, quote, value) => {
    if (value.startsWith('https://khaledak74.github.io')) {
      const sitePath = value.slice('https://khaledak74.github.io'.length);
      if (['/', '/index.html', '/research.html', '/about.html'].includes(sitePath.split(/[?#]/, 1)[0])) {
        return `${key}=${quote}${relativeToSiteRoot(rel, sitePath)}${quote}`;
      }
    }
    if (!value.startsWith('/') || value.startsWith('//')) return whole;
    return `${key}=${quote}${relativeToSiteRoot(rel, value)}${quote}`;
  });
}

function renderFile(file) {
  const rel = path.relative(root, file).split(path.sep).join('/');
  let html = fs.readFileSync(file, 'utf8');
  const active = pageActive(rel);
  const nav = primaryNav(active, rel);
  const footer = footerNav(active, rel);
  const navRe = /^[ \t]*<nav\b[^>]*class=["'][^"']*\bnavbar\b[^"']*["'][\s\S]*?<\/nav>/im;
  if (navRe.test(html)) html = html.replace(navRe, nav);
  else html = html.replace(/^[ \t]*<!-- SITE_NAV -->/m, nav);
  const footerRe = /^[ \t]*<nav\b[^>]*class=["'][^"']*\bfooter-nav\b[^"']*["'][\s\S]*?<\/nav>/im;
  if (footerRe.test(html)) html = html.replace(footerRe, footer);
  else html = html.replace(/^[ \t]*<!-- SITE_FOOTER_NAV -->/m, footer);
  const crumb = breadcrumb(rel);
  if (html.includes('<!-- KNOWLEDGE_BREADCRUMB -->')) html = html.replace('<!-- KNOWLEDGE_BREADCRUMB -->', crumb);
  else if (crumb && !html.includes('class="knowledge-breadcrumb"')) html = html.replace(/(<\/nav>\s*)<main\b/i, `$1\n${crumb}\n    <main`);
  html = localLinksFromRoot(rel, html);
  fs.writeFileSync(file, html);
  return rel;
}

const files = [
  path.join(root, 'index.html'),
  path.join(root, 'research.html'),
  path.join(root, 'manazone.html'),
  path.join(root, 'about.html'),
  path.join(root, 'preview-know-your-system.html'),
  path.join(root, 'preview-timeline.html'),
];
const knowledgeRoot = path.join(root, 'knowledge');
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(full);
  }
}
if (fs.existsSync(knowledgeRoot)) walk(knowledgeRoot);
const seen = new Set();
for (const file of files) {
  if (seen.has(file) || !fs.existsSync(file)) continue;
  seen.add(file);
  console.log(renderFile(file));
}
