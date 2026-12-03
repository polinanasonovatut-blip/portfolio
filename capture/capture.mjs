// Снимает страницы сайтов: длинный скриншот всей страницы + запись плавной прокрутки (с анимациями).
// Запускается на GitHub Actions (там есть интернет), результат коммитится в папку sites/.
import { chromium } from 'playwright';
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';

const W = 1440, H = 900, SPEED = 420;            // px/с прокрутки на записи
let list = JSON.parse(fs.readFileSync('capture/urls.json', 'utf8'));
if (fs.existsSync('capture/only.json')) { const only = JSON.parse(fs.readFileSync('capture/only.json', 'utf8')); list = list.filter(x => only.includes(x.id)); }
fs.mkdirSync('sites', { recursive: true });
const report = fs.existsSync('sites/report.json') ? JSON.parse(fs.readFileSync('sites/report.json', 'utf8')) : {};
const sleep = ms => new Promise(r => setTimeout(r, ms));

// скрыть всплывашки (куки, квизы, виджеты) — ничего не нажимаем, просто не показываем
const HIDE = `
  .t657, .t-cookie, [class*="cookie" i], [id*="cookie" i], [class*="marquiz" i], [id*="marquiz" i],
  .t-popup, .t-popup_show, .t390, .jivo-iframe-container, #jivo-iframe-container, jdiv, [class*="b24-widget" i],
  .t898, .t-sociallinks__item_whatsapp-chat, iframe[src*="marquiz"], iframe[src*="quiz"] { display: none !important; }
  html { scrollbar-width: none; } ::-webkit-scrollbar { display: none; }`;

async function prep(page, url) {
  for (let a = 0; a < 4; a++) {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
    const bad = await page.evaluate(() => /^(403|456|429)\b|Forbidden|Too Many/i.test((document.body && document.body.innerText || '').trim().slice(0, 300))).catch(() => false);
    if (!bad) break;
    console.log('blocked, waiting', url); if (a === 3) throw new Error('blocked by site'); await sleep(150000);
  }
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
  await page.addStyleTag({ content: HIDE }).catch(() => {});
  await sleep(2500);
  // большие фиксированные оверлеи (кроме шапки) тоже прячем
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.position !== 'fixed') continue;
      const r = el.getBoundingClientRect();
      if (r.height > innerHeight * 0.45 || (r.top > innerHeight * 0.5 && r.width > 280)) el.style.setProperty('display', 'none', 'important');
    }
  }).catch(() => {});
}

async function resolveFind(browser, f) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, locale: 'ru-RU' });
  const page = await ctx.newPage();
  await prep(page, f.from);
  const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => ({ href: a.href, text: (a.textContent || '').trim().replace(/\s+/g, ' ') })));
  await ctx.close();
  const host = new URL(f.from).host, re = new RegExp(f.match, 'i');
  const seen = new Set(), hits = [];
  for (const l of links) {
    let u; try { u = new URL(l.href); } catch { continue; }
    if (u.host !== host || u.hash || seen.has(u.pathname) || u.pathname === '/' ) continue;
    if (re.test(l.text) || re.test(u.pathname)) { seen.add(u.pathname); hits.push({ url: u.origin + u.pathname, text: l.text }); }
  }
  report['links:' + f.from] = links.filter(l => { try { return new URL(l.href).host === host; } catch { return false; } }).map(l => `${l.text} → ${l.href}`).slice(0, 200);
  return hits[f.nth || 0];
}

async function capture(browser, it) {
  let url = it.url, note = '';
  if (!url && it.find) { const hit = await resolveFind(browser, it.find); if (!hit) { report[it.id] = 'not found'; return; } url = hit.url; note = hit.text; }
  let total = 0;
  // 2) запись плавной прокрутки в реальном времени (окно браузера на виртуальном экране)
  //    курсор уведён за пределы окна, панель браузера отрезается при записи
  let video = false;
  try {
    const b2 = await chromium.launch({ headless: false, args: [`--window-position=0,0`, `--window-size=${W},${H + 140}`, '--hide-scrollbars', '--disable-infobars', '--no-first-run', '--disable-features=Translate'] });
    const c2 = await b2.newContext({ viewport: null, locale: 'ru-RU' });
    const p2 = await c2.newPage();
    await prep(p2, url);
    const g = await p2.evaluate(() => ({ top: outerHeight - innerHeight, w: innerWidth, h: innerHeight }));
    const vw = g.w - (g.w % 2), vh = Math.min(H, g.h) - (Math.min(H, g.h) % 2);
    await p2.evaluate(() => scrollTo(0, 0)); await sleep(800);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'x11grab', '-draw_mouse', '0', '-video_size', `${vw}x${vh}`, '-framerate', '30', '-i', `${process.env.DISPLAY}+0,${g.top}`,
      '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '16', '-pix_fmt', 'yuv420p', `sites/${it.id}.raw.mp4`]);
    await sleep(1200);
    const h2 = await p2.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const steps = Math.max(1, Math.round(h2 / SPEED * 60));
    await p2.evaluate(async ({ h2, steps }) => {
      for (let i = 1; i <= steps; i++) { scrollTo(0, h2 * (i / steps)); await new Promise(r => requestAnimationFrame(() => r())); }
    }, { h2, steps });
    await sleep(1500);
    ff.stdin.write('q'); await new Promise(r => ff.on('close', r));
    total = await p2.evaluate(() => document.documentElement.scrollHeight);
    try { await p2.evaluate(() => scrollTo(0, 0)); await sleep(1500); await p2.screenshot({ path: `sites/${it.id}.png`, fullPage: true }); } catch (e) { note += ' shot error: ' + e.message; }
    await b2.close();
    execSync(`ffmpeg -y -loglevel error -i sites/${it.id}.raw.mp4 -vf "scale=1280:-2,fps=30" -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -movflags +faststart -an sites/${it.id}.mp4`);
    fs.unlinkSync(`sites/${it.id}.raw.mp4`);
    video = true;
    note += ` grab ${vw}x${vh}+${g.top}`;
  } catch (e) { note += ' video error: ' + e.message; }
  report[it.id] = { url, note, height: total, video };
}

const browser = await chromium.launch();
for (const it of list) {
  try { await capture(browser, it); console.log('ok', it.id); await sleep(45000); }
  catch (e) { report[it.id] = 'error: ' + e.message; console.log('fail', it.id, e.message); }
}
await browser.close();
fs.writeFileSync('sites/report.json', JSON.stringify(report, null, 1));
