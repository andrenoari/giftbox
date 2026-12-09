/* ============ EDIT ME (send me the real ones) ============ */
const HER_NAME = "Deepa"; // placeholder until Ariful sends her name
const CARDS = [
  "That laugh that ruins my focus",
  "You text 'ok' and mean ten paragraphs",
  "The way you say my name when you're annoyed",
  "You make ordinary days feel like plans",
  "Every reel you send me is a \"this is so us\"",
  "You just being there. That's the big one",
];
const LETTER = "I wanted to give you something nobody could buy you, so I stayed up and built this instead.\n\nHappy birthday. Here's to every ordinary day you make feel like a plan.\n\nLove,\nariful";
/* ========================================================= */

document.title = "for " + HER_NAME;

/* kinetic name */
const t = document.getElementById("nameTitle");
t.setAttribute("aria-label", HER_NAME);
[...HER_NAME].forEach((c, i) => {
  const s = document.createElement("span");
  s.className = "ch"; s.style.setProperty("--i", i);
  s.textContent = c === " " ? "\u00A0" : c;
  t.appendChild(s);
});
requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add("go")));

/* particles */
(() => {
  const c = document.getElementById("fx"), x = c.getContext("2d");
  let w, h, ps = [];
  const fit = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
  fit(); addEventListener("resize", fit);
  for (let i = 0; i < 42; i++) ps.push({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: .6 + Math.random() * 1.8, vy: .12 + Math.random() * .3, vx: (Math.random() - .5) * .12,
    a: .08 + Math.random() * .22, ph: Math.random() * 6.28
  });
  (function tick(t) {
    x.clearRect(0, 0, w, h);
    for (const p of ps) {
      p.y -= p.vy; p.x += p.vx + Math.sin(t / 2400 + p.ph) * .06;
      if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
      x.globalAlpha = p.a * (.7 + .3 * Math.sin(t / 900 + p.ph));
      x.fillStyle = "#ffb86b";
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.28); x.fill();
    }
    requestAnimationFrame(tick);
  })(0);
})();

/* reveals */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .35 });
document.querySelectorAll(".rv").forEach(el => io.observe(el));

/* card deck */
(() => {
  const deck = document.getElementById("deckEl"), hint = document.getElementById("deckHint");
  let order = [...CARDS.keys()], idx = 0;
  order.forEach((ci, pos) => {
    const el = document.createElement("div");
    el.className = "card"; el.style.zIndex = CARDS.length - pos;
    el.style.setProperty("--stack", `translateY(${pos * 7}px) rotate(${(pos - 2) * 2.2}deg)`);
    el.innerHTML = `<div class="face front"><span class="num">${ci + 1}</span><span class="q">tap</span></div>
      <div class="face back">${CARDS[ci]}</div>`;
    el.addEventListener("click", () => {
      if (el.classList.contains("gone")) return;
      if (!el.classList.contains("flip")) { el.classList.add("flip"); hint.textContent = "tap again to next"; return; }
      el.style.transform = `translate(130%, -60%) rotate(28deg)`;
      el.classList.add("gone");
      idx++; hint.textContent = idx < CARDS.length ? `${CARDS.length - idx} left` : "that's all of them";
      if (idx === CARDS.length) hint.classList.add("done");
    });
    deck.appendChild(el);
  });
})();

/* candles + mic blow */
(() => {
  const wrap = document.getElementById("candles");
  for (let i = 0; i < 3; i++) {
    const c = document.createElement("div");
    c.className = "candle"; c.innerHTML = `<div class="flame"></div><div class="smoke"></div>`;
    wrap.appendChild(c);
  }
  const candles = [...wrap.children], msg = document.getElementById("blowMsg"),
        micBtn = document.getElementById("micBtn"), tap = document.getElementById("tapBlow"),
        hintEl = document.getElementById("blowHint");
  let out = 0, busy = false;
  const extinguish = () => {
    if (out >= 3 || busy) return; busy = true;
    candles[out].classList.add("out"); out++;
    if (out === 3) setTimeout(() => {
      hintEl.hidden = true; micBtn.hidden = true; tap.hidden = true; msg.hidden = false;
      msg.textContent = `happy birthday, ${HER_NAME}`; burst();
    }, 650);
    setTimeout(() => busy = false, 720);
  };
  micBtn.addEventListener("click", async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ac = new AudioContext(), src = ac.createMediaStreamSource(stream),
            an = ac.createAnalyser(); an.fftSize = 512; src.connect(an);
      const buf = new Float32Array(an.fftSize); micBtn.classList.add("listening");
      micBtn.textContent = "listening… blow";
      let hold = 0;
      (function loop() {
        an.getFloatTimeDomainData(buf);
        let sum = 0; for (const v of buf) sum += v * v;
        const rms = Math.sqrt(sum / buf.length);
        hold = rms > 0.11 ? hold + 1 : 0;
        if (hold > 12) { extinguish(); hold = 0; }
        if (out < 3) requestAnimationFrame(loop); else stream.getTracks().forEach(t => t.stop());
      })();
    } catch (e) { micBtn.hidden = true; tap.hidden = false; }
  });
  tap.addEventListener("click", extinguish);
})();

/* confetti */
const conf = document.getElementById("confetti"), cx = conf.getContext("2d");
function fit() { conf.width = innerWidth; conf.height = innerHeight; }
fit(); addEventListener("resize", fit);
let parts = [], confRAF = null;
function burst() {
  const cols = ["#ffb86b", "#ff9ecb", "#fdf6ec", "#b9a9c9", "#ff7b54"];
  for (let i = 0; i < 160; i++) parts.push({
    x: innerWidth / 2 + (Math.random() - .5) * 60, y: innerHeight * .42,
    vx: (Math.random() - .5) * 13, vy: -(5 + Math.random() * 9),
    w: 5 + Math.random() * 6, h: 3 + Math.random() * 5,
    rot: Math.random() * 6.28, vr: (Math.random() - .5) * .3,
    c: cols[i % cols.length], life: 1
  });
  if (!confRAF) (function tick() {
    cx.clearRect(0, 0, conf.width, conf.height);
    parts = parts.filter(p => p.life > 0 && p.y < conf.height + 30);
    for (const p of parts) {
      p.vy += .32; p.vx *= .992; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= .006;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot);
      cx.globalAlpha = Math.min(1, p.life * 1.6); cx.fillStyle = p.c;
      cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
    }
    confRAF = parts.length ? requestAnimationFrame(tick) : null;
  })();
}
