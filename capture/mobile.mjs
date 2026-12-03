// Мобильная версия сайта (телефон 390×844, ретина ×2): покадровая запись прокрутки.
// Каждый кадр — отдельный снимок после сдвига на 5 px, поэтому прокрутка идеально ровная (60 кадров/с).
// Пока делается снимок, анимации страницы замедлены, чтобы в видео они шли с обычной скоростью.
import { chromium, devices } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const ID = process.env.ID || 'ex-home', URL = process.env.URL;
const STEP = 5, FRAME_MS = 150, HOLD0 = 48, HOLD1 = 72;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const HIDE = `
  .t657, .t-cookie, [class*="cookie" i], [id*="cookie" i], [class*="marquiz" i], [id*="marquiz" i],
  .t-popup, .t-popup_show, .t390, .jivo-iframe-container, #jivo-iframe-container, jdiv, [class*="b24-widget" i],
  iframe[src*="marquiz"], iframe[src*="quiz"] { display: none !important; }
  html { scrollbar-width: none; } ::-webkit-scrollbar { display: none; }`;
fs.mkdirSync('sites', { recursive: true });
const b = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 }, screen: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'ru-RU' });   // весь экран телефона, как в макете
const p = await ctx.newPage();
for (let a = 0; a < 4; a++) {
  await p.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 });
  const bad = await p.evaluate(() => /^(403|456|429)\b|Forbidden|Too Many/i.test((document.body && document.body.innerText || '').trim().slice(0, 300))).catch(() => false);
  if (!bad) break; if (a === 3) throw new Error('blocked'); await sleep(150000);
}
await p.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
await p.addStyleTag({ content: HIDE }).catch(() => {});
await sleep(5000);
// сначала пролистать всё быстро, чтобы подгрузились картинки, и вернуться наверх
const total = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < total; y += 400) { await p.evaluate(v => scrollTo(0, v), y); await sleep(120); }
await p.evaluate(() => scrollTo(0, 0)); await sleep(2500);
await p.screenshot({ path: `sites/${ID}.png` });
await p.reload({ waitUntil: 'domcontentloaded' });            // заново, чтобы анимации появления сработали на записи
await p.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
await p.addStyleTag({ content: HIDE }).catch(() => {});
await sleep(4000);
const cdp = await ctx.newCDPSession(p);
let note = '';
try { await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: (1000 / 60) / FRAME_MS }); } catch (e) { note += ' (no anim rate)'; }
const h2 = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const steps = Math.ceil(h2 / STEP);
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '60', '-i', '-',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `sites/${ID}.mp4`]);
const put = buf => new Promise(r => ff.stdin.write(buf) ? r() : ff.stdin.once('drain', r));
const paint = () => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
let n = 0, last;
for (let i = 0; i <= steps; i++) {
  const t = Date.now();
  await p.evaluate(v => scrollTo(0, v), Math.min(h2, i * STEP));
  await paint();
  last = await p.screenshot({ type: 'jpeg', quality: 92 });
  const reps = i === 0 ? HOLD0 : 1;
  for (let k = 0; k < reps; k++) { await put(last); n++; }
  const left = FRAME_MS - (Date.now() - t); if (left > 0) await sleep(left);
}
for (let k = 0; k < HOLD1; k++) { await put(last); n++; }
ff.stdin.end(); await new Promise(r => ff.on('close', r));
await b.close();
const meta = { url: URL, note: `${note} mobile 390x844@2 steps ${steps} t0 ${(HOLD0 / 60).toFixed(3)} t1 ${((HOLD0 + steps) / 60).toFixed(3)} d ${(n / 60).toFixed(3)}`, height: total, video: true };
fs.writeFileSync(`sites/${ID}.json`, JSON.stringify(meta));
console.log(JSON.stringify(meta));
