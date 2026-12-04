// Снимает страницы сайтов: длинный скриншот всей страницы + запись плавной прокрутки (с анимациями).
// Запускается на GitHub Actions (там есть интернет), результат коммитится в папку sites/.
import { chromium } from 'playwright';
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';

const W = 1440, H = 900, SPEED = 420;            // px/с прокрутки на записи
let list = JSON.parse(fs.readFileSync('capture/urls.json', 'utf8'));
if (process.env.ONLY) list = list.filter(x => process.env.ONLY.split(',').includes(x.id));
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
  await sleep(5000);                                  // Тильда подгружает фоны лениво
  // большие всплывающие окна поверх страницы тоже прячем. Фоны с параллаксом в Тильде тоже
  // «fixed» (t396__carrier, t-cover), их не трогаем — иначе пропадает фон первого экрана.
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.position !== 'fixed') continue;
      if (/carrier|cover|bgimg|parallax|t-bg|__bg|filter/i.test(String(el.className))) continue;
      const r = el.getBoundingClientRect(), z = parseInt(cs.zIndex) || 0;
      if ((r.height > innerHeight * 0.45 && z >= 10) || (r.top > innerHeight * 0.5 && r.width > 280 && z >= 10)) el.style.setProperty('display', 'none', 'important');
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
  fs.writeFileSync('sites/links-' + new URL(f.from).pathname.replace(/\W+/g, '_') + '.json', JSON.stringify({ hits, links: report['links:' + f.from] }, null, 1));
  return f.all ? hits : hits[f.nth || 0];
}

