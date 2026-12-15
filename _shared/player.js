// Shared "who is playing" helper. Asks for a name on the first visit and remembers it
// in this browser (localStorage). Used by the home page and the quizzes.
(function () {
  const KEY = "site-player-name";
  const listeners = [];
  const get = () => { try { return (localStorage.getItem(KEY) || "").trim(); } catch { return ""; } };
  const set = n => { try { localStorage.setItem(KEY, n); } catch {} show(); listeners.forEach(f => f(n)); };

  function show() {
    const el = document.getElementById("player");
    if (!el) return;
    const n = get();
    el.innerHTML = "";
    if (!n) return;
    el.append("Playing as ");
    const b = document.createElement("strong"); b.textContent = n; el.append(b, " · ");
    const a = document.createElement("a"); a.href = "#"; a.textContent = "change name";
    a.onclick = e => { e.preventDefault(); ask(true); };
    el.append(a);
  }

  function ask(force) {
    if (!force && get()) return;
    if (document.getElementById("player-modal")) return;
    const wrap = document.createElement("div");
    wrap.id = "player-modal";
    wrap.style.cssText = "position:fixed;inset:0;background:rgba(15,20,30,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif";
    wrap.innerHTML = `<form style="background:#fff;border-radius:14px;padding:22px;max-width:360px;width:100%;box-shadow:0 10px 30px rgba(0,0,0,.25)">
      <h2 style="margin:0 0 6px;font-size:1.25rem;color:#1d2330">What's your name?</h2>
      <p style="margin:0 0 14px;color:#667;font-size:.92rem">It is shown with your scores. Only this device remembers it (nothing is sent anywhere).</p>
      <input name="n" maxlength="30" autocomplete="nickname" required placeholder="Your name"
        style="width:100%;font:inherit;font-size:1rem;padding:10px 12px;border:1.5px solid #d0d5dd;border-radius:10px;box-sizing:border-box">
      <button style="margin-top:12px;width:100%;font:inherit;font-weight:600;border:0;border-radius:10px;padding:11px;background:#6b2c5f;color:#fff;cursor:pointer">Continue</button>
    </form>`;
    const f = wrap.querySelector("form"), inp = f.n;
    inp.value = get();
    f.onsubmit = e => { e.preventDefault(); const v = inp.value.trim().slice(0, 30); if (!v) return; wrap.remove(); set(v); };
    document.body.append(wrap);
    setTimeout(() => inp.focus(), 50);
  }

  // Score history, kept in this browser only (no server on GitHub Pages).
  const SKEY = "site-scores";
  const scores = () => { try { return JSON.parse(localStorage.getItem(SKEY)) || []; } catch { return []; } };
  function saveScore(d) {
    const correct = Number(d.correct), total = Number(d.total);
    const entry = { name: get() || "Anonymous", quiz: String(d.quiz || ""), version: String(d.version || ""), correct, total,
      score20: Math.round(correct / total * 200) / 10, date: new Date().toISOString() };
    try { const all = scores(); all.push(entry); localStorage.setItem(SKEY, JSON.stringify(all.slice(-500))); return entry; } catch { return null; }
  }
  window.Player = { name: get, ask, onChange: f => listeners.push(f), saveScore, scores };
  const init = () => { show(); ask(false); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
