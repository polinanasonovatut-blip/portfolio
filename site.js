/* Portfolio ’26 — Полина Насонова. Подключается одной строкой: <script src=".../site.js"></script> */
(function(){
  if (document.getElementById('pf')) return;
  var me = document.currentScript, base = me ? me.src.replace(/[^\/?#]*([?#].*)?$/, '') : '';
  if (!window.PF_ASSETS) window.PF_ASSETS = base;
  var h = document.head;
  [['preconnect','https://fonts.googleapis.com'],['preconnect','https://fonts.gstatic.com'],
   ['stylesheet','https://fonts.googleapis.com/css2?family=Dawning+of+a+New+Day&family=Inter:wght@700&family=Onest:wght@400;500;600&display=swap']]
   .forEach(function(l){ var e=document.createElement('link'); e.rel=l[0]; e.href=l[1]; if(l[0]==='preconnect') e.crossOrigin=''; h.appendChild(e); });
  var st = document.createElement('style'); st.textContent = "html,body{overflow:hidden!important;margin:0;background:#0d0d0d}\n/* Portfolio '26 — Полина Насонова\n   Сцена 1920×1080 вписывается в экран; слайды подплывают снизу. */\n#pf{--s:1;--ox:0px;--oy:0px;--lime:#e4ff3a;--ink:#0d0d0d;--paper:#f4f4ef;\n  position:fixed;inset:0;z-index:9990;overflow:hidden;background:var(--ink);color:var(--paper);\n  font-family:'Onest',system-ui,sans-serif;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none;touch-action:none}\n#pf *{box-sizing:border-box}\n#pf .sl{position:absolute;inset:0;overflow:hidden;background:var(--bg,var(--ink));color:var(--fg,var(--paper));\n  will-change:transform;visibility:hidden}\n#pf .sl.on,#pf .sl.anim{visibility:visible}\n#pf .sl.light{--bg:#fff;--fg:var(--ink)}\n/* frame-aligned layers */\n#pf .back,#pf .fr{position:absolute;left:var(--ox);top:var(--oy);width:1920px;height:1080px;transform:scale(var(--s));transform-origin:0 0}\n#pf .fr{z-index:2}\n#pf .grid{position:absolute;inset:0;z-index:1;pointer-events:none;\n  background-image:linear-gradient(to right,var(--gl) 1px,transparent 1px),linear-gradient(to bottom,var(--gl) 1px,transparent 1px);\n  background-size:calc(240px*var(--s)) calc(216px*var(--s));background-position:var(--ox) var(--oy);--gl:rgba(244,244,239,.12)}\n#pf .light .grid{--gl:rgba(13,13,13,.12)}\n#pf .ab{position:absolute}\n#pf .t-xl{font:700 170px/.88 'Inter',sans-serif;letter-spacing:-.04em;white-space:nowrap;margin:0}\n#pf .t-l{font:700 128px/1 'Inter',sans-serif;letter-spacing:-.04em;white-space:nowrap;margin:0}\n\n/* common chrome */\n#pf .barcode{left:60px;top:40px;width:75px;height:44px;fill:currentColor}\n#pf .badge{left:1788px;top:40px;width:72px;height:72px;border-radius:14px;border:2px solid var(--paper);background:var(--ink);\n  display:grid;place-items:center;cursor:pointer;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}\n#pf .light .badge{border-color:var(--ink)}\n#pf .badge svg{width:34px;height:34px;transition:transform .8s cubic-bezier(.3,1.4,.4,1)}\n#pf .badge:hover{transform:rotate(-8deg) scale(1.06)}\n#pf .badge:hover svg{transform:rotate(180deg)}\n#pf .foot{left:60px;top:1020px;font:500 15px/1.35 'Onest',sans-serif;opacity:.75;white-space:nowrap}\n#pf .foot.r{left:1633px;top:1021px;word-spacing:0}\n#pf .foot.r b{font-weight:500;margin-left:41px}\n#pf .light .foot{opacity:.6}\n#pf a.foot{color:inherit;text-decoration:none}\n#pf a.foot:hover{opacity:1}\n\n/* script (handwriting) */\n#pf .script{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible;pointer-events:none}\n#pf .script .ink{fill:var(--lime)}\n\n/* ---------- C1 cover ---------- */\n#pf .cover .photo{left:1120px;top:0;width:3000px;height:1080px;background:linear-gradient(180deg,#3c3c3c,#121212)}\n#pf .cover .h1{left:64px;top:136px}\n#pf .cover .list{left:1024px;top:156px;font:400 18px/1.35 'Onest',sans-serif;margin:0;padding:0;list-style:none;white-space:nowrap}\n#pf .cover .w1{left:60px;top:494px}\n#pf .cover .w2{left:60px;top:674px}\n#pf .pill{left:810px;top:494px;width:258px;height:137px;border-radius:200px;background:var(--lime);display:grid;place-items:center;cursor:pointer;\n  transition:transform .6s cubic-bezier(.3,1.6,.5,1)}\n#pf .pill svg{width:64px;height:64px;animation:pf-spin 14s linear infinite}\n#pf .pill:hover{transform:scale(1.05,.94)}\n#pf .pill:hover svg{animation-duration:1.6s}\n@keyframes pf-spin{to{transform:rotate(360deg)}}\n\n/* ---------- C2 character ---------- */\n#pf .spot{left:1120px;top:140px;width:760px;height:760px;border-radius:50%;background:rgba(228,255,58,.13);filter:blur(150px)}\n#pf .chip{left:-19px;width:204px;height:42px;border-radius:43px;background:rgba(228,255,58,.15);border:1px solid var(--lime);\n  color:var(--lime);font:500 20px/28px 'Onest',sans-serif;padding:6px 0 0 37px;white-space:nowrap}\n#pf .chip.soft{font-weight:400}\n#pf .name{left:60px;top:115px}\n#pf .skill{left:60px;width:900px;height:38px;cursor:default}\n#pf .skill .nm{position:absolute;left:0;top:0;font:400 32px/38px 'Onest',sans-serif;letter-spacing:-.01em;white-space:nowrap}\n#pf .skill .bar{position:absolute;left:368px;top:9px;display:flex;gap:6px}\n#pf .skill i{display:block;width:40px;height:20px;border-radius:3px;background:rgba(255,255,255,.15);transition:background .25s,box-shadow .25s,transform .25s}\n#pf .skill i.f{background:var(--lime)}\n#pf .skill .gr{position:absolute;left:850px;top:7px;font:400 18px/25px 'Onest',sans-serif;color:var(--lime);white-space:nowrap}\n#pf .skill:hover i.f{box-shadow:0 0 14px rgba(228,255,58,.55)}\n#pf .skill:hover i:not(.f){background:rgba(255,255,255,.22)}\n#pf .tags{left:60px;width:960px;display:flex;gap:15px}\n#pf .tag{height:53px;border:1.5px solid var(--paper);border-radius:100px;padding:0 23px;display:flex;align-items:center;\n  font:400 24px/30px 'Onest',sans-serif;letter-spacing:-.01em;white-space:nowrap;cursor:default;\n  transition:color .35s,border-color .35s,background .35s,box-shadow .35s,text-shadow .35s,transform .35s cubic-bezier(.3,1.6,.5,1)}\n#pf .tag:hover{color:var(--lime);border-color:var(--lime);background:rgba(228,255,58,.08);\n  box-shadow:0 0 0 1px rgba(228,255,58,.4),0 0 28px rgba(228,255,58,.35),inset 0 0 18px rgba(228,255,58,.12);\n  text-shadow:0 0 12px rgba(228,255,58,.6);transform:translateY(-3px)}\n#pf .plat{left:1190px;top:796px;width:620px;height:140px;border-radius:50%;background:var(--lime);\n  box-shadow:0 0 0 2px var(--lime),0 30px 80px rgba(228,255,58,.18)}\n#pf .fig{left:0;top:0;width:1920px;height:1080px;pointer-events:none;transform-origin:1486px 885px;z-index:1}\n#pf .hero{left:1283px;top:52px;width:406px;height:914px;transition:opacity .9s}\n#pf .hero img{width:100%;height:100%;display:block}\n#pf .mv{left:1106px;top:22px;width:760px;height:1000px;opacity:0;transition:opacity .9s}\n#pf .mv model-viewer{width:100%;height:100%;display:block;pointer-events:auto;cursor:grab;--poster-color:transparent;background:transparent;--progress-bar-height:0}\n#pf .fig.live .mv{opacity:1}\n#pf .fig.live .hero{opacity:0}\n#pf .hero .idle{animation:pf-idle 5s ease-in-out infinite;transform-origin:50% 95%}\n@keyframes pf-idle{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-8px) rotate(.6deg)}}\n#pf .brk{width:70px;height:70px;border-color:var(--paper);border-style:solid;border-width:0}\n#pf .brk.tl{left:1140px;top:60px;border-top-width:3px;border-left-width:3px}\n#pf .brk.tr{left:1790px;top:60px;border-top-width:3px;border-right-width:3px}\n#pf .brk.bl{left:1140px;top:950px;border-bottom-width:3px;border-left-width:3px}\n#pf .brk.br{left:1790px;top:950px;border-bottom-width:3px;border-right-width:3px}\n#pf .ico{display:block;z-index:3}\n#pf .ico img{display:block;width:100%;height:100%;transition:transform .5s cubic-bezier(.3,1.6,.5,1),filter .4s}\n#pf .ico .fl{animation:pf-float var(--d,6s) ease-in-out var(--dl,0s) infinite}\n#pf .ico:hover img{transform:scale(1.12) rotate(var(--rr,0deg));filter:drop-shadow(0 18px 30px rgba(0,0,0,.55))}\n@keyframes pf-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}\n\n/* ---------- C3 drum ---------- */\n#pf .drum{left:0;top:0;width:1920px;height:1080px;cursor:pointer}\n#pf .drum .it{position:absolute;left:0;width:1920px;top:465px;height:150px;text-align:center;color:#000;will-change:transform,opacity}\n#pf .idx{left:401px;top:465px;font:400 24px/1.4 'Onest',sans-serif;color:var(--ink);opacity:0}\n#pf .ptr{top:500px;width:40px;height:40px;fill:var(--ink)}\n#pf .ptr.l{left:92px}\n#pf .ptr.r{left:1788px}\n\n/* ---------- case overlay ---------- */\n#pf .case{position:absolute;inset:0;z-index:50;background:var(--ink);overflow-y:auto;overflow-x:hidden;transform:translateY(100%);\n  overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin}\n#pf .case video.cs{object-fit:cover}\n#pf .case .cs+.cs{margin-top:clamp(8px,1vw,16px)}\n#pf .case .cs{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#151515}\n#pf .case .slot{display:grid;place-items:center;font:500 24px/1.4 'Onest',sans-serif;color:rgba(244,244,239,.5);text-align:center}\n#pf .back-btn{position:fixed;left:50%;bottom:28px;translate:-50% 0;z-index:60;display:flex;align-items:center;gap:10px;\n  height:48px;padding:0 22px 0 16px;border-radius:100px;border:1.5px solid var(--paper);background:rgba(13,13,13,.72);color:var(--paper);\n  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font:500 17px/1 'Onest',sans-serif;cursor:pointer;opacity:0;pointer-events:none;\n  transition:opacity .4s,background .3s,color .3s,border-color .3s}\n#pf .back-btn svg{width:22px;height:22px;transition:transform .3s}\n#pf .back-btn:hover{background:var(--lime);color:var(--ink);border-color:var(--lime)}\n#pf .back-btn:hover svg{transform:translateX(-4px)}\n#pf.case-open .back-btn{opacity:1;pointer-events:auto}\n#pf button{font:inherit;color:inherit}\n#pf :focus-visible{outline:2px solid var(--lime);outline-offset:4px}\n\n@media (prefers-reduced-motion:reduce){\n  #pf *{animation-duration:.001s!important;animation-iteration-count:1!important;transition-duration:.001s!important}\n}\n#pf.pre .fr,#pf.pre .back{opacity:0}\n\n/* ---------- C4 My Awards ---------- */\n#pf .aw{--lil:#bfa8ff}\n#pf .aw .glow{left:521px;top:90px;width:1400px;height:900px;border-radius:50%;background:rgba(150,143,255,.2);filter:blur(220px)}\n#pf .aw .scene{left:0;top:0;width:1920px;height:1080px}\n#pf .aw .near{opacity:0;visibility:hidden}\n#pf .aw .room{filter:drop-shadow(0 40px 60px rgba(0,0,0,.45))}\n#pf .aw .pl .hit{background:none;border:0;padding:0;cursor:pointer;z-index:4}\n#pf .aw .pglow{border-radius:50%;background:radial-gradient(closest-side,var(--c,rgba(191,168,255,.95)),transparent);mix-blend-mode:screen;opacity:0;transition:opacity .45s;pointer-events:none;z-index:1}\n#pf .aw .pl[data-p=bd]{--c:rgba(228,255,58,.85);--lc:var(--lime)}\n#pf .aw .pl[data-p=wn]{--lc:var(--lil)}\n#pf .aw .pl.soon{--c:rgba(244,244,239,.55);--lc:rgba(244,244,239,.7)}\n#pf .aw .pl:hover .pglow{opacity:.85}\n#pf .aw .lbl{height:47px;padding:0 18px;border-radius:100px;background:rgba(13,13,13,.9);border:1.5px solid var(--lc);color:var(--lc);\n  font:600 20px/1 'Onest',sans-serif;display:flex;align-items:center;white-space:nowrap;pointer-events:none;z-index:5;\n  transition:transform .45s cubic-bezier(.3,1.6,.5,1),box-shadow .4s,background .4s,color .4s,opacity .4s;animation:pf-bob 3.4s ease-in-out infinite}\n#pf .aw .pl[data-p=bd] .lbl{animation-delay:-1.7s}\n#pf .aw .lbl.big{height:51px;padding:0 20px;font-size:22px}\n#pf .aw .pl:hover .lbl{background:var(--lc);color:var(--ink);box-shadow:0 0 30px var(--lc);transform:translateY(-6px) scale(1.08)}\n#pf .aw .pl.soon .lbl{opacity:0}\n#pf .aw .pl.soon:hover .lbl{opacity:1}\n#pf .aw .pl.soon .hit{cursor:help}\n@keyframes pf-bob{0%,100%{translate:0 0}50%{translate:0 -6px}}\n#pf .aw .spot{width:186px;height:42px;pointer-events:none;z-index:3}\n#pf .aw .spot::before,#pf .aw .spot::after{content:\"\";position:absolute;inset:0;border-radius:50%;border:3px solid var(--lc);opacity:.85}\n#pf .aw .spot::after{animation:pf-ring 2.2s ease-out infinite}\n#pf .aw .spot{background:radial-gradient(48px 10.5px at 50% 50%,var(--lc) 0 98%,transparent 100%);background-blend-mode:normal}\n#pf .aw .pl .spot{opacity:.9}\n#pf .aw .pl:hover .spot::before{box-shadow:0 0 24px var(--lc),inset 0 0 14px var(--lc)}\n@keyframes pf-ring{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.55);opacity:0}}\n#pf .aw .shade-t{left:0;top:0;width:1920px;height:560px;background:linear-gradient(180deg,rgba(13,13,13,.92),rgba(13,13,13,.72) 50%,rgba(13,13,13,0));pointer-events:none}\n#pf .aw .shade-b{left:0;top:880px;width:1920px;height:200px;background:linear-gradient(180deg,rgba(13,13,13,0),rgba(13,13,13,.75));pointer-events:none}\n#pf .aw .big-fig,#pf .aw .mini{pointer-events:none;z-index:6}\n#pf .aw .big-fig img,#pf .aw .mini img{width:100%;height:100%;display:block;position:relative}\n#pf .aw .mini img{filter:drop-shadow(0 0 28px rgba(150,143,255,.35))}\n#pf .aw .mini .shd{position:absolute;left:19%;bottom:-3%;width:62%;height:6%;border-radius:50%;background:rgba(30,29,50,.45);filter:blur(8px)}\n#pf .aw .medal{width:192px;height:192px;z-index:7;opacity:0;pointer-events:none}\n#pf .aw .medal img{position:relative;width:100%;height:100%;display:block;transform-origin:50% 8%;animation:pf-swing 4.2s ease-in-out infinite}\n#pf .aw .mglow{position:absolute;left:-19px;top:-19px;width:230px;height:230px;border-radius:50%;background:rgba(191,168,255,.45);filter:blur(70px);animation:pf-pulse 3s ease-in-out infinite}\n@keyframes pf-swing{0%,100%{transform:rotate(-4deg) translateY(0)}50%{transform:rotate(4deg) translateY(-6px)}}\n@keyframes pf-pulse{0%,100%{opacity:.75;transform:scale(.92)}50%{opacity:1;transform:scale(1.08)}}\n#pf .aw .t-aw{left:56px;top:90px;font:700 120px/1 'Inter',sans-serif;letter-spacing:-.04em;margin:0;white-space:nowrap;z-index:8}\n#pf .aw .aw-script{left:66px;top:151px;font:400 104px/50px 'Dawning of a New Day',cursive;color:var(--lil);white-space:nowrap;z-index:9;pointer-events:none;\n  filter:drop-shadow(-3px -2px 28px rgba(0,0,0,.42));-webkit-mask:linear-gradient(90deg,#000 40%,transparent 60%) 0 0/250% 100% no-repeat;mask:linear-gradient(90deg,#000 40%,transparent 60%) 0 0/250% 100% no-repeat}\n#pf .aw .p1{left:56px;top:290px;width:460px;z-index:8}\n#pf .aw .sub{margin:0 0 56px;font:500 28px/1.35 'Onest',sans-serif;color:rgba(244,244,239,.85)}\n#pf .aw .more,#pf .aw .hint{display:flex;align-items:center;gap:16px;border-radius:24px;background:rgba(244,244,239,.06);border:1.5px solid rgba(244,244,239,.14);\n  backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}\n#pf .aw .more{width:460px;height:87px;padding:0 22px;font:500 25px/1.3 'Onest',sans-serif;color:var(--paper);cursor:pointer;\n  transition:background .35s,border-color .35s,transform .45s cubic-bezier(.3,1.6,.5,1)}\n#pf .aw .more:hover{background:rgba(191,168,255,.14);border-color:var(--lil);transform:translateY(-3px)}\n#pf .aw .more:hover .cur{transform:translate(3px,-3px) rotate(-8deg)}\n#pf .aw .cur{flex:none;width:48px;height:48px;border-radius:50%;background:var(--lil);display:grid;place-items:center;transition:transform .45s cubic-bezier(.3,1.6,.5,1)}\n#pf .aw .cur svg{width:18px;height:26px;margin:2px 0 0 3px}\n#pf .aw .hint{padding:0 22px;font:500 21px/1.3 'Onest',sans-serif;z-index:8}\n#pf .aw .hint .cur{animation:pf-tap 2.4s ease-in-out infinite}\n@keyframes pf-tap{0%,60%,100%{transform:none}70%{transform:scale(.86)}80%{transform:none}}\n#pf .aw .pill-back{left:56px;top:40px;height:44px;padding:0 18px;border-radius:100px;background:rgba(244,244,239,.08);border:1.5px solid rgba(244,244,239,.25);\n  font:600 18px/1 'Onest',sans-serif;color:rgba(244,244,239,.85);cursor:pointer;opacity:0;pointer-events:none;z-index:9;white-space:nowrap;\n  transition:background .3s,color .3s,border-color .3s}\n#pf .aw .pill-back:hover{background:var(--paper);color:var(--ink);border-color:var(--paper)}\n#pf .aw .card{left:56px;top:497px;width:470px;height:369px;padding:36px;border-radius:36px;background:rgba(244,244,239,.06);border:1.5px solid rgba(244,244,239,.14);\n  backdrop-filter:blur(30px);-webkit-backdrop-filter:blur(30px);display:flex;flex-direction:column;gap:18px;opacity:0;pointer-events:none;z-index:8}\n#pf .aw .card img{display:block;align-self:flex-start}\n#pf .aw .card .place{font:700 88px/.95 'Inter',sans-serif;letter-spacing:-.04em;color:var(--lime);margin-top:2px}\n#pf .aw .card[data-c=bd] .place{color:var(--lil)}\n#pf .aw .card .what{font:600 26px/1.25 'Onest',sans-serif}\n#pf .aw .card .meta{font:500 20px/1.3 'Onest',sans-serif;color:rgba(244,244,239,.6)}\n#pf .aw .cta{left:56px;top:890px;height:100px;padding:0 12px 0 40px;border:0;border-radius:100px;background:var(--lime);color:var(--ink);display:flex;align-items:center;gap:28px;\n  font:700 30px/1 'Inter',sans-serif;letter-spacing:-.02em;cursor:pointer;box-shadow:0 12px 40px rgba(228,255,58,.35);opacity:0;pointer-events:none;z-index:8;white-space:nowrap;\n  transition:transform .5s cubic-bezier(.3,1.6,.5,1),box-shadow .4s}\n#pf .aw .cta[data-c=bd]{background:var(--lil);box-shadow:0 12px 40px rgba(191,168,255,.35)}\n#pf .aw .cta .arr{width:76px;height:76px;border-radius:50%;background:var(--ink);color:var(--lime);display:grid;place-items:center;font-size:34px;transition:transform .45s cubic-bezier(.3,1.6,.5,1)}\n#pf .aw .cta[data-c=bd] .arr{color:var(--lil)}\n#pf .aw .cta:hover{transform:scale(1.04);box-shadow:0 16px 60px rgba(228,255,58,.55)}\n#pf .aw .cta[data-c=bd]:hover{box-shadow:0 16px 60px rgba(191,168,255,.55)}\n#pf .aw .cta:hover .arr{transform:translateX(6px) rotate(-45deg)}\n#pf .aw .ui{opacity:0;pointer-events:none;translate:0 26px;transition:opacity .5s,translate .8s cubic-bezier(.16,1,.3,1)}\n#pf .aw .card.ui{translate:-70px 0}\n#pf .aw .cta.ui{transition:opacity .5s,translate .8s cubic-bezier(.16,1,.3,1),transform .5s cubic-bezier(.3,1.6,.5,1),box-shadow .4s}\n#pf .aw .pill-back.ui{translate:0 -16px;transition:opacity .5s,translate .8s cubic-bezier(.16,1,.3,1),background .3s,color .3s,border-color .3s}\n#pf .aw .ui.on-ui{opacity:1;pointer-events:auto;translate:0 0}\n#pf .aw .shake{animation:pf-shake .5s}\n@keyframes pf-shake{20%,60%{rotate:-4deg}40%,80%{rotate:4deg}}\n"; h.appendChild(st);
  var host = document.getElementById('pf-host') || document.body;
  host.insertAdjacentHTML('beforeend', "<div id=\"pf\" class=\"pre\" aria-roledescription=\"presentation\">\n<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n  <defs>\n    <symbol id=\"pf-ast\" viewBox=\"0 0 34 34\"><path d=\"M17 2.8V31.2M4.7 9.9L29.3 24.1M4.7 24.1L29.3 9.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4.53\" stroke-linecap=\"round\"/></symbol>\n    <symbol id=\"pf-bc\" viewBox=\"0 0 75 44\"></symbol>\n    <filter id=\"pf-vblur\" x=\"-2%\" y=\"-60%\" width=\"104%\" height=\"220%\"><feGaussianBlur stdDeviation=\"0 0\"/></filter>\n  </defs>\n</svg>\n\n<!-- ============ C1 · Обложка ============ -->\n<section class=\"sl cover\" data-k=\"cover\" aria-label=\"Обложка\">\n  <div class=\"back\"><div class=\"ab photo\"></div></div>\n  <div class=\"grid\"></div>\n  <div class=\"fr\">\n    <svg class=\"ab barcode\"><use href=\"#pf-bc\"/></svg>\n    <div class=\"ab badge\" role=\"img\" aria-label=\"*\"><svg style=\"color:var(--paper)\"><use href=\"#pf-ast\"/></svg></div>\n    <h1 class=\"ab t-l h1\">PORTFOLIO ’26.</h1>\n    <ul class=\"ab list\"><li>БРЕНД. ПРОДУКТ</li><li>ПРЕЗЕНТАЦИИ</li><li>ГРАФИКА. САЙТЫ</li><li>TILDA</li></ul>\n    <p class=\"ab t-xl w1\">ДИЗАЙН</p>\n    <div class=\"ab pill\"><svg style=\"color:var(--ink)\"><use href=\"#pf-ast\"/></svg></div>\n    <p class=\"ab t-xl w2\">СО СМЫСЛОМ</p>\n    <svg class=\"script\" data-dx=\"0\" data-dy=\"0\" data-sh=\"rgba(0,0,0,.42)\" aria-label=\"sensual art\"></svg>\n    <div class=\"ab foot\">MADE BY Полина Насонова</div>\n    <div class=\"ab foot r\" style=\"white-space:pre\">©2026          @polinanas_design</div>\n  </div>\n</section>\n\n<!-- ============ C2 · Персонаж ============ -->\n<section class=\"sl char\" data-k=\"char\" aria-label=\"Обо мне\">\n  <div class=\"back\"><div class=\"ab spot\"></div></div>\n  <div class=\"grid\"></div>\n  <div class=\"fr\">\n    <a class=\"ab ico\" style=\"left:976px;top:239px;width:165px;height:178px;--rr:-6deg\"><div class=\"fl\" style=\"--d:6.2s\"><img data-src=\"ic-figma.png\" alt=\"Figma\"></div></a>\n    <a class=\"ab ico\" style=\"left:1160px;top:495px;width:142px;height:149px;--rr:5deg\"><div class=\"fl\" style=\"--d:5.4s;--dl:-1.8s\"><img data-src=\"ic-ps.png\" alt=\"Photoshop\"></div></a>\n    <a class=\"ab ico\" style=\"left:1046px;top:707px;width:134px;height:141px;--rr:-6deg\"><div class=\"fl\" style=\"--d:6.8s;--dl:-3.1s\"><img data-src=\"ic-ai.png\" alt=\"Illustrator\"></div></a>\n    <a class=\"ab ico\" style=\"left:1711px;top:322px;width:149px;height:156px;--rr:-8deg\"><div class=\"fl\" style=\"--d:5.8s;--dl:-.9s\"><img data-src=\"ic-claude.png\" alt=\"Claude\"></div></a>\n    <a class=\"ab ico\" style=\"left:1731px;top:573px;width:128px;height:135px;--rr:6deg\"><div class=\"fl\" style=\"--d:6.4s;--dl:-2.4s\"><img data-src=\"ic-gpt.png\" alt=\"ChatGPT\"></div></a>\n    <div class=\"ab plat\"></div>\n    <div class=\"ab fig\"><div class=\"ab hero\"><div class=\"idle\"><img data-src=\"hero.webp\" alt=\"3D-персонаж Полины\"></div></div><div class=\"ab mv\"></div></div>\n    <div class=\"ab brk tl\"></div><div class=\"ab brk tr\"></div><div class=\"ab brk bl\"></div><div class=\"ab brk br\"></div>\n    <h2 class=\"ab t-l name\"><div>POLINA</div><div>NASONOVA</div></h2>\n    <div class=\"ab chip\" style=\"top:422px\">HARD SKILLS</div>\n    <div class=\"skills\"></div>\n    <div class=\"ab chip soft\" style=\"top:844px\">SOFT SKILLS</div>\n    <div class=\"ab tags\" style=\"top:906px\"><span class=\"tag\">ответственность</span><span class=\"tag\">хорошо структурирую информацию</span><span class=\"tag\">быстро учусь</span></div>\n    <div class=\"ab tags\" style=\"top:974px\"><span class=\"tag\">хорошее пространственное мышление</span><span class=\"tag\">держу дедлайны</span></div>\n  </div>\n</section>\n\n<!-- ============ C3 · Виды работ (барабан) ============ -->\n<section class=\"sl light drumsl\" data-k=\"drum\" aria-label=\"Виды работ\">\n  <div class=\"grid\"></div>\n  <div class=\"fr\">\n    <svg class=\"ab barcode\"><use href=\"#pf-bc\"/></svg>\n    <div class=\"ab badge\" role=\"img\" aria-label=\"*\"><svg style=\"color:var(--paper)\"><use href=\"#pf-ast\"/></svg></div>\n    <div class=\"ab drum\" role=\"list\" aria-label=\"Виды работ\"></div>\n    <div class=\"ab idx\">[01]</div>\n    <svg class=\"ab ptr l\" viewBox=\"0 0 40 40\"><path d=\"M10 3L40 20 10 37z\"/></svg>\n    <svg class=\"ab ptr r\" viewBox=\"0 0 40 40\"><path d=\"M30 3L0 20 30 37z\"/></svg>\n    <svg class=\"script\" data-dx=\"515\" data-dy=\"-209\" data-op=\".51\" data-sh=\"rgba(0,0,0,.14)\" aria-label=\"sensual art\"></svg>\n    <div class=\"ab foot\">MADE BY Полина Насонова</div>\n    <div class=\"ab foot r\" style=\"white-space:pre\">©2026          @polinanas_design</div>\n  </div>\n</section>\n\n<!-- ============ C4 · My Awards (3 плана) ============ -->\n<section class=\"sl aw\" data-k=\"awards\" data-st=\"1\" aria-label=\"My Awards\">\n  <div class=\"back\"><div class=\"ab glow\"></div></div>\n  <div class=\"grid\"></div>\n  <div class=\"fr\">\n    <!-- дальний план: изометрический зал -->\n    <div class=\"ab scene far\">\n      <img class=\"ab room\" data-src=\"room-iso.webp\" alt=\"Зал наград с пьедесталом\" style=\"left:482px;top:52px;width:1439px;height:988px\">\n      <div class=\"pl\" data-p=\"wn\">\n        <i class=\"ab pglow\" style=\"left:1064px;top:412px;width:320px;height:160px\"></i>\n        <button class=\"ab hit\" style=\"left:1090px;top:400px;width:270px;height:330px\" aria-label=\"1 место — Why Not\"></button>\n        <span class=\"ab lbl\" style=\"left:1159px;top:405px\">Why Not</span>\n      </div>\n      <div class=\"pl\" data-p=\"bd\">\n        <i class=\"ab pglow\" style=\"left:815px;top:480px;width:300px;height:150px\"></i>\n        <button class=\"ab hit\" style=\"left:845px;top:470px;width:240px;height:290px\" aria-label=\"2 место — Bond\"></button>\n        <span class=\"ab lbl\" style=\"left:918px;top:467px\">Bond</span>\n      </div>\n      <div class=\"pl soon\" data-p=\"soon\">\n        <i class=\"ab pglow\" style=\"left:1290px;top:570px;width:290px;height:145px\"></i>\n        <button class=\"ab hit\" style=\"left:1300px;top:560px;width:260px;height:270px\" aria-label=\"3 место — скоро\"></button>\n        <span class=\"ab lbl\" style=\"left:1384px;top:552px\">скоро</span>\n      </div>\n      <div class=\"ab medal\"><i class=\"mglow\"></i><img data-src=\"medal.png\" alt=\"Медаль\"></div>\n      <div class=\"ab mini\" style=\"left:659px;top:463px;width:147px;height:330px\"><i class=\"shd\"></i><img data-src=\"hero.webp\" alt=\"\"></div>\n    </div>\n    <!-- ближний план: пьедестал спереди -->\n    <div class=\"ab scene near\">\n      <img class=\"ab\" data-src=\"room-front.jpg\" alt=\"Пьедестал на три места\" style=\"left:0;top:0;width:1920px;height:1080px\">\n      <div class=\"ab shade-t\"></div><div class=\"ab shade-b\"></div>\n      <div class=\"pl\" data-p=\"wn\">\n        <i class=\"ab pglow\" style=\"left:690px;top:490px;width:540px;height:130px\"></i>\n        <button class=\"ab hit\" style=\"left:705px;top:440px;width:520px;height:525px\" aria-label=\"1 место — Why Not\"></button>\n        <span class=\"ab spot\" style=\"left:867px;top:532px\"></span>\n        <span class=\"ab lbl big\" style=\"left:892px;top:443px\">Why Not</span>\n      </div>\n      <div class=\"pl\" data-p=\"bd\">\n        <i class=\"ab pglow\" style=\"left:240px;top:585px;width:470px;height:120px\"></i>\n        <button class=\"ab hit\" style=\"left:240px;top:510px;width:465px;height:445px\" aria-label=\"2 место — Bond\"></button>\n        <span class=\"ab spot\" style=\"left:381px;top:605px\"></span>\n        <span class=\"ab lbl big\" style=\"left:425px;top:516px\">Bond</span>\n      </div>\n      <div class=\"pl soon\" data-p=\"soon\">\n        <i class=\"ab pglow\" style=\"left:1215px;top:640px;width:470px;height:120px\"></i>\n        <button class=\"ab hit\" style=\"left:1222px;top:600px;width:250px;height:355px\" aria-label=\"3 место — скоро\"></button>\n        <span class=\"ab spot\" style=\"left:1351px;top:666px\"></span>\n        <span class=\"ab lbl big\" style=\"left:1390px;top:578px\">скоро</span>\n      </div>\n      <div class=\"ab big-fig\" style=\"left:1469px;top:229px;width:398px;height:896px\"><img data-src=\"hero.webp\" alt=\"\"></div>\n      <div class=\"ab hint\" style=\"left:730px;top:947px;width:460px;height:93px\"><span class=\"cur\"><svg viewBox=\"0 0 18 26\"><path d=\"M1 1v21.5l5.6-5.2 3.7 8 3.6-1.6-3.7-7.9 7.5-.3z\" fill=\"#0d0d0d\"/></svg></span><span>Нажми на место на пьедестале — расскажу, за что награда</span></div>\n    </div>\n\n    <h2 class=\"ab t-aw\">MY AWARDS</h2>\n    <div class=\"ab aw-script\">design app</div>\n    <div class=\"ab p1 ui\">\n      <p class=\"sub\">Награды за дизайн-решения: продуктовые кейсы, которые взяли призовые места</p>\n      <button class=\"more\" type=\"button\"><span class=\"cur\"><svg viewBox=\"0 0 18 26\"><path d=\"M1 1v21.5l5.6-5.2 3.7 8 3.6-1.6-3.7-7.9 7.5-.3z\" fill=\"#0d0d0d\"/></svg></span>подробнее</button>\n    </div>\n    <button class=\"ab pill-back b2 ui\" type=\"button\">← зал наград</button>\n    <button class=\"ab pill-back b3 ui\" type=\"button\">← к пьедесталу</button>\n    <div class=\"ab card ui\" data-c=\"wn\">\n      <img data-src=\"logo-tbank-ocean.png\" alt=\"Т-Банк × Океан\" width=\"318\" height=\"64\">\n      <div class=\"place\">1 место</div>\n      <div class=\"what\">Победитель смены «Океан» × Т-Банк</div>\n      <div class=\"meta\">Why Not · Head of Design · 2026</div>\n    </div>\n    <div class=\"ab card ui\" data-c=\"bd\">\n      <img data-src=\"logo-cu.png\" alt=\"Центральный университет\" width=\"96\" height=\"64\">\n      <div class=\"place\">2 место</div>\n      <div class=\"what\">Призёр летней школы Центрального университета</div>\n      <div class=\"meta\">Bond · продуктовый дизайн · 2026</div>\n    </div>\n    <button class=\"ab cta ui\" data-c=\"wn\" type=\"button\">Смотреть кейс Why Not<span class=\"arr\">→</span></button>\n    <button class=\"ab cta ui\" data-c=\"bd\" type=\"button\">Смотреть кейс Bond<span class=\"arr\">→</span></button>\n  </div>\n</section>\n\n<!-- кейсы открываются поверх слайдов -->\n<div class=\"case\" aria-hidden=\"true\"></div>\n<button class=\"back-btn\" type=\"button\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 12H5M11 6l-6 6 6 6\"/></svg>Вернуться обратно</button>\n</div>\n");
})();

/* Portfolio '26 — движок слайдов и анимации. Без библиотек. */
(() => {
const root = document.getElementById('pf');
if (!root || root.dataset.ready) return;
root.dataset.ready = '1';
const ASSETS = window.PF_ASSETS || root.dataset.assets || 'assets/';
const GLB = (window.PF_GLB || root.dataset.glb || 'hero.glb').replace(/^(?!https?:|\/|data:)/, ASSETS);
const SCRIPT = {"offset":[68.046875,728.234375],"glyphs":"M 15.0390625 89.6484375 L 16.9921875 89.6484375 C 18.684895873069763 88.4765625 22.005208492279053 85.87239599227905 26.953125 81.8359375 C 32.03125 77.66927099227905 34.83072918653488 75.390625 35.3515625 75 C 36.00260418653488 74.47916668653488 39.77864599227905 70.76822900772095 46.6796875 63.8671875 C 47.20052081346512 63.21614581346512 47.98177087306976 61.848958253860474 49.0234375 59.765625 C 51.236979246139526 55.078125 53.841145753860474 52.734375 56.8359375 52.734375 C 58.65885412693024 52.734375 59.5703125 53.7109375 59.5703125 55.6640625 C 59.5703125 57.48697912693024 58.91927087306976 59.5703125 57.6171875 61.9140625 C 56.31510412693024 64.2578125 55.6640625 66.08072912693024 55.6640625 67.3828125 L 55.6640625 103.90625 C 66.3411455154419 103.90625 73.6328125 101.82291650772095 77.5390625 97.65625 C 79.1015625 96.09375 81.25 93.75 83.984375 90.625 C 86.84895825386047 87.5 89.77864575386047 84.765625 92.7734375 82.421875 L 92.7734375 84.375 C 92.7734375 88.93229150772095 89.97395849227905 93.61979150772095 84.375 98.4375 C 78.77604150772095 103.125 72.91666650772095 106.57552075386047 66.796875 108.7890625 C 60.67708349227905 111.00260424613953 56.4453125 112.109375 54.1015625 112.109375 C 51.7578125 112.109375 50.13020831346512 112.04427082836628 49.21875 111.9140625 C 45.703125 111.9140625 42.3828125 111.26302087306976 39.2578125 109.9609375 C 36.1328125 108.7890625 32.48697900772095 106.96614575386047 28.3203125 104.4921875 C 24.283854007720947 102.01822924613953 21.028645753860474 100.1953125 18.5546875 99.0234375 C 13.0859375 102.66927075386047 8.59375 104.4921875 5.078125 104.4921875 C 1.6927082538604736 104.4921875 0 103.77604162693024 0 102.34375 C 0 101.69270831346512 0.6510416269302368 100.71614587306976 1.953125 99.4140625 C 3.125 98.11197912693024 5.729166507720947 96.74479162693024 9.765625 95.3125 L 6.0546875 89.6484375 C 5.403645813465118 89.12760418653488 5.46875 88.73697915673256 6.25 88.4765625 C 7.03125 88.0859375 7.6171875 87.890625 8.0078125 87.890625 L 11.328125 88.671875 C 13.671875 89.32291668653488 14.90885417163372 89.6484375 15.0390625 89.6484375 Z M 26.171875 93.359375 C 27.604166626930237 96.22395825386047 30.989583492279053 98.6328125 36.328125 100.5859375 C 41.66666650772095 102.5390625 46.484375 103.515625 50.78125 103.515625 C 50.78125 92.1875 50 82.03125 48.4375 73.046875 C 45.572916746139526 74.73958337306976 43.75 75.9765625 42.96875 76.7578125 C 42.1875 77.40885418653488 39.453125 80.14322900772095 34.765625 84.9609375 C 30.078125 89.77864599227905 27.213541626930237 92.578125 26.171875 93.359375 Z M 82.4765625 89.2578125 C 82.34635417163372 88.0859375 82.28125 86.97916662693024 82.28125 85.9375 C 82.28125 77.6041669845581 85.015625 69.0104169845581 90.484375 60.15625 C 96.08333349227905 51.302083015441895 103.2447919845581 46.875 111.96875 46.875 C 113.66145837306976 46.875 115.02864587306976 47.39583337306976 116.0703125 48.4375 C 117.11197912693024 49.34895831346512 117.6328125 50.9765625 117.6328125 53.3203125 C 117.6328125 55.533854246139526 116.98177087306976 58.203125 115.6796875 61.328125 C 114.5078125 64.32291674613953 112.61979174613953 67.3828125 110.015625 70.5078125 C 107.54166674613953 73.6328125 105.39322912693024 76.171875 103.5703125 78.125 C 101.74739587306976 80.078125 99.14322924613953 82.6171875 95.7578125 85.7421875 C 92.50260424613953 88.8671875 90.54947918653488 90.75520831346512 89.8984375 91.40625 C 89.76822917163372 92.44791662693024 89.703125 93.03385417163372 89.703125 93.1640625 C 89.703125 96.6796875 91.39583325386047 99.4140625 94.78125 101.3671875 C 98.16666674613953 103.3203125 101.68229174613953 104.296875 105.328125 104.296875 C 114.0520830154419 104.296875 120.953125 102.734375 126.03125 99.609375 C 131.23958349227905 96.484375 137.22916650772095 91.2109375 144 83.7890625 C 145.04166662693024 82.48697912693024 145.62760417163372 81.4453125 145.7578125 80.6640625 C 146.01822915673256 79.8828125 146.734375 79.03645831346512 147.90625 78.125 C 149.20833337306976 78.64583331346512 149.859375 79.8828125 149.859375 81.8359375 C 148.55729162693024 85.87239599227905 145.953125 90.234375 142.046875 94.921875 C 138.140625 99.47916650772095 133.51822900772095 103.38541674613953 128.1796875 106.640625 C 120.7578125 110.9375 114.44270849227905 113.0859375 109.234375 113.0859375 C 104.15625 113.0859375 99.20833349227905 111.328125 94.390625 107.8125 C 89.57291650772095 104.296875 85.6015625 98.1119794845581 82.4765625 89.2578125 Z M 112.359375 54.1015625 C 106.76041650772095 54.1015625 101.55208349227905 57.09635400772095 96.734375 63.0859375 C 91.91666650772095 69.07552099227905 89.5078125 74.8046875 89.5078125 80.2734375 C 89.5078125 82.09635412693024 89.63802084326744 83.3984375 89.8984375 84.1796875 C 94.71614599227905 81.57552075386047 99.6640625 77.1484375 104.7421875 70.8984375 C 109.8203125 64.51822900772095 112.359375 58.91927099227905 112.359375 54.1015625 Z M 184.6796875 89.453125 C 184.6796875 87.109375 184.6796875 83.07291650772095 184.6796875 77.34375 C 184.80989582836628 71.484375 184.875 66.47135400772095 184.875 62.3046875 C 181.22916674613953 63.0859375 175.890625 67.7734375 168.859375 76.3671875 C 161.95833349227905 84.9609375 158.18229168653488 89.453125 157.53125 89.84375 C 152.453125 96.61458349227905 148.48177075386047 101.43229174613953 145.6171875 104.296875 C 144.4453125 105.859375 142.55729174613953 106.640625 139.953125 106.640625 L 139.953125 102.34375 L 148.3515625 75.1953125 C 148.3515625 65.6901044845581 149.97916674613953 58.65885400772095 153.234375 54.1015625 C 154.14583331346512 52.79947912693024 154.9921875 52.1484375 155.7734375 52.1484375 C 157.07552087306976 52.1484375 157.7265625 54.36197900772095 157.7265625 58.7890625 C 157.7265625 63.0859375 157.07552087306976 67.90364599227905 155.7734375 73.2421875 C 154.47135412693024 78.45052099227905 153.8203125 82.8125 153.8203125 86.328125 C 154.86197912693024 85.28645837306976 157.98697900772095 81.640625 163.1953125 75.390625 C 168.40364599227905 69.140625 171.52864587306976 65.49479162693024 172.5703125 64.453125 C 173.48177081346512 63.93229168653488 175.04427075386047 62.630208253860474 177.2578125 60.546875 C 181.9453125 56.38020849227905 186.046875 54.296875 189.5625 54.296875 C 191.515625 54.296875 192.75260418653488 54.94791662693024 193.2734375 56.25 C 193.40364582836628 57.68229162693024 193.46875 60.026041746139526 193.46875 63.28125 C 193.46875 66.40625 192.94791662693024 71.41927099227905 191.90625 78.3203125 C 190.86458337306976 85.09114599227905 190.27864582836628 90.49479150772095 190.1484375 94.53125 C 190.1484375 100.65104150772095 192.6875 103.7109375 197.765625 103.7109375 C 201.41145825386047 103.7109375 204.92708325386047 102.734375 208.3125 100.78125 C 211.69791674613953 98.69791674613953 214.43229174613953 96.41927075386047 216.515625 93.9453125 C 218.59895825386047 91.34114575386047 221.0078125 88.41145825386047 223.7421875 85.15625 C 226.4765625 81.77083325386047 228.88541674613953 79.296875 230.96875 77.734375 L 230.96875 79.6875 C 230.96875 85.9375 226.9322919845581 92.44791650772095 218.859375 99.21875 C 210.7864580154419 105.859375 203.4296875 109.1796875 196.7890625 109.1796875 L 190.34375 109.1796875 C 188.390625 107.87760412693024 187.08854168653488 106.640625 186.4375 105.46875 C 185.91666668653488 104.296875 185.52604165673256 103.45052081346512 185.265625 102.9296875 C 185.00520834326744 102.40885418653488 184.80989582836628 101.62760412693024 184.6796875 100.5859375 C 184.6796875 99.4140625 184.6796875 98.56770831346512 184.6796875 98.046875 L 184.6796875 89.453125 Z M 231.4140625 89.6484375 L 233.3671875 89.6484375 C 235.05989587306976 88.4765625 238.38020849227905 85.87239599227905 243.328125 81.8359375 C 248.40625 77.66927099227905 251.20572918653488 75.390625 251.7265625 75 C 252.37760418653488 74.47916668653488 256.15364599227905 70.76822900772095 263.0546875 63.8671875 C 263.5755208134651 63.21614581346512 264.35677087306976 61.848958253860474 265.3984375 59.765625 C 267.6119792461395 55.078125 270.2161457538605 52.734375 273.2109375 52.734375 C 275.03385412693024 52.734375 275.9453125 53.7109375 275.9453125 55.6640625 C 275.9453125 57.48697912693024 275.29427087306976 59.5703125 273.9921875 61.9140625 C 272.69010412693024 64.2578125 272.0390625 66.08072912693024 272.0390625 67.3828125 L 272.0390625 103.90625 C 282.7161455154419 103.90625 290.0078125 101.82291650772095 293.9140625 97.65625 C 295.4765625 96.09375 297.625 93.75 300.359375 90.625 C 303.2239582538605 87.5 306.1536457538605 84.765625 309.1484375 82.421875 L 309.1484375 84.375 C 309.1484375 88.93229150772095 306.34895849227905 93.61979150772095 300.75 98.4375 C 295.15104150772095 103.125 289.29166650772095 106.57552075386047 283.171875 108.7890625 C 277.05208349227905 111.00260424613953 272.8203125 112.109375 270.4765625 112.109375 C 268.1328125 112.109375 266.5052083134651 112.04427082836628 265.59375 111.9140625 C 262.078125 111.9140625 258.7578125 111.26302087306976 255.6328125 109.9609375 C 252.5078125 108.7890625 248.86197900772095 106.96614575386047 244.6953125 104.4921875 C 240.65885400772095 102.01822924613953 237.40364575386047 100.1953125 234.9296875 99.0234375 C 229.4609375 102.66927075386047 224.96875 104.4921875 221.453125 104.4921875 C 218.06770825386047 104.4921875 216.375 103.77604162693024 216.375 102.34375 C 216.375 101.69270831346512 217.02604162693024 100.71614587306976 218.328125 99.4140625 C 219.5 98.11197912693024 222.10416650772095 96.74479162693024 226.140625 95.3125 L 222.4296875 89.6484375 C 221.77864581346512 89.12760418653488 221.84375 88.73697915673256 222.625 88.4765625 C 223.40625 88.0859375 223.9921875 87.890625 224.3828125 87.890625 L 227.703125 88.671875 C 230.046875 89.32291668653488 231.28385417163372 89.6484375 231.4140625 89.6484375 Z M 242.546875 93.359375 C 243.97916662693024 96.22395825386047 247.36458349227905 98.6328125 252.703125 100.5859375 C 258.04166650772095 102.5390625 262.859375 103.515625 267.15625 103.515625 C 267.15625 92.1875 266.375 82.03125 264.8125 73.046875 C 261.9479167461395 74.73958337306976 260.125 75.9765625 259.34375 76.7578125 C 258.5625 77.40885418653488 255.828125 80.14322900772095 251.140625 84.9609375 C 246.453125 89.77864599227905 243.58854162693024 92.578125 242.546875 93.359375 Z M 346.703125 61.5234375 C 345.01041662693024 70.1171875 344.1640625 77.27864599227905 344.1640625 83.0078125 C 344.1640625 88.73697900772095 344.5546875 92.96875 345.3359375 95.703125 C 346.2473958134651 98.30729174613953 347.6796875 100.32552087306976 349.6328125 101.7578125 C 351.7161457538605 103.19010412693024 353.47395837306976 103.97135417163372 354.90625 104.1015625 C 356.46875 104.23177082836628 358.3567707538605 104.23177082836628 360.5703125 104.1015625 C 369.9453125 99.54427099227905 375.54427087306976 97.265625 377.3671875 97.265625 C 379.3203125 97.265625 380.296875 97.59114581346512 380.296875 98.2421875 C 380.296875 99.15364581346512 378.4088542461395 100.71614575386047 374.6328125 102.9296875 C 370.8567707538605 105.14322924613953 366.16927099227905 106.77083337306976 360.5703125 107.8125 C 346.2473955154419 107.8125 339.0859375 101.3020830154419 339.0859375 88.28125 C 339.0859375 86.84895837306976 339.1510416716337 85.3515625 339.28125 83.7890625 C 338.5 85.22135412693024 337.39322912693024 87.43489575386047 335.9609375 90.4296875 C 334.65885412693024 93.29427075386047 333.6171875 95.5078125 332.8359375 97.0703125 C 332.0546875 98.6328125 330.8828125 100.52083325386047 329.3203125 102.734375 C 327.7578125 104.81770825386047 326.1953125 106.38020837306976 324.6328125 107.421875 C 320.3359375 110.15625 315.32291650772095 111.5234375 309.59375 111.5234375 C 307.1197917461395 111.26302084326744 305.1015625 110.67708331346512 303.5390625 109.765625 C 300.9348957538605 108.33333337306976 299.6328125 105.2734375 299.6328125 100.5859375 C 299.6328125 92.2526044845581 304.90625 78.38541603088379 315.453125 58.984375 C 316.234375 60.546875 316.625 62.3046875 316.625 64.2578125 C 316.625 66.08072912693024 315.97395837306976 68.68489575386047 314.671875 72.0703125 C 313.5 75.32552075386047 311.546875 79.8828125 308.8125 85.7421875 C 306.2083332538605 91.6015625 304.7109375 96.80989599227905 304.3203125 101.3671875 C 304.3203125 104.1015625 305.23177087306976 105.59895834326744 307.0546875 105.859375 C 307.7057291865349 105.859375 309.0078125 105.859375 310.9609375 105.859375 C 315.77864599227905 105.859375 320.66145849227905 102.99479150772095 325.609375 97.265625 C 330.6875 91.40625 334.6588542461395 85.09114599227905 337.5234375 78.3203125 C 340.3880207538605 71.41927099227905 341.8203125 65.95052099227905 341.8203125 61.9140625 L 343.96875 59.5703125 C 345.79166662693024 59.5703125 346.703125 60.22135412693024 346.703125 61.5234375 Z M 415.8984375 60.15625 C 412.1223957538605 69.7916669845581 410.234375 78.7760419845581 410.234375 87.109375 C 410.234375 100.9114580154419 417.7213544845581 107.8125 432.6953125 107.8125 C 436.4713542461395 107.29166668653488 439.27083337306976 106.51041662693024 441.09375 105.46875 C 443.046875 104.42708337306976 445.1302082538605 102.66927075386047 447.34375 100.1953125 C 449.5572917461395 97.59114575386047 451.7057292461395 95.44270837306976 453.7890625 93.75 L 454.765625 93.75 C 454.1145833134651 101.04166650772095 451.57552099227905 105.98958325386047 447.1484375 108.59375 C 442.8515625 111.06770825386047 436.92708349227905 112.3046875 429.375 112.3046875 C 413.0989589691162 112.3046875 404.30989587306976 105.46875 403.0078125 91.796875 C 402.3567708134651 95.18229174613953 399.36197900772095 99.15364599227905 394.0234375 103.7109375 C 388.81510400772095 108.13802099227905 384.12760400772095 110.3515625 379.9609375 110.3515625 C 379.70052084326744 110.3515625 379.375 110.3515625 378.984375 110.3515625 C 370.9114580154419 108.13802075386047 366.875 103.3203125 366.875 95.8984375 C 366.875 86.2630205154419 371.8880205154419 76.8880205154419 381.9140625 67.7734375 C 389.7265625 60.61197900772095 397.34375 57.03125 404.765625 57.03125 C 408.93229150772095 57.03125 412.6432292461395 58.072916746139526 415.8984375 60.15625 Z M 372.9296875 94.921875 C 372.9296875 97.00520825386047 372.9947916716337 98.69791662693024 373.125 100 C 373.38541665673256 101.171875 374.03645837306976 102.27864587306976 375.078125 103.3203125 C 376.25 104.36197912693024 377.8776042461395 104.8828125 379.9609375 104.8828125 C 385.69010400772095 104.62239584326744 391.41927099227905 100.0651044845581 397.1484375 91.2109375 C 403.0078125 82.2265625 406.1328125 74.54427099227905 406.5234375 68.1640625 C 404.4401042461395 65.55989575386047 401.5755207538605 64.2578125 397.9296875 64.2578125 C 393.2421875 64.2578125 388.359375 67.25260400772095 383.28125 73.2421875 C 378.203125 79.23177099227905 374.75260412693024 86.4583330154419 372.9296875 94.921875 Z M 439.9765625 87.109375 C 440.4973958134651 72.5260419845581 444.6640625 54.81770896911621 452.4765625 33.984375 C 460.2890625 13.151041030883789 466.86458349227905 1.8229166269302368 472.203125 0 C 473.765625 0 474.8723958134651 1.4973957538604736 475.5234375 4.4921875 C 476.1744791865349 7.486979246139526 476.5 9.9609375 476.5 11.9140625 C 476.5 18.9453125 475.0026042461395 27.278645515441895 472.0078125 36.9140625 C 469.0130207538605 46.419270515441895 465.49739599227905 54.1015625 461.4609375 59.9609375 C 459.8984375 62.565104246139526 457.75 65.29947924613953 455.015625 68.1640625 C 452.4114582538605 71.02864575386047 450.39322912693024 73.69791674613953 448.9609375 76.171875 C 447.65885412693024 78.515625 447.0078125 81.51041674613953 447.0078125 85.15625 C 447.0078125 91.66666650772095 448.765625 97.00520849227905 452.28125 101.171875 C 455.9270832538605 105.33854150772095 461.00520849227905 107.421875 467.515625 107.421875 C 478.3229169845581 107.421875 485.1588542461395 103.7109375 488.0234375 96.2890625 L 490.171875 96.2890625 C 490.171875 101.3671875 487.6328125 105.40364575386047 482.5546875 108.3984375 C 477.4765625 111.39322924613953 471.74739599227905 112.890625 465.3671875 112.890625 C 458.98697900772095 112.890625 453.51822900772095 110.48177099227905 448.9609375 105.6640625 C 444.40364599227905 100.71614599227905 441.40885412693024 94.53125 439.9765625 87.109375 Z M 471.421875 13.0859375 C 470.38020837306976 14.2578125 468.6223957538605 16.9921875 466.1484375 21.2890625 C 463.8046875 25.5859375 462.4375 28.385416626930237 462.046875 29.6875 C 453.3229169845581 52.47395896911621 448.9609375 64.77864587306976 448.9609375 66.6015625 C 454.4296875 62.825520753860474 459.5078125 54.947916984558105 464.1953125 42.96875 C 468.8828125 30.859375 471.2916666716337 20.8984375 471.421875 13.0859375 Z M 611.765625 60.15625 C 607.9895832538605 69.7916669845581 606.1015625 78.7760419845581 606.1015625 87.109375 C 606.1015625 100.9114580154419 613.5885419845581 107.8125 628.5625 107.8125 C 632.3385417461395 107.29166668653488 635.1380208730698 106.51041662693024 636.9609375 105.46875 C 638.9140625 104.42708337306976 640.9973957538605 102.66927075386047 643.2109375 100.1953125 C 645.4244792461395 97.59114575386047 647.5729167461395 95.44270837306976 649.65625 93.75 L 650.6328125 93.75 C 649.9817708134651 101.04166650772095 647.442708492279 105.98958325386047 643.015625 108.59375 C 638.71875 111.06770825386047 632.794270992279 112.3046875 625.2421875 112.3046875 C 608.9661464691162 112.3046875 600.1770833730698 105.46875 598.875 91.796875 C 598.2239583134651 95.18229174613953 595.229166507721 99.15364599227905 589.890625 103.7109375 C 584.682291507721 108.13802099227905 579.994791507721 110.3515625 575.828125 110.3515625 C 575.5677083432674 110.3515625 575.2421875 110.3515625 574.8515625 110.3515625 C 566.7786455154419 108.13802075386047 562.7421875 103.3203125 562.7421875 95.8984375 C 562.7421875 86.2630205154419 567.7552080154419 76.8880205154419 577.78125 67.7734375 C 585.59375 60.61197900772095 593.2109375 57.03125 600.6328125 57.03125 C 604.799479007721 57.03125 608.5104167461395 58.072916746139526 611.765625 60.15625 Z M 568.796875 94.921875 C 568.796875 97.00520825386047 568.8619791716337 98.69791662693024 568.9921875 100 C 569.2526041567326 101.171875 569.9036458730698 102.27864587306976 570.9453125 103.3203125 C 572.1171875 104.36197912693024 573.7447917461395 104.8828125 575.828125 104.8828125 C 581.557291507721 104.62239584326744 587.286458492279 100.0651044845581 593.015625 91.2109375 C 598.875 82.2265625 602 74.54427099227905 602.390625 68.1640625 C 600.3072917461395 65.55989575386047 597.4427082538605 64.2578125 593.796875 64.2578125 C 589.109375 64.2578125 584.2265625 67.25260400772095 579.1484375 73.2421875 C 574.0703125 79.23177099227905 570.6197916269302 86.4583330154419 568.796875 94.921875 Z M 686.625 97.265625 C 686.7552083283663 100.26041674613953 689.033854007721 101.7578125 693.4609375 101.7578125 C 696.0651042461395 101.7578125 698.9947917461395 101.23697912693024 702.25 100.1953125 C 705.5052082538605 99.15364587306976 708.6302082538605 98.50260415673256 711.625 98.2421875 C 714.75 97.98177084326744 716.3125 98.76302087306976 716.3125 100.5859375 C 710.84375 104.23177075386047 703.2916669845581 106.38020831346512 693.65625 107.03125 C 693.1354166865349 107.16145832836628 692.6145833134651 107.2265625 692.09375 107.2265625 C 688.4479167461395 107.2265625 685.5833332538605 106.38020837306976 683.5 104.6875 C 681.546875 102.86458337306976 680.5703125 100.91145825386047 680.5703125 98.828125 C 680.5703125 96.74479174613953 680.7005208432674 94.98697912693024 680.9609375 93.5546875 C 680.9609375 90.69010424613953 681.546875 86.5234375 682.71875 81.0546875 C 684.0208333730698 75.5859375 684.671875 71.484375 684.671875 68.75 C 682.328125 68.75 678.291666507721 69.27083337306976 672.5625 70.3125 C 666.963541507721 71.22395831346512 662.9270832538605 72.0703125 660.453125 72.8515625 C 657.1979167461395 89.12760353088379 651.5338544845581 99.93489599227905 643.4609375 105.2734375 C 641.1171875 106.8359375 639.2942708730698 107.6171875 637.9921875 107.6171875 C 636.8203125 107.6171875 635.9088541865349 107.35677081346512 635.2578125 106.8359375 C 634.7369791865349 106.18489581346512 634.4765625 105.46875 634.4765625 104.6875 C 634.4765625 103.77604168653488 635.0625 102.60416662693024 636.234375 101.171875 C 640.270833492279 101.43229165673256 643.265625 99.47916650772095 645.21875 95.3125 C 647.171875 91.40625 648.734375 87.23958349227905 649.90625 82.8125 C 651.2083333730698 78.25520849227905 652.25 74.93489575386047 653.03125 72.8515625 C 646.911458492279 70.37760424613953 643.8515625 67.25260424613953 643.8515625 63.4765625 C 643.8515625 56.57552099227905 646.846354007721 51.888020753860474 652.8359375 49.4140625 C 654.9192707538605 48.6328125 657.0026042461395 48.2421875 659.0859375 48.2421875 C 661.1692707538605 48.2421875 663.0572916269302 48.95833337306976 664.75 50.390625 C 666.5729166269302 51.82291662693024 667.484375 53.841145753860474 667.484375 56.4453125 C 667.484375 59.049479246139526 665.7916667461395 62.63020849227905 662.40625 67.1875 C 662.796875 67.1875 665.140625 66.66666662693024 669.4375 65.625 C 681.2864580154419 62.5 688.4479167461395 60.9375 690.921875 60.9375 C 690.921875 64.97395849227905 690.2057291269302 71.09375 688.7734375 79.296875 C 687.3411458730698 87.3697919845581 686.625 93.359375 686.625 97.265625 Z M 657.328125 53.515625 C 654.8541667461395 53.515625 652.7708333730698 56.18489599227905 651.078125 61.5234375 C 651.078125 63.8671875 652.9661457538605 65.75520837306976 656.7421875 67.1875 C 659.4765625 64.453125 660.84375 61.783854246139526 660.84375 59.1796875 C 660.84375 58.13802087306976 660.5182291865349 56.96614587306976 659.8671875 55.6640625 C 659.3463541865349 54.23177087306976 658.5 53.515625 657.328125 53.515625 Z M 706.796875 68.359375 L 704.453125 68.9453125 C 704.0625 69.3359375 702.9557291269302 69.66145834326744 701.1328125 69.921875 C 699.3098958730698 70.18229165673256 697.5520833730698 70.18229165673256 695.859375 69.921875 C 694.1666666269302 69.66145834326744 693.3854166716337 69.01041662693024 693.515625 67.96875 C 693.2552083432674 64.19270825386047 695.6640625 62.5 700.7421875 62.890625 C 706.080729007721 63.28125 709.2057291865349 61.588541746139526 710.1171875 57.8125 L 719.296875 22.8515625 L 723.0078125 19.140625 C 724.3098958730698 19.53125 724.9609375 20.703125 724.9609375 22.65625 L 724.765625 24.609375 L 715.5859375 61.5234375 L 715.5859375 62.5 C 716.6276041269302 62.890625 718.1901042461395 63.0859375 720.2734375 63.0859375 C 722.3567707538605 63.0859375 726.067708492279 62.36979162693024 731.40625 60.9375 C 736.744791507721 59.375 739.8046875 58.59375 740.5859375 58.59375 C 740.5859375 65.75520849227905 735.7682294845581 69.3359375 726.1328125 69.3359375 C 723.1380207538605 69.3359375 719.7526042461395 69.01041668653488 715.9765625 68.359375 C 713.1119792461395 74.86979150772095 711.6796875 80.859375 711.6796875 86.328125 C 711.6796875 91.66666650772095 713.1119792461395 96.61458349227905 715.9765625 101.171875 C 718.8411457538605 105.59895849227905 723.268229007721 107.8125 729.2578125 107.8125 C 735.377604007721 106.90104168653488 740.0651042461395 105.46875 743.3203125 103.515625 C 746.7057292461395 101.43229174613953 749.1796875 100 750.7421875 99.21875 C 752.3046875 98.30729168653488 753.8671875 97.8515625 755.4296875 97.8515625 C 756.9921875 97.8515625 758.6848958730698 98.046875 760.5078125 98.4375 C 756.8619792461395 104.94791650772095 746.3151035308838 109.24479174613953 728.8671875 111.328125 C 728.4765625 111.328125 728.1510416567326 111.328125 727.890625 111.328125 C 718.90625 111.328125 712.8515625 108.0078125 709.7265625 101.3671875 C 707.3828125 96.54947900772095 706.2109375 91.015625 706.2109375 84.765625 C 706.2109375 78.38541650772095 706.40625 72.91666650772095 706.796875 68.359375 Z","strokes":[{"d":"M69.5 830.4 L72.7 829.9 L80.4 826.4 L82.4 822.4 L89.5 822.4 L91.9 825.6 L96.5 828.9 L104.0 832.6 L110.0 834.6 L120.5 836.1 L132.4 834.4 L141.0 831.6 L148.0 826.9 L156.2 818.4 L158.5 815.2 L160.7 810.6","g":0},{"d":"M124.5 784.2 L121.2 788.9 L119.0 796.4 L120.0 798.1 L121.0 817.9 L121.0 834.1 L119.4 835.9","g":0},{"d":"M89.5 822.4 L91.0 818.6 L110.0 801.2 L113.5 798.6 L119.0 796.9","g":0},{"d":"M82.4 822.4 L80.4 820.4 L76.0 817.6 L74.2 817.2","g":0},{"d":"M216.0 807.7 L215.9 809.4 L214.4 812.7 L208.2 820.4 L202.0 826.4 L195.2 831.2 L191.9 832.9 L183.7 835.7 L176.4 836.6 L167.4 834.9 L161.4 831.7 L157.4 827.6 L155.2 821.2 L153.9 813.9 L155.4 801.6 L157.7 795.7 L163.9 786.6 L169.5 781.7 L172.7 780.1 L176.2 779.1 L179.7 778.9 L182.7 780.2 L182.7 783.4 L181.9 787.4 L178.9 793.9 L171.7 803.2 L164.5 810.4 L160.2 813.9 L154.5 815.7","g":1},{"d":"M208.5 833.9 L211.5 829.6 L217.4 818.6 L220.0 798.4 L223.5 782.1","g":2},{"d":"M217.4 818.6 L223.5 816.2 L239.2 797.7 L247.9 789.7 L250.0 788.4 L255.9 787.1 L256.7 787.4 L257.0 788.4 L257.0 792.7 L255.4 816.2 L255.4 826.7 L257.2 831.7 L260.7 834.4 L264.9 834.6 L272.0 833.4 L276.2 831.7 L282.0 828.1 L287.9 822.6 L292.7 816.9 L296.4 811.6 L298.9 805.9","g":2},{"d":"M286.4 830.4 L289.2 829.9 L296.7 826.4 L298.7 822.4 L306.0 822.4 L307.7 818.2 L326.4 801.2 L329.5 798.7 L335.5 796.9 L336.4 797.7 L336.7 800.7 L337.5 819.9 L337.5 834.1 L335.9 835.9 L327.7 834.9 L320.4 832.6 L310.4 827.2 L307.5 824.9 L306.0 822.4","g":3},{"d":"M298.7 822.4 L296.7 820.4 L292.4 817.6 L290.5 817.2","g":3},{"d":"M335.9 835.9 L348.9 834.4 L355.5 832.4 L360.5 829.9 L364.2 827.1 L370.7 820.6 L375.5 814.2 L377.0 810.6","g":3},{"d":"M335.5 796.9 L336.9 790.4 L340.7 784.4","g":3},{"d":"M383.4 787.1 L383.0 792.4 L373.2 814.9 L370.4 824.2 L369.9 828.6 L370.2 832.1 L371.0 834.2 L372.4 835.6 L378.0 836.7 L381.7 836.6 L386.2 835.4 L390.5 833.1 L394.7 829.1 L398.5 823.9 L405.4 811.1 L408.7 809.2 L409.5 809.9 L409.7 818.9 L411.0 824.9 L413.2 828.7 L418.2 832.6 L421.0 833.6 L424.9 834.1 L430.4 833.7 L447.0 826.4","g":4},{"d":"M408.9 809.2 L411.7 792.2 L412.7 790.1","g":4},{"d":"M483.4 788.4 L477.5 790.9 L473.7 789.2 L470.2 789.1 L462.9 790.2 L460.0 791.2 L455.5 794.1 L450.5 798.4 L444.2 806.2 L440.5 812.9 L438.2 820.1 L437.9 824.2 L439.0 830.2 L441.9 833.7 L445.2 835.1 L449.0 835.6 L453.9 834.2 L459.7 830.4 L463.0 827.1 L465.7 823.9 L468.9 818.6 L473.9 816.2 L477.2 798.6 L477.7 794.1 L477.4 790.9","g":5},{"d":"M473.9 816.2 L474.7 817.1 L474.9 820.9 L476.2 825.9 L479.4 831.2 L482.2 833.9 L486.2 836.1 L490.4 837.4 L495.0 838.1 L505.5 837.6 L509.7 836.4 L512.9 834.7 L517.4 830.6 L522.5 822.1","g":5},{"d":"M540.4 730.1 L539.2 737.2 L541.7 739.1 L541.9 740.1 L541.0 750.2 L538.0 762.6 L534.2 773.4 L526.7 787.9 L523.7 791.9 L519.0 796.6 L514.7 798.2 L513.9 797.7 L514.4 791.4 L520.4 772.6 L528.7 751.2 L535.5 738.9 L539.2 737.2","g":6},{"d":"M514.4 798.2 L512.4 804.4 L511.7 809.6 L511.7 814.9 L513.0 821.9 L515.2 826.9 L517.7 830.7 L521.0 833.9 L524.4 836.1 L529.0 837.7 L533.2 838.2 L539.2 837.9 L544.9 836.7 L548.9 835.1 L552.2 832.9 L555.2 829.6 L556.9 825.6 L558.0 824.4","g":6},{"d":"M679.2 788.4 L673.4 790.9 L668.9 789.1 L664.5 789.2 L656.7 790.9 L652.0 793.6 L646.4 798.4 L639.5 807.1 L636.0 813.7 L634.0 820.1 L633.7 823.9 L634.9 830.2 L637.7 833.7 L641.0 835.1 L644.9 835.6 L649.7 834.2 L656.9 829.2 L661.0 824.6 L665.0 818.4 L669.7 816.2 L673.0 799.1 L673.5 794.1 L673.2 790.9","g":7},{"d":"M669.7 816.2 L670.5 817.1 L670.9 821.6 L671.9 825.4 L673.5 829.1 L675.2 831.2 L678.5 834.2 L681.4 835.7 L686.2 837.4 L691.0 838.1 L699.5 837.9 L704.2 836.9 L708.5 834.9 L713.4 830.4 L718.4 822.1","g":7},{"d":"M705.4 832.9 L711.5 830.1 L714.9 826.4 L719.4 817.9 L723.9 804.6 L724.4 798.9 L723.5 798.1 L718.9 796.2 L716.0 792.9 L715.9 788.2 L717.5 784.1 L720.7 780.6 L722.2 779.7 L725.2 779.2 L729.0 779.7 L731.5 783.2 L731.9 784.6 L731.0 789.1 L729.0 793.2 L728.0 797.7 L724.4 798.9","g":8},{"d":"M728.0 797.7 L733.7 797.2 L749.2 794.1 L755.0 793.6 L755.5 794.1 L755.2 799.6 L751.7 821.1 L751.7 826.9 L753.2 830.2 L757.2 832.2 L763.5 832.4 L769.4 831.6 L780.9 828.1 L783.7 828.4","g":8},{"d":"M755.0 793.6 L758.7 789.2","g":8},{"d":"M763.9 795.6 L769.9 793.9 L777.4 793.4 L778.7 794.2 L779.4 793.7 L795.4 794.1 L801.9 792.1 L805.7 789.7 L807.9 787.6","g":9},{"d":"M779.5 793.7 L787.7 760.2 L789.4 753.9 L791.2 749.4","g":9},{"d":"M778.9 794.2 L776.9 808.1 L777.4 820.2 L779.2 826.4 L781.5 830.9 L785.9 835.1 L789.4 836.7 L793.2 837.6 L802.7 836.9 L811.4 834.6 L824.4 827.7 L828.5 826.6","g":9}],"width":16};
const W = 1920, H = 1080;
const EASE = 'cubic-bezier(.76,0,.18,1)';      // переход слайдов
const OUT = 'cubic-bezier(.16,1,.3,1)';        // появление элементов
const POP = 'cubic-bezier(.3,1.5,.5,1)';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = root) => el.querySelector(s);
const $$ = (s, el = root) => [...el.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- сцена: 1920×1080 вписывается в экран ---------- */
function fit() {
  const vw = root.clientWidth, vh = root.clientHeight;
  const s = Math.min(vw / W, vh / H);
  root.style.setProperty('--s', s);
  root.style.setProperty('--ox', (vw - W * s) / 2 + 'px');
  root.style.setProperty('--oy', (vh - H * s) / 2 + 'px');
}
fit();
addEventListener('resize', fit);

/* картинки: путь к ассетам задаётся одной переменной */
$$('img[data-src]').forEach(img => { img.src = ASSETS + img.dataset.src; img.decoding = 'async'; });

/* штрихкод из макета */
const BARS = [[0,3],[5,1],[8,2],[12,1],[15,4],[21,1],[24,1],[27,3],[32,2],[36,1],[39,1],[42,2],[46,4],[52,1],[55,2],[59,1],[62,3],[67,1],[70,2],[74,1]];
$('#pf-bc').innerHTML = BARS.map(([x, w]) => `<rect x="${x}" y="0" width="${w}" height="44"/>`).join('');

/* ---------- рукописный текст: невидимое перо ---------- */
const NS = 'http://www.w3.org/2000/svg';
let maskN = 0;
function buildScript(svg) {
  const dx = +svg.dataset.dx || 0, dy = +svg.dataset.dy || 0, op = svg.dataset.op || 1;
  const id = 'pf-m' + (++maskN);
  const [ox, oy] = SCRIPT.offset;
  svg.setAttribute('viewBox', '0 0 1920 1080');
  svg.style.filter = `drop-shadow(-3px -2px ${dy ? 18 : 28}px ${svg.dataset.sh})`;
  svg.innerHTML =
    `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-200" y="-200" width="2400" height="1500">` +
    `<g fill="none" stroke="#fff" stroke-width="${SCRIPT.width}" stroke-linecap="round" stroke-linejoin="round">` +
    SCRIPT.strokes.map(s => `<path d="${s.d}"/>`).join('') + `</g></mask></defs>` +
    `<g transform="translate(${dx} ${dy})" opacity="${op}">` +
    `<g mask="url(#${id})"><path class="ink" transform="translate(${ox} ${oy})" d="${SCRIPT.glyphs}"/></g>` +
    `<path class="ink full" opacity="0" transform="translate(${ox} ${oy})" d="${SCRIPT.glyphs}"/></g>`;
  const pens = $$('mask path', svg).map((p, i) => {
    const len = p.getTotalLength() + 2;
    p.style.strokeDasharray = `${len} ${len}`;
    p.style.strokeDashoffset = len;
    return { p, len, g: SCRIPT.strokes[i].g };
  });
  return { svg, pens, full: $('.full', svg) };
}
function hideScript(sc) { sc.pens.forEach(o => o.p.style.strokeDashoffset = o.len); sc.full.setAttribute('opacity', 0); }
function drawScript(sc, speed = 950) {
  // расписание: перо идёт с постоянной скоростью, на стыке букв — короткий отрыв
  let t = 0, prevG = sc.pens[0]?.g;
  const plan = sc.pens.map(o => {
    if (o.g !== prevG) t += (prevG === 6 && o.g === 7) ? 220 : 35;
    prevG = o.g;
    const dur = Math.max(70, o.len / speed * 1000);
    const item = { o, t0: t, dur }; t += dur; return item;
  });
  const total = t;
  if (reduce) { sc.pens.forEach(o => o.p.style.strokeDashoffset = 0); sc.full.setAttribute('opacity', 1); return Promise.resolve(); }
  return new Promise(res => {
    const start = performance.now();
    const tick = now => {
      const e = now - start;
      for (const { o, t0, dur } of plan) {
        let k = Math.min(1, Math.max(0, (e - t0) / dur));
        k = .6 * k + .4 * k * k * (3 - 2 * k);
        o.p.style.strokeDashoffset = o.len * (1 - k);
      }
      if (e < total) requestAnimationFrame(tick);
      else { sc.full.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: 'forwards' }); setTimeout(() => sc.full.setAttribute('opacity', 1), 420); res(); }
    };
    requestAnimationFrame(tick);
  });
}
const scripts = {};
$$('svg.script').forEach(svg => { scripts[svg.closest('.sl').dataset.k] = buildScript(svg); });

/* ---------- помощники анимации ---------- */
const anim = (el, kf, o) => el ? el.animate(kf, Object.assign({ easing: OUT, fill: 'backwards' }, o)) : null;
const rise = (el, delay = 0, dist = 50, dur = 1000) => anim(el, [{ opacity: 0, transform: `translateY(${dist}px)` }, { opacity: 1, transform: 'none' }], { delay, duration: dur });
const fade = (el, delay = 0, dur = 800) => anim(el, [{ opacity: 0 }, { opacity: 1 }], { delay, duration: dur });
const wipe = (el, delay = 0, dur = 1100) => anim(el, [
  { clipPath: 'inset(100% -10% 0 -10%)', transform: 'translateY(55%)' },
  { clipPath: 'inset(-40% -10% -40% -10%)', transform: 'none' }], { delay, duration: dur });
const pop = (el, delay = 0, from = .4) => anim(el, [{ opacity: 0, transform: `scale(${from})` }, { opacity: 1, transform: 'none' }], { delay, duration: 900, easing: POP });

/* ---------- C1 обложка ---------- */
const cover = $('.cover');
const C = {
  played: false,
  enter() {
    if (this.played) return; this.played = true;
    $$('.barcode rect', root); // bars are in a shared symbol: animate the whole mark
    anim($('.barcode', cover), [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 900, delay: 100 });
    pop($('.badge', cover), 250, .2);
    wipe($('.h1', cover), 200);
    $$('.list li', cover).forEach((li, i) => rise(li, 450 + i * 90, 18, 800));
    wipe($('.w1', cover), 550);
    anim($('.pill', cover), [{ transform: 'scaleX(0)', opacity: 0 }, { transform: 'none', opacity: 1 }], { delay: 850, duration: 1100, easing: POP });
    anim($('.pill svg', cover), [{ transform: 'rotate(-180deg) scale(0)' }, { transform: 'none' }], { delay: 1000, duration: 1100, easing: POP, composite: 'add' });
    wipe($('.w2', cover), 750);
    $$('.foot', cover).forEach((f, i) => fade(f, 1300 + i * 100));
    hideScript(scripts.cover);
    setTimeout(() => drawScript(scripts.cover), 1550);
  }
};

/* ---------- C2 персонаж ---------- */
const char = $('.char');
const SKILLS = [['Figma', 9, 'PRO'], ['Tilda', 9, 'PRO'], ['Нейросети и агенты', 7, 'PRO'], ['Photoshop', 3, 'BASE'], ['Illustrator', 3, 'BASE']];
$('.skills', char).innerHTML = SKILLS.map(([n, lv, g], r) =>
  `<div class="ab skill" style="top:${490 + r * 64}px" data-lv="${lv}"><div class="nm">${n}</div>` +
  `<div class="bar">${Array.from({ length: 10 }, (_, i) => `<i class="${i < lv ? 'f' : ''}"></i>`).join('')}</div><div class="gr">${g}</div></div>`).join('');

/* 3D-модель (model-viewer): медленно вращается, можно покрутить мышкой.
   Пока модель грузится, стоит картинка из макета; если не загрузится — картинка останется. */
if (GLB && !/off$/.test(GLB)) {
  const s = document.createElement('script');
  s.type = 'module'; s.src = 'https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js';
  document.head.appendChild(s);
  const mv = document.createElement('model-viewer');
  const attrs = { src: GLB, alt: '3D-персонаж Полины', 'auto-rotate': '', 'auto-rotate-delay': '1500', 'rotation-per-second': '14deg',
    'camera-controls': '', 'disable-zoom': '', 'disable-pan': '', 'touch-action': 'pan-y', 'interaction-prompt': 'none',
    'camera-orbit': '0deg 84deg 5.6m', 'min-camera-orbit': '-Infinity 70deg 5.6m', 'max-camera-orbit': 'Infinity 95deg 5.6m',
    'camera-target': '0m 0m 0m', 'field-of-view': '26deg', 'min-field-of-view': '10deg', 'max-field-of-view': '40deg',
    'interpolation-decay': '120', 'shadow-intensity': '.9', 'shadow-softness': '.7', exposure: '1', 'tone-mapping': 'neutral',
    'environment-image': 'neutral', loading: 'eager', reveal: 'auto' };
  for (const k in attrs) mv.setAttribute(k, attrs[k]);
  mv.addEventListener('load', () => $('.fig', char).classList.add('live'));
  $('.mv', char).appendChild(mv);
}

const CH = {
  played: false,
  fillBars(delay) {
    $$('.skill', char).forEach((row, r) => {
      const segs = $$('i', row), lv = +row.dataset.lv;
      segs.forEach(s => s.classList.remove('f'));
      segs.slice(0, lv).forEach((s, i) => setTimeout(() => {
        s.classList.add('f');
        s.animate([{ transform: 'scaleY(.2)', filter: 'brightness(2)' }, { transform: 'none', filter: 'none' }], { duration: 420, easing: POP });
      }, delay + r * 130 + i * 55));
    });
  },
  enter() {
    const first = !this.played; this.played = true;
    this.fillBars(first ? 900 : 350);
    if (!first) return;
    $$('.name div', char).forEach((d, i) => wipe(d, 150 + i * 120));
    $$('.chip', char).forEach((c, i) => anim(c, [{ transform: 'translateX(-230px)' }, { transform: 'none' }], { delay: 450 + i * 700, duration: 900 }));
    $$('.skill', char).forEach((s, i) => { rise($('.nm', s), 600 + i * 90, 24, 800); fade($('.gr', s), 1500 + i * 130); });
    $$('.tag', char).forEach((t, i) => pop(t, 1300 + i * 90, .6));
    fade($('.spot', char), 200, 1600);
    anim($('.plat', char), [{ transform: 'scale(.15,.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { delay: 350, duration: 1100, easing: POP });
    anim($('.fig', char), [{ transform: 'translateY(90px) scale(.9)', opacity: 0, filter: 'blur(10px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }], { delay: 550, duration: 1300 });
    [['tl', -40, -40], ['tr', 40, -40], ['bl', -40, 40], ['br', 40, 40]].forEach(([c, x, y], i) =>
      anim($('.brk.' + c, char), [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { delay: 700 + i * 60, duration: 900 }));
    $$('.ico', char).forEach((ic, i) => pop(ic, 950 + i * 120, .3));
  }
};

/* ---------- C3 барабан «Виды работ» ---------- */
const drumSl = $('.drumsl');
const ITEMS = ['DESIGN APP', 'WEB SITES', 'GRAPHIC DESIGN', 'POSTERS', 'BRANDING', 'IDENTITY', 'MOBILE UI', 'PRESENTATION'];
const N = ITEMS.length, STEP = 25, R = 225 / Math.sin(STEP * Math.PI / 180);
const drum = $('.drum', drumSl);
drum.innerHTML = ITEMS.map((t, i) => `<div class="it t-xl" role="listitem" data-i="${i}"><span>${t}</span></div>`).join('');
const its = $$('.it', drum);
let pos = 0;
function layoutDrum() {
  its.forEach((el, i) => {
    let k = ((i - pos) % N + N) % N; if (k >= N / 2) k -= N;
    const ph = k * STEP, ak = Math.abs(k);
    if (Math.abs(ph) >= 85) { el.style.opacity = 0; return; }
    const y = R * Math.sin(ph * Math.PI / 180);
    el.style.transform = `translateY(${y.toFixed(1)}px) perspective(2400px) rotateX(${(-ph).toFixed(2)}deg)`;
    el.style.opacity = (ak < 1 ? 1 - .85 * ak : Math.max(0, .15 * (2 - ak))).toFixed(3);
  });
}
layoutDrum();
const blur = $('#pf-vblur feGaussianBlur');
const D = {
  spinning: false,
  async spin() {
    if (this.spinning) return; this.spinning = true;
    const idx = $('.idx', drumSl), ptrs = $$('.ptr', drumSl);
    idx.style.opacity = 0; ptrs.forEach(p => p.style.opacity = 0);
    hideScript(scripts.drum);
    if (reduce) { pos = 0; layoutDrum(); }
    else {
      const from = -(2 * N + 3), over = .16, T1 = 2700, T2 = 520;
      drum.style.filter = 'url(#pf-vblur)';
      await new Promise(res => {
        const t0 = performance.now(); let last = from, lt = t0;
        const tick = now => {
          const e = now - t0;
          if (e < T1) { const p = e / T1; pos = from + (over - from) * (1 - Math.pow(1 - p, 4)); }
          else { const p = Math.min(1, (e - T1) / T2); pos = over * (1 - p * p * (3 - 2 * p)); }
          const v = Math.abs(pos - last) / Math.max(1, now - lt) * 1000; last = pos; lt = now;
          blur.setAttribute('stdDeviation', `0 ${Math.min(14, v * 1.6).toFixed(1)}`);
          layoutDrum();
          if (e < T1 + T2) requestAnimationFrame(tick); else res();
        };
        requestAnimationFrame(tick);
      });
      drum.style.filter = ''; blur.setAttribute('stdDeviation', '0 0');
    }
    pos = 0; layoutDrum();
    const w = $('span', its[0]).getBoundingClientRect().width / parseFloat(getComputedStyle(root).getPropertyValue('--s'));
    idx.style.left = (960 - w / 2 - 76) + 'px';
    anim(idx, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 600, fill: 'forwards' });
    ptrs.forEach((p, i) => anim(p, [{ opacity: 0, transform: `translateX(${i ? 70 : -70}px)` }, { opacity: 1, transform: 'none' }], { duration: 900, easing: POP, fill: 'forwards', delay: 80 }));
    ptrs.forEach((p, i) => p.animate([{ transform: 'none' }, { transform: `translateX(${i ? -8 : 8}px)` }, { transform: 'none' }], { duration: 1400, delay: 1000, iterations: Infinity, easing: 'ease-in-out', composite: 'add' }));
    await drawScript(scripts.drum);
    this.spinning = false;
  },
  enter(dir) {
    $$('.barcode,.badge,.foot', drumSl).forEach((e, i) => fade(e, 200 + i * 60));
    if (dir > 0 || !this.done) { this.done = true; setTimeout(() => this.spin(), 450); }
  }
};
drum.addEventListener('click', () => { if (!D.spinning) go(cur + 1); });

/* ---------- C4 My Awards: зал → пьедестал → награда ---------- */
const aw = $('.aw');
const far = $('.far', aw), near = $('.near', aw), mini = $('.mini', aw), medal = $('.medal', aw);
const POS = { side: [659, 463, 147, 330], wn: [1154, 239, 133, 300], bd: [895, 301, 133, 300] };
const MEDAL = { wn: [1125, 44], bd: [866, 106] };
const ORIGIN = { far: '1224px 560px', near: '962px 700px' };
const UI = { '1': ['.p1'], '2': ['.b2'], '3wn': ['.b3', '.card[data-c=wn]', '.cta[data-c=wn]'], '3bd': ['.b3', '.card[data-c=bd]', '.cta[data-c=bd]'] };
const CASES = {
  wn: { slides: [{ video: 'whynot.mp4', poster: 'whynot-poster.jpg' }, ...Array.from({ length: 14 }, (_, i) => `wn-${String(i + 1).padStart(2, '0')}.webp`)] },
  bd: { slides: Array.from({ length: 7 }, (_, i) => `bd-${String(i + 1).padStart(2, '0')}.webp`) }
};
const AW = {
  st: '1', busy: false, played: false, at: 'side',
  ui(st, on) {
    (UI[st] || []).forEach((sel, i) => $$(sel, aw).forEach(e => {
      e.style.transitionDelay = on ? (120 + i * 110) + 'ms' : '0ms';
      e.classList.toggle('on-ui', on);
    }));
  },
  place(key) {
    const [l, t, w, h] = POS[key]; this.at = key;
    Object.assign(mini.style, { left: l + 'px', top: t + 'px', width: w + 'px', height: h + 'px' });
  },
  async cam(el, a, b, origin, dur, delay = 0) {
    el.style.visibility = 'visible'; el.style.transformOrigin = origin;
    const k = el.animate([
      { transform: a[0], opacity: a[1], filter: `blur(${a[1] ? 0 : 6}px)` },
      { transform: b[0], opacity: b[1], filter: `blur(${b[1] ? 0 : 6}px)` }], { duration: reduce ? 1 : dur, delay: reduce ? 0 : delay, easing: EASE, fill: 'both' });
    await k.finished;
    el.style.transform = b[0] === 'none' ? '' : b[0]; el.style.opacity = b[1]; el.style.filter = '';
    k.cancel();
    if (!b[1]) el.style.visibility = 'hidden';
  },
  hideMedal() {
    if (+getComputedStyle(medal).opacity === 0) return;
    medal.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-40px)' }], { duration: 400, easing: OUT });
    medal.style.opacity = 0;
  },
  async jump(key) {
    const [l0, t0, w0, h0] = POS[this.at];
    this.place(key);
    const [l, t, w, h] = POS[key];
    const dx = (l0 + w0 / 2) - (l + w / 2), dy = (t0 + h0) - (t + h), s = w0 / w;
    mini.style.transformOrigin = '50% 100%';
    if (!reduce) {
      const shd = $('.shd', mini);
      shd.animate([{ opacity: 1 }, { opacity: 0, offset: .15 }, { opacity: 0, offset: .8 }, { opacity: 1 }], { duration: 1050 });
      await mini.animate([
        { transform: `translate(${dx}px,${dy}px) scale(${s})` },
        { transform: `translate(${dx}px,${dy + 10}px) scale(${s * 1.06},${s * .9})`, offset: .12 },
        { transform: `translate(${dx * .5}px,${dy * .5 - 230}px) scale(${(s + 1) / 2}) rotate(-6deg)`, offset: .5, easing: 'cubic-bezier(.5,0,.8,.6)' },
        { transform: 'translate(0,6px) scale(1.08,.86)', offset: .85 },
        { transform: 'none' }], { duration: 1050, easing: 'cubic-bezier(.3,.6,.4,1)' }).finished;
    }
    const [ml, mt] = MEDAL[key];
    Object.assign(medal.style, { left: ml + 'px', top: mt + 'px', opacity: 1 });
    medal.animate([
      { opacity: 0, transform: 'translateY(-170px) scale(.5) rotate(-20deg)' },
      { opacity: 1, transform: 'translateY(16px) scale(1.06) rotate(6deg)', offset: .65 },
      { opacity: 1, transform: 'none' }], { duration: reduce ? 1 : 950, easing: OUT });
  },
  async to(t) {
    if (this.busy || t === this.st || caseOpen) return;
    this.busy = true;
    const f = this.st; this.st = t; aw.dataset.st = t;
    this.ui(f, false);
    const isFar = s => s !== '2';
    if (isFar(f) && !isFar(t)) {                       // камера наезжает на пьедестал
      this.hideMedal();
      await Promise.all([
        this.cam(far, ['none', 1], ['scale(1.9)', 0], ORIGIN.far, 950),
        this.cam(near, ['scale(.8)', 0], ['none', 1], ORIGIN.near, 1000, 250)]);
    } else if (!isFar(f) && isFar(t)) {                // камера отъезжает в зал
      if (t === '1' || this.at !== 'side') this.place('side');
      await Promise.all([
        this.cam(near, ['none', 1], [t === '1' ? 'scale(.8)' : 'scale(.7)', 0], ORIGIN.near, 900),
        this.cam(far, [t === '1' ? 'scale(1.9)' : 'scale(1.35)', 0], ['none', 1], ORIGIN.far, 1000, 150)]);
    }
    if (t === '1') { this.hideMedal(); this.place('side'); }
    if (t === '2') this.nearIn();
    this.ui(t, true);
    if (t[0] === '3') { if (f[0] === '3') this.hideMedal(); await this.jump(t.slice(1)); }
    this.busy = false;
  },
  nearIn() {
    $$('.near .pl:not(.soon) .lbl', aw).forEach((e, i) => anim(e, [{ opacity: 0, transform: 'translateY(-40px)' }, { opacity: 1, transform: 'none' }], { delay: 150 + i * 120, duration: 800, easing: POP }));
    $$('.near .spot', aw).forEach((e, i) => pop(e, 100 + i * 120, .3));
    anim($('.big-fig', aw), [{ opacity: 0, transform: 'translateX(240px) rotate(6deg)' }, { opacity: 1, transform: 'none' }], { delay: 200, duration: 1100 });
    rise($('.hint', aw), 500, 30, 900);
  },
  enter() {
    if (this.played) return; this.played = true;
    wipe($('.t-aw', aw), 150);
    anim($('.aw-script', aw), [{ maskPosition: '100% 0', webkitMaskPosition: '100% 0' }, { maskPosition: '0% 0', webkitMaskPosition: '0% 0' }], { delay: 700, duration: 1500, easing: 'cubic-bezier(.45,.05,.4,1)' });
    fade($('.glow', aw), 100, 1600);
    anim($('.room', aw), [{ opacity: 0, transform: 'translateY(90px) scale(.95)' }, { opacity: 1, transform: 'none' }], { delay: 200, duration: 1300 });
    $$('.far .pl:not(.soon) .lbl', aw).forEach((e, i) => anim(e, [{ opacity: 0, transform: 'translateY(-50px)' }, { opacity: 1, transform: 'none' }], { delay: 1000 + i * 140, duration: 900, easing: POP }));
    anim(mini, [{ opacity: 0, transform: 'translateY(-120px)' }, { opacity: 1, transform: 'translateY(8px) scaleY(.9)', offset: .7 }, { opacity: 1, transform: 'none' }], { delay: 900, duration: 900 });
    setTimeout(() => this.ui('1', true), 350);
  },
  step(d) {
    if (this.busy) return true;
    if (this.st === '1') return d > 0 ? (this.to('2'), true) : false;
    if (d < 0) { this.to(this.st === '2' ? '1' : '2'); return true; }
    return false;
  }
};
$('.more', aw).addEventListener('click', () => AW.to('2'));
$('.b2', aw).addEventListener('click', () => AW.to('1'));
$('.b3', aw).addEventListener('click', () => AW.to('2'));
$$('.pl', aw).forEach(pl => $('.hit', pl).addEventListener('click', () => {
  const p = pl.dataset.p;
  if (p === 'soon') { const l = $('.lbl', pl); l.classList.remove('shake'); void l.offsetWidth; l.classList.add('shake'); return; }
  AW.to('3' + p);
}));
$$('.cta', aw).forEach(b => b.addEventListener('click', () => openCase(CASES[b.dataset.c])));

/* ---------- движок слайдов ---------- */
const slides = $$('.sl');
const CTRL = { cover: C, char: CH, drum: D, awards: AW };
let cur = 0, busy = false, caseOpen = false;
slides.forEach((s, i) => { s.style.zIndex = i === 0 ? 2 : 1; });
slides[0].classList.add('on');

function go(to) {
  if (busy || caseOpen || to < 0 || to >= slides.length || to === cur) return false;
  busy = true;
  const dir = to > cur ? 1 : -1, a = slides[cur], b = slides[to];
  const dur = reduce ? 1 : 1150;
  b.classList.add('anim');
  let moving, still;
  if (dir > 0) {
    // следующий слайд подплывает снизу, текущий уходит в глубину
    a.style.zIndex = 2; b.style.zIndex = 3;
    moving = b.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: dur, easing: EASE });
    still = a.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-7%) scale(.92)', opacity: .35 }], { duration: dur, easing: EASE });
  } else {
    a.style.zIndex = 3; b.style.zIndex = 2;
    moving = a.animate([{ transform: 'none' }, { transform: 'translateY(100%)' }], { duration: dur, easing: EASE });
    still = b.animate([{ transform: 'translateY(-7%) scale(.92)', opacity: .35 }, { transform: 'none', opacity: 1 }], { duration: dur, easing: EASE });
  }
  const c = CTRL[b.dataset.k];
  setTimeout(() => c && c.enter && c.enter(dir), dir > 0 ? dur * .38 : 120);
  moving.onfinish = () => {
    a.classList.remove('on'); b.classList.add('on'); b.classList.remove('anim');
    slides.forEach(s => s.style.zIndex = s === b ? 2 : 1);
    cur = to; busy = false;
    CTRL[a.dataset.k]?.leave?.();
  };
  return true;
}
function step(d) {
  const c = CTRL[slides[cur].dataset.k];
  if (c && c.step && c.step(d)) return;      // слайд с внутренними шагами
  go(cur + d);
}

/* колесо: один жест — один слайд (инерция тачпада не пролистывает дальше) */
let lastWheel = 0, fresh = true, acc = 0;
root.addEventListener('wheel', e => {
  if (caseOpen) return;                       // внутри кейса — обычная прокрутка
  e.preventDefault();
  const now = performance.now(), gap = now - lastWheel; lastWheel = now;
  if (gap > 220) { fresh = true; acc = 0; }
  if (busy || !fresh) return;
  acc += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  if (Math.abs(acc) > 28) { fresh = false; acc = 0; step(Math.sign(e.deltaY || e.deltaX)); }
}, { passive: false });
let ty = null;
root.addEventListener('touchstart', e => { ty = e.touches[0].clientY; }, { passive: true });
root.addEventListener('touchend', e => {
  if (caseOpen || ty === null) return;
  const dy = ty - e.changedTouches[0].clientY; ty = null;
  if (Math.abs(dy) > 45) step(Math.sign(dy));
}, { passive: true });
addEventListener('keydown', e => {
  if (caseOpen) { if (e.key === 'Escape') closeCase(); return; }
  if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); step(1); }
  if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); step(-1); }
});

