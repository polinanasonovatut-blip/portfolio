// Разовая проверка: почему на главной Maxwell не виден фон первого экрана
import { chromium } from 'playwright';
import fs from 'node:fs';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await chromium.launch({ channel: 'chrome', headless: false, args: ['--window-size=1440,1000', '--autoplay-policy=no-user-gesture-required'] });
const c = await b.newContext({ viewport: null, locale: 'ru-RU' });
const p = await c.newPage();
const log = [];
p.on('console', m => log.push('console ' + m.type() + ' ' + m.text().slice(0, 200)));
p.on('requestfailed', r => log.push('failed ' + r.url().slice(0, 160) + ' ' + (r.failure() || {}).errorText));
p.on('response', r => { const u = r.url(); if (/video|mp4|webm|youtube|vimeo|m3u8|kinescope/i.test(u)) log.push('resp ' + r.status() + ' ' + u.slice(0, 160)); });
await p.goto('https://maxwellsimracing.com/', { waitUntil: 'domcontentloaded', timeout: 90000 });
await p.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
await sleep(8000);
const info = await p.evaluate(() => {
  const vids = [...document.querySelectorAll('video')].map(v => ({ src: v.currentSrc || v.src, rs: v.readyState, paused: v.paused, err: v.error && v.error.code, w: v.clientWidth, h: v.clientHeight, cls: v.className, parent: v.parentElement && v.parentElement.className }));
  const ifr = [...document.querySelectorAll('iframe')].map(f => ({ src: f.src.slice(0, 200), w: f.clientWidth, h: f.clientHeight }));
  const big = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.top < 50 && r.width > 1200 && r.height > 600; })
    .slice(0, 12).map(e => ({ tag: e.tagName, cls: String(e.className).slice(0, 120), bg: getComputedStyle(e).backgroundImage.slice(0, 160), data: Object.keys(e.dataset).map(k => k + '=' + String(e.dataset[k]).slice(0, 120)) }));
  return { vids, ifr, big, ua: navigator.userAgent };
});
fs.mkdirSync('sites', { recursive: true });
await p.screenshot({ path: 'sites/diag-mx.png' });
fs.writeFileSync('sites/diag.json', JSON.stringify({ info, log: log.slice(0, 120) }, null, 1));
await b.close();
