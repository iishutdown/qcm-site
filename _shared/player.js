// Shared "who is playing" helper. Asks for a name on the first visit and remembers it
// in this browser (localStorage). Also keeps the score history.
// SHARED_BOARD = true on the PC version (scores also go to the server leaderboard),
// false on the GitHub Pages version (scores stay in this browser only).
(function () {
  const SHARED_BOARD = false;
  const KEY = "site-player-name";
  const listeners = [];
  const get = () => { try { return (localStorage.getItem(KEY) || "").trim(); } catch { return ""; } };
  const set = n => { try { localStorage.setItem(KEY, n); } catch {} show(); listeners.forEach(f => f(n)); };

  function show() {
    document.querySelectorAll("#player").forEach(el => {
      const n = get();
      el.innerHTML = "";
      if (!n) return;
      el.append("Playing as ");
      const b = document.createElement("strong"); b.textContent = n; el.append(b, " · ");
      const a = document.createElement("a"); a.href = "#"; a.textContent = "change name";
      a.onclick = e => { e.preventDefault(); ask(true); };
      el.append(a);
    });
  }

  function ask(force) {
    if (!force && get()) return;
    if (document.getElementById("player-modal")) return;
    const wrap = document.createElement("div");
    wrap.id = "player-modal";
    wrap.className = "pm-wrap";
    wrap.innerHTML = `<form>
      <h2>What's your name?</h2>
      <p>${SHARED_BOARD ? "It is shown on the leaderboard next to your scores. This device will remember it."
                        : "It is shown with your scores. Only this device remembers it (nothing is sent anywhere)."}</p>
      <input name="n" maxlength="30" autocomplete="nickname" required placeholder="Your name">
      <button class="btn">Continue</button>
    </form>`;
    const f = wrap.querySelector("form"), inp = f.n;
    inp.value = get();
    f.onsubmit = e => { e.preventDefault(); const v = inp.value.trim().slice(0, 30); if (!v) return; wrap.remove(); set(v); };
    document.body.append(wrap);
    setTimeout(() => inp.focus(), 50);
  }

  // Score history in this browser.
  const SKEY = "site-scores";
  const scores = () => { try { return JSON.parse(localStorage.getItem(SKEY)) || []; } catch { return []; } };
  // Saves a result; returns a Promise with a short message to show the player.
  function saveScore(d) {
    const who = get() || "Anonymous";
    const correct = Number(d.correct), total = Number(d.total);
    const entry = { name: who, quiz: String(d.quiz || ""), version: String(d.version || ""), correct, total,
      score20: Math.round(correct / total * 200) / 10, date: new Date().toISOString() };
    let local = true;
    try { const all = scores(); all.push(entry); localStorage.setItem(SKEY, JSON.stringify(all.slice(-500))); } catch { local = false; }
    if (!SHARED_BOARD) return Promise.resolve(local ? "✓ Saved on this device as " + who + "." : "Could not save (private browsing?).");
    return fetch("/api/scores", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: who, quiz: entry.quiz, version: entry.version, correct, total }) })
      .then(r => { if (!r.ok) throw 0; return "✓ Saved to the leaderboard as " + who + "."; })
      .catch(() => "Could not save to the leaderboard (is the site server running?).");
  }

  window.Player = { name: get, ask, refresh: show, onChange: f => listeners.push(f), saveScore, scores, shared: SHARED_BOARD,
    homeLabel: SHARED_BOARD ? "Leaderboard" : "My scores" };
  const init = () => { show(); ask(false); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