/* ---------- кейсы поверх слайдов + «Вернуться обратно» ---------- */
const caseEl = $('.case'), backBtn = $('.back-btn');
function openCase(def) {
  if (caseOpen || busy) return;
  caseOpen = true;
  caseEl.innerHTML = (def.slides || []).map(s => s.slot ? `<div class="cs slot">${s.slot}</div>`
    : s.video ? `<video class="cs" src="${ASSETS + s.video}" poster="${s.poster ? ASSETS + s.poster : ''}" autoplay muted loop playsinline preload="auto"></video>`
    : `<img class="cs" loading="lazy" src="${ASSETS + s}" alt="">`).join('') + (def.html || '');
  caseEl.querySelectorAll('video').forEach(v => { v.muted = true; v.play().catch(() => {}); });
  // слайды кейса проявляются при прокрутке
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    e.target.animate([{ opacity: 0, transform: 'translateY(60px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: reduce ? 1 : 900, easing: OUT });
  }), { root: caseEl, threshold: .12 });
  [...caseEl.children].slice(1).forEach(el => io.observe(el));
  caseEl.scrollTop = 0; caseEl.setAttribute('aria-hidden', 'false');
  root.classList.add('case-open');
  caseEl.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: reduce ? 1 : 1000, easing: EASE, fill: 'forwards' });
  slides[cur].animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-6%) scale(.94)', opacity: .3 }], { duration: reduce ? 1 : 1000, easing: EASE, fill: 'forwards' });
  setTimeout(() => backBtn.focus({ preventScroll: true }), 600);
}
function closeCase() {
  if (!caseOpen) return;
  root.classList.remove('case-open');
  const a = caseEl.animate([{ transform: 'none' }, { transform: 'translateY(100%)' }], { duration: reduce ? 1 : 900, easing: EASE, fill: 'forwards' });
  slides[cur].getAnimations().forEach(x => x.reverse());
  a.onfinish = () => { caseOpen = false; caseEl.innerHTML = ''; caseEl.setAttribute('aria-hidden', 'true'); slides[cur].getAnimations().forEach(x => x.cancel()); };
}
backBtn.addEventListener('click', closeCase);

/* ---------- старт ---------- */
const start = () => {
  root.classList.remove('pre');
  C.enter();
};
const fontsReady = document.fonts ? Promise.race([document.fonts.ready, wait(2500)]) : wait(300);
Promise.all([fontsReady, ...['ic-figma.png', 'hero.webp'].map(() => wait(0))]).then(start);

window.PF = { go: i => go(i), next: () => step(1), prev: () => step(-1), openCase, closeCase, get index() { return cur; } };
})();
