/* =========================================================
   Колесо фортуни для Knopka Store (Telegram Mini App)
   Використання:  KnopkaWheel.open().then(prize => { ... })
                  KnopkaWheel.consume()  — після відправки замовлення
   Призи налаштовуються в products.js через const WHEEL = [...]
   ========================================================= */
(function () {
  // ---------- призи за замовчуванням (перекриваються WHEEL у products.js) ----------
  // weight — шанс випадіння (чим більше, тим частіше). Сума не обов'язково 100.
  const DEFAULT_PRIZES = [
    { label: "Знижка 3%",     short: "-3%",    icon: "🏷", weight: 25 },
    { label: "Захисне скло",  short: "Скло",   icon: "🛡", weight: 25 },
    { label: "Знижка 5%",     short: "-5%",    icon: "💸", weight: 10 },
    { label: "Чохол",         short: "Чохол",  icon: "📱", weight: 18 },
    { label: "Знижка 500 ₴",  short: "-500₴",  icon: "💰", weight: 4  },
    { label: "Кабель USB-C",  short: "Кабель", icon: "🔌", weight: 15 },
    { label: "Знижка 10%",    short: "-10%",   icon: "🔥", weight: 1  },
    { label: "Скло + чохол",  short: "Скло+чохол", icon: "🎁", weight: 2 },
  ];
  const PRIZES = (typeof WHEEL !== "undefined" && Array.isArray(WHEEL) && WHEEL.length >= 2) ? WHEEL : DEFAULT_PRIZES;
  const KEY = "kn_wheel_prize";

  const tg = window.Telegram && window.Telegram.WebApp;
  const hap = {
    tick() { try { tg.HapticFeedback.selectionChanged(); } catch (e) {} },
    win()  { try { tg.HapticFeedback.notificationOccurred("success"); } catch (e) {} },
    tap()  { try { tg.HapticFeedback.impactOccurred("medium"); } catch (e) {} },
  };

  // ---------- збереження виграшу (щоб не можна було перекрутити, закривши вікно) ----------
  const cloud = () => { try { return tg && tg.CloudStorage && tg.isVersionAtLeast && tg.isVersionAtLeast("6.9") ? tg.CloudStorage : null; } catch (e) { return null; } };
  function getSaved() {
    return new Promise((res) => {
      let local = null;
      try { local = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
      const cs = cloud();
      if (!cs) return res(local);
      const t = setTimeout(() => res(local), 1500);
      try {
        cs.getItem(KEY, (err, v) => { clearTimeout(t); let c = null; try { c = v ? JSON.parse(v) : null; } catch (e) {} res(c || local); });
      } catch (e) { clearTimeout(t); res(local); }
    });
  }
  function save(p) {
    const s = p ? JSON.stringify(p) : "";
    try { p ? localStorage.setItem(KEY, s) : localStorage.removeItem(KEY); } catch (e) {}
    const cs = cloud(); if (!cs) return;
    try { p ? cs.setItem(KEY, s) : cs.removeItem(KEY); } catch (e) {}
  }

  function pickIndex() {
    const w = PRIZES.map((p) => Math.max(0, +p.weight || 0));
    const sum = w.reduce((a, b) => a + b, 0);
    if (!sum) return Math.floor(Math.random() * PRIZES.length);
    let r = Math.random() * sum;
    for (let i = 0; i < w.length; i++) { r -= w[i]; if (r < 0) return i; }
    return PRIZES.length - 1;
  }
  const code = () => "KN-" + Array.from({ length: 5 }, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 31)]).join("");

  // ---------- стилі ----------
  const css = `
  .kw-ov{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
    display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 18px calc(24px + env(safe-area-inset-bottom));
    opacity:0;transition:opacity .25s;color:#fff;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI",Roboto,sans-serif}
  .kw-ov.on{opacity:1}
  .kw-x{position:absolute;top:14px;right:14px;width:38px;height:38px;border-radius:12px;background:#111;border:1px solid rgba(255,255,255,.08);color:#fff;font-size:20px}
  .kw-h{font-size:24px;font-weight:800;text-align:center;letter-spacing:-.3px;margin:0 0 6px}
  .kw-s{font-size:14px;color:#8a8a8a;text-align:center;margin:0 0 22px;line-height:1.4}
  .kw-wrap{position:relative;width:min(84vw,360px);aspect-ratio:1}
  .kw-wrap canvas{width:100%;height:100%;display:block;border-radius:50%;box-shadow:0 0 0 2px rgba(255,255,255,.25),0 0 40px rgba(255,255,255,.12),0 20px 60px rgba(0,0,0,.6)}
  .kw-pin{position:absolute;left:50%;top:-14px;transform:translateX(-50%);width:0;height:0;border-left:15px solid transparent;border-right:15px solid transparent;
    border-top:30px solid #fff;filter:drop-shadow(0 3px 4px rgba(0,0,0,.6));z-index:2}
  .kw-hub{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:27%;aspect-ratio:1;border-radius:50%;background:#000;color:#fff;
    border:3px solid #fff;font-weight:900;font-size:13px;letter-spacing:.5px;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.1;z-index:2;
    box-shadow:0 4px 18px rgba(0,0,0,.6)}
  .kw-hub:disabled{opacity:1}
  .kw-btn{margin-top:26px;width:100%;max-width:360px;height:54px;border-radius:16px;background:#fff;color:#000;font-weight:800;font-size:16px;border:0}
  .kw-btn:disabled{opacity:.35}
  .kw-res{display:none;flex-direction:column;align-items:center;text-align:center;width:100%;max-width:360px;animation:kwUp .35s cubic-bezier(.2,.8,.2,1)}
  .kw-res .e{font-size:64px;line-height:1;margin-bottom:10px}
  .kw-res .p{font-size:28px;font-weight:900;margin:4px 0 6px;letter-spacing:-.3px}
  .kw-res .c{display:inline-block;margin-top:10px;padding:8px 14px;border-radius:12px;border:1px dashed rgba(255,255,255,.35);font-weight:800;letter-spacing:1px;font-size:15px}
  .kw-ov.won .kw-wrap,.kw-ov.won .kw-btn.spin,.kw-ov.won .kw-h,.kw-ov.won .kw-s{display:none}
  .kw-ov.won .kw-res{display:flex}
  @keyframes kwUp{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}
  .kw-cf{position:fixed;top:-12px;width:8px;height:14px;z-index:61;pointer-events:none;animation:kwFall linear forwards}
  @keyframes kwFall{to{transform:translate(var(--dx),110vh) rotate(var(--r))}}`;
  function injectCss() { if (document.getElementById("kw-css")) return; const s = document.createElement("style"); s.id = "kw-css"; s.textContent = css; document.head.appendChild(s); }

  // ---------- малювання колеса ----------
  // секторы: кожен приз повторюється, щоб секторів було парно і ≥ 8 (чорний/білий чергуються)
  const REP = (() => { const n = PRIZES.length; let r = n < 8 ? Math.ceil(8 / n) : 1; if ((n * r) % 2) r++; return r; })();
  const SEGS = Array.from({ length: PRIZES.length * REP }, (_, j) => j % PRIZES.length);
  const FONT = (px) => `800 ${px}px -apple-system,BlinkMacSystemFont,"SF Pro Display",Roboto,sans-serif`;
  const lines = (p) => String(p.short || p.label).split("\n");

  function draw(cv, rot) {
    const dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 120;
    if (cv.width !== Math.round(W * dpr)) { cv.width = cv.height = Math.round(W * dpr); }
    const c = cv.getContext("2d"), R = cv.width / 2, n = SEGS.length, seg = Math.PI * 2 / n;
    const Rs = R * 0.9;                                   // радіус секторів (далі — обід)
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
    c.translate(R, R);

    // обід
    const rim = c.createLinearGradient(0, -R, 0, R); rim.addColorStop(0, "#2a2a2a"); rim.addColorStop(1, "#0a0a0a");
    c.beginPath(); c.arc(0, 0, R, 0, Math.PI * 2); c.fillStyle = rim; c.fill();

    // єдиний розмір шрифту для всіх підписів
    const maxW = Rs * 0.5, lineH = 1.08;
    let fs = Rs * 0.13;
    const fits = (f) => { c.font = FONT(f); return PRIZES.every((p) => { const L = lines(p); return L.every((t) => c.measureText(t).width <= maxW) && L.length * f * lineH <= 2 * Math.sin(seg / 2) * Rs * 0.62 * 0.95; }); };
    while (fs > Rs * 0.05 && !fits(fs)) fs -= 0.5;

    for (let j = 0; j < n; j++) {
      const a0 = rot + j * seg - Math.PI / 2, dark = j % 2 === 0, p = PRIZES[SEGS[j]];
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, Rs, a0, a0 + seg); c.closePath();
      const g = c.createRadialGradient(0, 0, Rs * 0.15, 0, 0, Rs);
      if (dark) { g.addColorStop(0, "#262626"); g.addColorStop(1, "#050505"); } else { g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#d6d6d6"); }
      c.fillStyle = g; c.fill();
      c.strokeStyle = "rgba(255,255,255,.22)"; c.lineWidth = 1.2 * dpr; c.stroke();

      c.save(); c.rotate(a0 + seg / 2);
      c.font = FONT(fs); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = dark ? "#fff" : "#000";
      const L = lines(p), cx = Rs * 0.62;
      L.forEach((t, k) => c.fillText(t, cx, (k - (L.length - 1) / 2) * fs * lineH));
      c.restore();
    }
    // лампочки на ободі
    const bulbs = n * 2;
    for (let i = 0; i < bulbs; i++) {
      const a = rot + i * Math.PI * 2 / bulbs - Math.PI / 2, x = Math.cos(a) * R * 0.95, y = Math.sin(a) * R * 0.95;
      c.beginPath(); c.arc(x, y, R * 0.018, 0, Math.PI * 2);
      c.fillStyle = i % 2 ? "#ffffff" : "#7a7a7a"; c.shadowColor = i % 2 ? "rgba(255,255,255,.9)" : "transparent"; c.shadowBlur = i % 2 ? R * 0.04 : 0; c.fill();
    }
    c.shadowBlur = 0;
    // тонка внутрішня лінія
    c.beginPath(); c.arc(0, 0, Rs, 0, Math.PI * 2); c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 1.5 * dpr; c.stroke();
  }

  function confetti() {
    const cols = ["#fff", "#bbb", "#666", "#fff"];
    for (let i = 0; i < 60; i++) {
      const d = document.createElement("i"); d.className = "kw-cf";
      d.style.left = Math.random() * 100 + "vw"; d.style.background = cols[i % cols.length];
      d.style.setProperty("--dx", (Math.random() * 120 - 60) + "px"); d.style.setProperty("--r", (Math.random() * 900 - 450) + "deg");
      d.style.animationDuration = (1.8 + Math.random() * 1.6) + "s"; d.style.animationDelay = Math.random() * 0.4 + "s";
      document.body.appendChild(d); setTimeout(() => d.remove(), 4200);
    }
  }

  // ---------- відкрити колесо ----------
  // Повертає Promise з призом { label, icon, code } або null, якщо користувач закрив вікно без прокрутки.
  function open(opts) {
    opts = opts || {};
    injectCss();
    return getSaved().then((saved) => new Promise((resolve) => {
      const ov = document.createElement("div"); ov.className = "kw-ov";
      ov.innerHTML = `
        <button class="kw-x" aria-label="Закрити">✕</button>
        <h2 class="kw-h">${opts.title || "Колесо бонусів"}</h2>
        <p class="kw-s">${opts.subtitle || "Крутніть колесо — бонус додається<br>до вашого замовлення 🎁"}</p>
        <div class="kw-wrap"><div class="kw-pin"></div><canvas></canvas><button class="kw-hub">КРУТИ</button></div>
        <button class="kw-btn spin">Крутити колесо</button>
        <div class="kw-res"><div class="e"></div><div style="color:#8a8a8a;font-size:15px">Ваш бонус</div><div class="p"></div>
          <div style="color:#8a8a8a;font-size:13px;line-height:1.4">${opts.note || "Бонус буде додано до замовлення.<br>Менеджер підтвердить його при оформленні."}</div>
          <div class="c"></div>
          <button class="kw-btn go">${opts.button || "Надіслати замовлення"}</button></div>`;
      document.body.appendChild(ov);
      requestAnimationFrame(() => ov.classList.add("on"));
      const cv = ov.querySelector("canvas"), hub = ov.querySelector(".kw-hub"), sb = ov.querySelector(".kw-btn.spin");
      let rot = 0, spinning = false, won = null;
      const redraw = () => draw(cv, rot); redraw();
      const onResize = () => redraw(); window.addEventListener("resize", onResize);

      const finish = (val) => { window.removeEventListener("resize", onResize); ov.classList.remove("on"); setTimeout(() => ov.remove(), 250); resolve(val); };
      const showWin = (p) => {
        won = p;
        ov.querySelector(".kw-res .e").textContent = p.icon || "🎁";
        ov.querySelector(".kw-res .p").textContent = p.label;
        ov.querySelector(".kw-res .c").textContent = "Код: " + p.code;
        ov.classList.add("won");
      };
      ov.querySelector(".kw-x").onclick = () => { if (!spinning) finish(null); };   // закрили — замовлення не надсилається, виграш зберігається
      ov.querySelector(".kw-btn.go").onclick = () => { hap.tap(); finish(won); };

      // уже був виграш, а замовлення ще не надіслано — показуємо той самий
      if (saved && saved.label) { showWin(saved); return; }

      const spin = () => {
        if (spinning || won) return; spinning = true; hap.tap();
        hub.disabled = sb.disabled = true;
        const n = SEGS.length, seg = Math.PI * 2 / n, idx = pickIndex();
        const cand = SEGS.map((v, j) => (v === idx ? j : -1)).filter((j) => j >= 0), sj = cand[Math.floor(Math.random() * cand.length)];
        const frac = 0.18 + Math.random() * 0.64;                    // не на самій межі сектора
        const target = (Math.PI * 2 - (sj * seg + frac * seg)) % (Math.PI * 2);
        const from = rot, to = from - (from % (Math.PI * 2)) + Math.PI * 2 * 7 + target;
        const dur = 5200, t0 = performance.now(); let lastSeg = -1;
        const ease = (t) => 1 - Math.pow(1 - t, 4);
        const step = (now) => {
          const t = Math.min(1, (now - t0) / dur);
          rot = from + (to - from) * ease(t); redraw();
          const s = Math.floor(((rot % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / seg);
          if (s !== lastSeg) { lastSeg = s; hap.tick(); }
          if (t < 1) return requestAnimationFrame(step);
          const p = PRIZES[idx], prize = { label: p.label, icon: p.icon || "🎁", code: code(), at: Date.now() };
          save(prize); hap.win(); confetti();
          setTimeout(() => { spinning = false; showWin(prize); }, 650);
        };
        requestAnimationFrame(step);
      };
      hub.onclick = spin; sb.onclick = spin;
    }));
  }

  window.KnopkaWheel = {
    open,
    getSaved,
    drawTo(cv) { draw(cv, 0); },
    consume() { save(null); },             // викликати після відправки замовлення
    prizes: PRIZES,
  };
})();