async function capture(browser, it) {
  let url = it.url, note = '';
  if (!url && it.find) { const hit = await resolveFind(browser, it.find); if (!hit) { report[it.id] = 'not found'; return; } url = hit.url; note = hit.text; }
  let total = 0;
  // 2) запись прокрутки. Сайт листается медленно (7 px за шаг, 30 шагов в секунду), каждый шаг
  //    помечен меткой внизу окна (чёрный/серый/белый). Потом retime.py берёт по одному кадру на шаг
  //    и собирает ровные 60 кадров/с: прокрутка без рывков, даже если браузер на записи притормозил.
  //    Анимации страницы замедлены вдвое, поэтому в итоговом видео они идут с обычной скоростью.
  let video = false;
  const MH = 8, STEP = 7, HZ = 30;
  try {
    const b2 = await chromium.launch({ channel: 'chrome', headless: false, args: [`--window-position=0,0`, `--window-size=${W},${H + 100}`, '--hide-scrollbars', '--disable-infobars', '--no-first-run', '--disable-features=Translate'] });
    const c2 = await b2.newContext({ viewport: null, locale: 'ru-RU' });
    const p2 = await c2.newPage();
    const cdp = await c2.newCDPSession(p2);
    // окно подгоняем так, чтобы страница была ровно 1440 × (900 + полоска метки)
    const { windowId } = await cdp.send('Browser.getWindowForTarget');
    let g = await p2.evaluate(() => ({ top: outerHeight - innerHeight, w: innerWidth, h: innerHeight }));
    await cdp.send('Browser.setWindowBounds', { windowId, bounds: { width: W + (W - g.w), height: H + MH + g.top } });
    await sleep(500);
    await prep(p2, url);
    if (it.click) {
      const ok = await p2.evaluate(src => {
        const re = new RegExp(src, 'i');
        const els = [...document.querySelectorAll('button, a, [role=tab], .t-btn, .t-tab, div, span')]
          .filter(e => re.test((e.textContent || '').trim()) && e.offsetParent !== null && !(e.tagName === 'A' && /^(https?:|\/)/.test(e.getAttribute('href') || '')));
        els.sort((a, b) => (a.textContent || '').length - (b.textContent || '').length);
        const el = els[0]; if (!el) return false;
        el.scrollIntoView({ block: 'center' }); el.click(); return (el.textContent || '').trim();
      }, it.click);
      note += ' click:' + ok;
      await sleep(2500); await p2.evaluate(() => scrollTo(0, 0)); await sleep(1500);
    }
    g = await p2.evaluate(() => ({ top: outerHeight - innerHeight, w: innerWidth, h: innerHeight }));
    note += ` vp ${g.w}x${g.h}+${g.top}`;
    try { await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: HZ * STEP / 420 }); } catch (e) { note += ' (no anim rate)'; }
    await p2.evaluate(MH => {
      const m = document.createElement('div'); m.id = '__mk';
      m.style.cssText = `position:fixed;left:0;bottom:0;width:48px;height:${MH}px;background:#000;z-index:2147483647;pointer-events:none`;
      document.documentElement.appendChild(m); scrollTo(0, 0);
    }, MH);
    await sleep(1000);
    const gw = g.w - (g.w % 2), gh = H + MH;
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'x11grab', '-draw_mouse', '0', '-video_size', `${gw}x${gh}`, '-framerate', '60', '-i', `${process.env.DISPLAY}+0,${g.top}`,
      '-c:v', 'libx264', '-preset', 'ultrafast', '-qp', '12', '-pix_fmt', 'yuv444p', `sites/${it.id}.raw.mkv`]);
    await sleep(1200);
    const h2 = await p2.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const steps = Math.max(1, Math.ceil(h2 / STEP));
    await p2.evaluate(({ h2, steps, STEP, HZ }) => new Promise(done => {
      const mk = document.getElementById('__mk'), C = ['#000', '#808080', '#fff'];
      let i = 0; const t0 = performance.now();
      const tick = () => {
        const want = Math.min(steps, Math.floor((performance.now() - t0) / (1000 / HZ)) + 1);
        if (want > i) { i++; scrollTo(0, Math.min(h2, i * STEP)); mk.style.background = C[i % 3]; }
        if (i >= steps) return done();
        setTimeout(tick, 4);
      };
      tick();
    }), { h2, steps, STEP, HZ });
    await sleep(1500);
    ff.stdin.write('q'); await new Promise(r => ff.on('close', r));
    total = await p2.evaluate(() => document.documentElement.scrollHeight);
    try { await p2.evaluate(() => { document.getElementById('__mk').remove(); scrollTo(0, 0); }); await sleep(1500); await p2.screenshot({ path: `sites/${it.id}.png`, fullPage: true }); } catch (e) { note += ' shot error: ' + e.message; }
    await b2.close();
    const out = execSync(`python3 capture/retime.py sites/${it.id}.raw.mkv sites/${it.id}.mp4 ${H} ${MH}`).toString().trim();
    fs.unlinkSync(`sites/${it.id}.raw.mkv`);
    note += ' ' + out;
    video = true;
  } catch (e) { note += ' video error: ' + e.message; }
  report[it.id] = { url, note, height: total, video };
  fs.writeFileSync(`sites/${it.id}.json`, JSON.stringify(report[it.id]));
}

const browser = await chromium.launch();
{
  const out = [];
  for (const it of list) {
    if (!(it.find && it.find.all)) { out.push(it); continue; }
    const hits = await resolveFind(browser, it.find) || [];
    for (const h of hits) out.push({ id: it.id + '-' + h.url.split('/').filter(Boolean).pop().replace(/[^\w-]/g, '').slice(0, 40), url: h.url, text: h.text });
    console.log('expanded', it.id, hits.map(h => h.url).join(' '));
  }
  list = out;
}
for (const it of list) {
  try { await capture(browser, it); console.log('ok', it.id); await sleep(45000); }
  catch (e) { report[it.id] = 'error: ' + e.message; console.log('fail', it.id, e.message); }
}
await browser.close();
if (!process.env.ONLY) fs.writeFileSync('sites/report.json', JSON.stringify(report, null, 1));
