/* não redesenha a tela no meio de um toque/clique (senão o botão some e o clique se perde) */
const HOLD = { down: false, pend: false, at: 0 };
function holdRender(fn) { if (HOLD.down && Date.now() - HOLD.at < 1500) { HOLD.pend = fn; return true; } return false; }
document.addEventListener("pointerdown", () => { HOLD.down = true; HOLD.at = Date.now(); }, true);
["pointerup", "pointercancel"].forEach(ev => document.addEventListener(ev, () => { HOLD.down = false; if (HOLD.pend) { const f = HOLD.pend; HOLD.pend = false; setTimeout(f, 40); } }, true));
/* ================= Concentração: telas e rede ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
const MYPID = store("ar_pid") || (() => { const p = "p" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); store("ar_pid", p); return p; })();
/* ---------- camisas (avatar dos jogadores): padrões de clubes de verdade, sem escudo ---------- */
// [padrão, cor 1, cor 2, cor 3, clube] · v listras verticais, h horizontais, s faixa diagonal, c faixa central, b faixa no peito, m mangas, x metades, p lisa
const AVKITS = [
  ["h", "#c8102e", "#111111", "", "Flamengo"], ["p", "#ffffff", "#111111", "", "Corinthians"], ["p", "#006437", "#ffffff", "", "Palmeiras"], ["b", "#ffffff", "#e30613", "#111111", "São Paulo"],
  ["p", "#ffffff", "#111111", "", "Santos"], ["s", "#111111", "#ffffff", "", "Vasco"], ["v", "#8a1538", "#00613c", "#ffffff", "Fluminense"], ["v", "#111111", "#ffffff", "", "Botafogo"],
  ["v", "#0d80bf", "#111111", "#ffffff", "Grêmio"], ["p", "#e30613", "#ffffff", "", "Internacional"], ["v", "#ffffff", "#111111", "", "Atlético-MG"], ["p", "#0033a0", "#ffffff", "", "Cruzeiro"],
  ["b", "#ffffff", "#0055a4", "#e30613", "Bahia"], ["h", "#d0101b", "#0b3d91", "#ffffff", "Fortaleza"], ["h", "#d71920", "#111111", "", "Sport"], ["v", "#c8102e", "#111111", "", "Athletico-PR"],
  ["v", "#111111", "#ffffff", "", "Ceará"], ["h", "#cc1010", "#111111", "", "Vitória"],
  ["p", "#ffffff", "#e8c400", "", "Real Madrid"], ["v", "#a50044", "#004d98", "", "Barcelona"], ["p", "#6cabdd", "#ffffff", "", "Manchester City"], ["p", "#c8102e", "#ffffff", "", "Liverpool"],
  ["p", "#da291c", "#111111", "", "Manchester United"], ["m", "#ef0107", "#ffffff", "", "Arsenal"], ["p", "#034694", "#ffffff", "", "Chelsea"], ["p", "#dc052d", "#ffffff", "", "Bayern"],
  ["c", "#0a1d4a", "#d0101b", "#ffffff", "PSG"], ["v", "#ffffff", "#111111", "", "Juventus"], ["v", "#d0101b", "#111111", "", "Milan"], ["v", "#0a4aa6", "#111111", "", "Inter de Milão"],
  ["p", "#fde100", "#111111", "", "Borussia Dortmund"], ["v", "#d0101b", "#ffffff", "", "Atlético de Madrid"], ["p", "#e30613", "#ffffff", "", "Benfica"], ["v", "#1d4fa8", "#ffffff", "", "Porto"]
];
const AVKITS_BR = 18; // as 18 primeiras são do Brasil
function kitIdx(av, name) { const m = /^k(\d+)$/.exec(av || ""); if (m && AVKITS[+m[1]]) return +m[1]; let h = 0; for (const c of String(name || av || "?")) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % AVKITS.length; }
function kitSVG(k, txt) {
  const [pat, c1, c2, c3x] = AVKITS[k] || AVKITS[0], c3 = c3x || c2, id = "kt" + (kitSVG.n = (kitSVG.n || 0) + 1);
  const SH = "M30 12 L42 8 Q50 16 58 8 L70 12 L92 26 L82 44 L72 38 L72 92 L28 92 L28 38 L18 44 L8 26 Z";
  let d = "";
  if (pat === "v") for (let i = 1; i < 9; i += 2) d += `<rect x="${i * 11.1}" y="0" width="11.1" height="100" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`;
  if (pat === "h") for (let i = 1; i < 8; i += 2) d += `<rect x="0" y="${8 + i * 11}" width="100" height="11" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`;
  if (pat === "s") d = `<path d="M18 20 L34 8 L86 92 L70 92 Z" fill="${c2}"/>`;
  if (pat === "c") d = `<rect x="40" y="0" width="20" height="100" fill="${c2}"/>${c3x ? `<rect x="37" y="0" width="3" height="100" fill="${c3}"/><rect x="60" y="0" width="3" height="100" fill="${c3}"/>` : ""}`;
  if (pat === "b") d = c3x ? `<rect x="0" y="38" width="100" height="7" fill="${c2}"/><rect x="0" y="45" width="100" height="4" fill="#ffffff"/><rect x="0" y="49" width="100" height="7" fill="${c3}"/>` : `<rect x="0" y="40" width="100" height="16" fill="${c2}"/>`;
  if (pat === "m") d = `<path d="M70 12 L92 26 L82 44 L72 38 Z M30 12 L8 26 L18 44 L28 38 Z" fill="${c2}"/>`;
  if (pat === "x") d = `<rect x="50" y="0" width="50" height="100" fill="${c2}"/>`;
  const light = pat === "p" && /^#(f|e|6c|fd)/i.test(c1);
  const t = txt ? `<text x="50" y="75" text-anchor="middle" font-family="Archivo, Inter, sans-serif" font-weight="900" font-size="32" fill="${light ? "#111" : "#fff"}" stroke="rgba(0,0,0,.5)" stroke-width="${light ? 0 : 1.2}">${String(txt).replace(/[<>&"]/g, "")}</text>` : "";
  return `<svg class="kit" viewBox="4 4 92 92" aria-hidden="true"><defs><clipPath id="${id}"><path d="${SH}"/></clipPath></defs><path d="${SH}" fill="${c1}"/><g clip-path="url(#${id})">${d}</g><path d="M44 8 Q50 16 56 8 L58 9 Q50 22 42 9Z" fill="${pat === "p" ? c2 : "#fff"}"/><path d="${SH}" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="2.5"/>${t}</svg>`;
}
function kitIni(name) { const w = String(name || "?").trim().split(/\s+/); return ((w[0] || "?")[0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase(); }
/* camisa de um jogador da sala (p = {av, name}) */
function AV(p) { return p ? kitSVG(kitIdx(p.av, p.name), kitIni(p.name)) : kitSVG(0, "?"); }
/* seletor de camisa da tela inicial: Brasil e Europa */
const KSHORT = { "Manchester City": "Man. City", "Manchester United": "Man. United", "Inter de Milão": "Inter", "Borussia Dortmund": "Dortmund", "Atlético de Madrid": "Atl. Madrid", "Internacional": "Inter-RS", "Athletico-PR": "Athletico" };
function kitPicker(cur, name) {
  const k = /^k\d+$/.test(cur || "") ? kitIdx(cur, name) : -1, ini = kitIni(name || "?");
  const b = i => `<button type="button" class="${i === k ? "on" : ""}" data-a="av" data-k="k${i}" title="${AVKITS[i][4]}" aria-label="Camisa do ${AVKITS[i][4]}">${kitSVG(i, ini)}<small>${KSHORT[AVKITS[i][4]] || AVKITS[i][4]}</small></button>`;
  const all = AVKITS.map((_, i) => i);
  return `<div class="kitg"><span class="kitl">🇧🇷 Brasil</span><div class="kits">${all.slice(0, AVKITS_BR).map(b).join("")}</div><span class="kitl">🇪🇺 Europa</span><div class="kits">${all.slice(AVKITS_BR).map(b).join("")}</div>${k >= 0 ? `<span class="kitsel">Você vai jogar com a camisa do <b>${AVKITS[k][4]}</b></span>` : ""}</div>`;
}

/* ---------- troca a tela sem derrubar o campo em que a pessoa está digitando ---------- */
function setApp(html, root) {
  root = root || document.getElementById("app");
  const ae = document.activeElement;
  const typing = ae && ae.id && root.contains(ae) && (ae.tagName === "TEXTAREA" || (ae.tagName === "INPUT" && /^(text|search|email|tel|url|password|)$/.test(ae.type || "")));
  if (!typing) { root.innerHTML = html; return; }
  const tmp = root.cloneNode(false); tmp.innerHTML = html;
  const nw = tmp.querySelector("#" + (window.CSS && CSS.escape ? CSS.escape(ae.id) : ae.id));
  if (!nw || nw.tagName !== ae.tagName) { root.innerHTML = html; return; }
  const sync = (o, n) => { for (const a of [...o.attributes]) if (!n.hasAttribute(a.name) && a.name !== "value") o.removeAttribute(a.name); for (const a of [...n.attributes]) if (a.name !== "value" && o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); };
  const walk = (o, n) => {
    if (o === ae) { sync(o, n); return true; }
    const nk = [...n.childNodes], ki = nk.findIndex(c => c === nw || (c.contains && c.contains(nw)));
    const ok = [...o.childNodes].find(c => c === ae || (c.contains && c.contains(ae)));
    if (ki < 0 || !ok || ok.nodeName !== nk[ki].nodeName) return false;
    for (const c of [...o.childNodes]) if (c !== ok) o.removeChild(c);
    nk.forEach((c, i) => { if (i < ki) o.insertBefore(c, ok); else if (i > ki) o.appendChild(c); });
    if (o !== root) sync(o, n);
    return walk(ok, nk[ki]);
  };
  if (!walk(root, tmp)) root.innerHTML = html;
}

let S = null;
const UI = { name: store("ar_name") || "", err: "", invite: "", rules: false, mute: !!store("ar_mute"), leaveAsk: false, draft: {}, mode: "trunfo" };
const NET = { ws: null, code: null, seq: Date.now(), queue: [], tries: 0, hb: null, off: 0, joined: false };

function me() { return S ? S.players.find(p => p.pid === MYPID) : null; }
function isHost() { return !!S && S.hostPid === MYPID; }
function now() { return Date.now() + (NET.off || 0); }
function pl(pid) { return (S && S.players.find(p => p.pid === pid)) || { name: "?", color: "#8d9bb4", av: "" }; }
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2600); }
function isMobile() { return window.innerWidth < 900; }
function online(pid) { return !S.on || S.on[pid] !== 0; }
function tag(pid, extra) { const p = pl(pid); return `<span class="tagw" style="--c:${p.color}"><i class="av">${AV(p)}</i>${esc(p.name)}${extra || ""}</span>`; }
function dlEl(d) { return d ? `<b class="clock num" data-dl="${d}">–</b>` : ""; }
function animDelay(t0) { return `animation-delay:${-Math.max(0, now() - t0)}ms`; }
function seg(key, cur, opts, dis) { return `<div class="seg">${opts.map(([v, t]) => `<button data-a="set" data-k="${key}" data-v="${v}" class="${String(cur) === String(v) ? "on" : ""}" ${dis ? "disabled" : ""}>${t}</button>`).join("")}</div>`; }

/* ---------- rede ---------- */
function act(a) { if (!S) return; NET.seq++; const it = { s: NET.seq, a }; NET.queue.push(it); srvSend({ t: "in", q: [it] }); return true; }
function srvUrl(code) { return String(window.CG_SERVER).replace(/^http/, "ws").replace(/\/+$/, "") + "/room/" + code; }
function srvSend(o) { try { if (NET.ws && NET.ws.readyState === 1) NET.ws.send(JSON.stringify(o)); } catch (e) { } }
function srvConnect(code, create) {
  NET.code = code; store("ar_last", code);
  let ws; try { ws = new WebSocket(srvUrl(code)); } catch (e) { return srvRetry(); }
  NET.ws = ws;
  ws.onopen = () => { NET.tries = 0; ws.send(JSON.stringify({ t: "hello", pid: MYPID, code, create: create ? { name: UI.name } : undefined })); if (NET.queue.length) srvSend({ t: "in", q: NET.queue }); };
  ws.onmessage = ev => { let m; try { m = JSON.parse(ev.data); } catch (e) { return; } onSrv(m); };
  ws.onclose = () => { if (NET.ws === ws) { NET.ws = null; srvRetry(); } };
  clearInterval(NET.hb); NET.hb = setInterval(() => srvSend({ t: "hb" }), 15000);
}
function srvRetry() { if (!NET.code) return; NET.tries++; setTimeout(() => { if (NET.code && !NET.ws) srvConnect(NET.code, false); }, Math.min(8000, 600 * NET.tries)); }
function onSrv(m) {
  if (m.t === "nf") { UI.err = "Sala não encontrada. Confira o código."; leaveRoom(); return; }
  if (m.t === "taken") { UI.err = "Esse código já está em uso. Tente de novo."; leaveRoom(); return; }
  if (m.t === "S") {
    const prev = S; S = m.S; if (S.now) NET.off = S.now - Date.now();
    NET.queue = NET.queue.filter(it => it.s > (S.seq || 0));
    if (S.phase === "lobby" && !me() && !NET.joined && S.players.length < 12) { NET.joined = true; act({ t: "join", name: UI.name }); }
    if (me() && store("ar_av") && (me().av || "") !== store("ar_av")) act({ t: "avatar", av: store("ar_av") });
    if (prev && prev.phase !== S.phase) window.scrollTo(0, 0);
    if (S.g && S.g.kind === "stop" && (!prev || !prev.g || prev.g.round !== S.g.round)) UI.draft = {};
    if (S.phase === "lobby") NET.joined = !!me() || NET.joined;
    rememberRoom(); render(); effects(prev);
  }
}
function rooms() { try { return JSON.parse(store("ar_rooms") || "[]").filter(r => Date.now() - r.t < 2 * 864e5); } catch (e) { return []; } }
function rememberRoom() { if (!S || !me()) return; const L = rooms().filter(r => r.code !== S.code); L.unshift({ code: S.code, t: Date.now() }); store("ar_rooms", JSON.stringify(L.slice(0, 4))); }
function leaveRoom() { UI.invite = ""; if (NET.ws && S && S.phase === "lobby" && me()) act({ t: "leave" }); if (NET.ws) { srvSend({ t: "bye" }); try { NET.ws.close(); } catch (e) { } } NET.ws = null; NET.code = null; NET.joined = false; NET.queue = []; S = null; store("ar_last", null); history.replaceState(null, "", location.pathname); render(); }
function newCode() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ"; let c = ""; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; }
function roomLink(code) { return location.origin + location.pathname + "?sala=" + code; }
async function copyLink() { const url = roomLink(S.code); if (navigator.share && isMobile()) { try { await navigator.share({ title: "Concentração", text: "Bora jogar! Sala " + S.code, url }); return; } catch (e) { } } try { await navigator.clipboard.writeText(url); toast("Link da sala copiado! Manda pros amigos."); } catch (e) { toast(url); } }

/* ---------- ícones ---------- */
const IC = {
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
  sound: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>', mute: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>', exit: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/>',
  qr: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>', trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 20h8M9 17h6"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 5.5 6"/>',
  whistle: '<circle cx="9" cy="14" r="5"/><path d="M13 11h8v4h-5M9 14h.01"/>'
};
function ic(n, cls) { return `<svg class="ic ${cls || ""}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ""}</svg>`; }
const LOGO = `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="lgc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe17f"/><stop offset="1" stop-color="#e9a514"/></linearGradient><radialGradient id="lgn" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#1d2f57"/><stop offset="1" stop-color="#0a1222"/></radialGradient></defs>
<rect x="8" y="8" width="104" height="104" rx="28" fill="url(#lgn)" stroke="url(#lgc)" stroke-width="5"/>
<path d="M78 24a20 20 0 1 0 18 28 16 16 0 1 1-18-28z" fill="#ffe17f"/><circle cx="34" cy="30" r="2" fill="#fff"/><circle cx="50" cy="22" r="1.5" fill="#fff"/><circle cx="26" cy="48" r="1.4" fill="#fff"/>
<g transform="rotate(-12 44 78)"><rect x="24" y="56" width="30" height="40" rx="5" fill="#ff4d61" stroke="#0a1222" stroke-width="2"/><text x="39" y="81" font-size="15" text-anchor="middle" fill="#fff" font-family="Arial" font-weight="900">ST</text></g>
<g transform="rotate(10 76 78)"><rect x="60" y="56" width="30" height="40" rx="5" fill="#19c37d" stroke="#0a1222" stroke-width="2"/><circle cx="75" cy="76" r="9" fill="#fff"/><path d="m75 71 4 3-1.5 4.6h-5L71 74z" fill="#0a1222"/></g></svg>`;
function render() {
  if (holdRender(render)) return;
  const ae = document.activeElement, keep = ae && ae.id ? { id: ae.id, s: ae.selectionStart } : null;
  const key = S ? S.phase + (S.g ? S.g.kind : "") : "home"; const changed = key !== render.key, sy = changed ? 0 : window.scrollY; render.key = key;
  const ch = document.querySelector(".chat .msgs"), atBottom = !ch || ch.scrollHeight - ch.scrollTop - ch.clientHeight < 40;
  setApp(topBar() + `<main class="wrap ${changed ? "enter" : ""}">${S ? room() : homeView()}</main>` + (UI.rules ? rulesModal() : "") + (UI.qr ? qrModal() : ""));
  if (UI.qr) drawQR();
  if (keep) { const el = document.getElementById(keep.id); if (el) { el.focus(); if (keep.s != null && el.setSelectionRange) try { el.setSelectionRange(keep.s, keep.s); } catch (e) { } } }
  window.scrollTo(0, sy);
  const ch2 = document.querySelector(".chat .msgs"); if (ch2 && atBottom) ch2.scrollTop = ch2.scrollHeight;
  clocks();
}
function qrModal() { return `<div class="modal" data-a="qrclose"><div class="mbox qrbox" data-stop="1"><button class="btn sm ghost mx" data-a="qrclose">${ic("x")}</button><h3>Aponte a câmera</h3><div id="qrc" class="qrc"><span class="muted">Gerando…</span></div><b class="qrcode num">${esc(S.code)}</b></div></div>`; }
function drawQR() {
  const go = () => { const el = $("#qrc"); if (!el || !window.qrcode) return; const q = qrcode(0, "M"); q.addData(roomLink(S.code)); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 8, margin: 2, scalable: true }); };
  if (window.qrcode) return go();
  if (!drawQR.l) { drawQR.l = 1; const sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"; sc.onload = go; document.head.appendChild(sc); }
}

/* ---------- relógios, sons ---------- */
function clocks() { document.querySelectorAll("[data-dl]").forEach(el => { const s = Math.max(0, Math.ceil((+el.dataset.dl - now()) / 1000)); el.textContent = s; el.classList.toggle("hot", s <= 5); }); }
setInterval(clocks, 250);
function tone(f, d, type, vol, when) { try { if (UI.mute) return; const A = UI.ac || (UI.ac = new (window.AudioContext || window.webkitAudioContext)()); const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + (when || 0); o.type = type || "sine"; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + d + 0.05); } catch (e) { } }
const SFX = { flip: () => { tone(500, 0.1, "triangle", 0.08); tone(750, 0.16, "triangle", 0.08, 0.08); }, win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, "triangle", 0.12, i * 0.09)), bad: () => { tone(160, 0.35, "sawtooth", 0.1); tone(110, 0.45, "sawtooth", 0.1, 0.12); }, whistle: () => { tone(2200, 0.2, "sine", 0.1); tone(2400, 0.35, "sine", 0.1, 0.22); }, turn: () => { tone(660, 0.12, "sine", 0.09); tone(990, 0.2, "sine", 0.09, 0.1); } };
function confetti(n) { const box = document.createElement("div"); box.className = "confetti"; const cols = ["#f7c948", "#19c37d", "#3fa9f5", "#ff4d61", "#ffffff"]; box.innerHTML = Array.from({ length: n || 90 }, () => `<i style="left:${Math.random() * 100}%;background:${cols[Math.floor(Math.random() * cols.length)]};--x:${(Math.random() - .5) * 200}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * .5}s;animation-duration:${1.8 + Math.random() * 1.4}s"></i>`).join(""); document.body.appendChild(box); setTimeout(() => box.remove(), 4000); }

/* ---------- cliques ---------- */
document.addEventListener("click", e => {
  const stop = e.target.closest("[data-stop]"), el = e.target.closest("[data-a]");
  if (!el) return; if (stop && stop.classList.contains("mbox") && !stop.contains(el)) return;
  if (el.classList.contains("modal") && e.target !== el) return;
  const a = el.dataset.a, k = el.dataset.k;
  if (a !== "leave") UI.leaveAsk = false; if (a !== "endgame") UI.endAsk = false;
  const r = () => render();
  switch (a) {
    case "home": return;
    case "rules": UI.rules = true; return r(); case "rulesclose": UI.rules = false; return r();
    case "qr": UI.qr = true; return r(); case "qrclose": UI.qr = false; return r();
    case "mute": UI.mute = !UI.mute; store("ar_mute", UI.mute ? "1" : null); return r();
    case "copy": return copyLink();
    case "noinv": UI.invite = ""; UI.err = ""; history.replaceState(null, "", location.pathname); return render();
    case "av": store("ar_av", k); if (S && me()) act({ t: "avatar", av: k }); return r();
    case "create": case "join": case "rejoin": {
      const n = ($("#nm") && $("#nm").value.trim()) || UI.name; if (!n) { UI.err = "Coloque seu nome."; return r(); }
      UI.name = n.slice(0, 16); store("ar_name", UI.name); UI.err = "";
      const code = a === "create" ? newCode() : a === "rejoin" ? k : ($("#code").value || "").trim().toUpperCase();
      if (!/^[A-Z]{4}$/.test(code)) { UI.err = "O código da sala tem 4 letras."; return r(); }
      history.replaceState(null, "", "?sala=" + code); srvConnect(code, a === "create"); return;
    }
    case "leave": if (!UI.leaveAsk && S && S.phase === "game" && me()) { UI.leaveAsk = true; return r(); } UI.leaveAsk = false; return leaveRoom();
    case "endgame": if (!UI.endAsk) { UI.endAsk = true; return r(); } UI.endAsk = false; return act({ t: "endgame" });
    case "set": return act({ t: "set", k, v: el.dataset.v });
    case "kick": return act({ t: "kick", pid: k });
    case "team": return act({ t: "team", v: +el.dataset.v });
    case "teamsort": return act({ t: "teamsort" });
    case "cap": return act({ t: "cap" });
    case "rename": { const v = $("#rn").value.trim(); if (v) { UI.name = v; store("ar_name", v); act({ t: "rename", name: v }); } return; }
    case "start": return act({ t: "start" });
    case "again": return act({ t: "again" });
    case "chat": { const i = $("#chatin"); if (i && i.value.trim()) { act({ t: "chat", txt: i.value }); i.value = ""; } return; }
    case "attr": return act({ t: "attr", v: el.dataset.v });
    case "clue": { const w = ($("#cw").value || "").trim(), n = +$("#cn").value; if (!w) { toast("Escreva a dica."); return; } act({ t: "clue", w, n }); return; }
    case "guess": return act({ t: "guess", i: +el.dataset.i });
    case "mark": e.stopPropagation(); return act({ t: "mark", i: +el.dataset.i });
    case "pass": return act({ t: "pass" });
    case "stop": flushStop(); return act({ t: "stop" });
    case "next": return act({ t: "next" });
  }
}, true);
let stopT = 0;
function flushStop() { Object.entries(UI.draft).forEach(([c, v]) => act({ t: "ans", c, v })); }
document.addEventListener("input", e => {
  const c = e.target.dataset && e.target.dataset.stop; if (c) { UI.draft[c] = e.target.value; const lb = e.target.closest('.sin4'); if (lb) lb.classList.toggle('done', !!e.target.value.trim()); clearTimeout(stopT); stopT = setTimeout(flushStop, 350); const G = S && S.g; if (G) { const filled = G.cats.filter(x => (UI.draft[x] != null ? UI.draft[x] : (G.ans[MYPID] || {})[x] || "").trim()).length; const b = document.querySelector('[data-a="stop"]'); if (b) b.disabled = filled < G.cats.length || !!G.stopBy; const sf = document.getElementById("sfill"); if (sf) sf.textContent = filled + "/" + G.cats.length + " preenchidas"; } return; }
  if (e.target.id === "nm") UI.name = e.target.value;
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "chatin") { e.preventDefault(); document.querySelector('[data-a="chat"]').click(); }
  if (e.key === "Enter" && e.target.id === "cw") { e.preventDefault(); document.querySelector('[data-a="clue"]').click(); }
  if (e.key === "Enter" && e.target.dataset && e.target.dataset.stop) { e.preventDefault(); const L = [...document.querySelectorAll("[data-stop]")]; const i = L.indexOf(e.target); if (L[i + 1]) L[i + 1].focus(); else flushStop(); }
  if (e.key === "Escape") { UI.rules = false; UI.qr = false; render(); }
});
// não redesenha a tela do Stop enquanto a pessoa digita (só o que mudou)
const _render = render; render = function () { if (S && S.g && S.g.kind === "stop" && S.g.step === "write" && document.activeElement && document.activeElement.dataset && document.activeElement.dataset.stop && render.key === S.phase + "stop") { const bar = document.querySelector(".wrapchips"); if (bar) bar.innerHTML = S.players.map(p => `<span class="pill">${esc(p.name)} ${S.g.filled ? S.g.filled[p.pid] : 0}/${S.g.cats.length}</span>`).join(""); if (S.g.stopBy && !document.querySelector(".stopbar")) return _render(); clocks(); return; } _render(); };
(function boot() {
  if (!/^k\d+$/.test(store("ar_av") || "")) store("ar_av", "k" + Math.floor(Math.random() * AVKITS.length));
  const q = new URLSearchParams(location.search).get("sala");
  if (q && /^[A-Za-z]{4}$/.test(q)) { UI.invite = q.toUpperCase(); if (UI.name) srvConnect(UI.invite, false); }
  render();
  if (UI.invite && !NET.code) setTimeout(() => { const el = $("#jogar"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 200);
})();

document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "nm" && !S) { e.preventDefault(); const b = document.querySelector(UI.invite ? '[data-a="join"]' : '[data-a="create"]'); if (b) b.click(); } });
document.addEventListener("input", e => { if (e.target && e.target.id === "nm") document.querySelectorAll(".kits text").forEach(x => { x.textContent = kitIni(e.target.value || "?"); }); });

/* ---------- vibração no celular (segue o botão de som) e vinheta de campeão ---------- */
function buzz(p) { try { if (!UI.mute && navigator.vibrate) navigator.vibrate(p); } catch (e) { } }
(function () {
  if (typeof SFX === "undefined") return;
  const W = { turn: [70, 50, 70], round: [60], win: [120, 60, 120, 60, 240], goal: [90, 40, 90], bad: [180], take: [60, 30, 60] };
  Object.keys(W).forEach(k => { const f = SFX[k]; if (typeof f === "function") SFX[k] = function () { buzz(W[k]); return f.apply(this, arguments); }; });
})();
const VIN = { seen: null };
function vinheta() {
  if (typeof S === "undefined" || !S || S.phase !== "final" || !S.win) return;
  const w = S.win, key = (S.code || "") + ":" + (w.t || w.reason || "");
  if (VIN.seen === key) return; VIN.seen = key;
  if (w.t && Date.now() - w.t > 20000) return; // quem chegou depois não vê a vinheta
  const p = w.pid && S.players ? S.players.find(x => x.pid === w.pid) : null;
  const team = w.team != null && typeof TEAM !== "undefined" ? TEAM[w.team] : null;
  const mine = (p && p.pid === MYPID) || (team && S.players && S.players.some(x => x.pid === MYPID && x.team === w.team));
  const name = p ? p.name : team ? "Time " + team.n : "Fim de jogo";
  const cols = ["var(--acc)", "var(--acc2)", "#ffffff", "var(--acc)"];
  let conf = ""; for (let i = 0; i < 70; i++) conf += `<i style="left:${Math.random() * 100}%;background:${cols[i % 4]};animation-delay:${(Math.random() * 1.2).toFixed(2)}s;animation-duration:${(2.2 + Math.random() * 1.6).toFixed(2)}s;--r:${Math.round(Math.random() * 720 - 360)}deg;width:${6 + Math.round(Math.random() * 6)}px"></i>`;
  const el = document.createElement("div"); el.className = "vinheta";
  el.innerHTML = `<div class="vin-conf">${conf}</div><div class="vin-in"><span class="vin-k">${mine ? "Você é o campeão!" : "Fim de jogo"}</span><div class="vin-kit">${p && typeof AV === "function" ? AV(p) : "🏆"}</div><b class="vin-n">${esc(name)}</b><span class="vin-r">${esc(w.reason || "")}</span><span class="vin-tap">toque para ver o resultado</span></div>`;
  document.body.appendChild(el);
  buzz([120, 60, 120, 60, 300]);
  const close = () => { el.classList.add("out"); setTimeout(() => el.remove(), 500); };
  el.onclick = close; setTimeout(close, 4200);
}
setInterval(vinheta, 400);

/* tarja de TV: "sua vez", "começou" */
function tarja(txt, sub) {
  const el = document.createElement("div"); el.className = "tarja";
  el.innerHTML = `<b>${esc(txt)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}`;
  document.body.appendChild(el); setTimeout(() => el.classList.add("out"), 1700); setTimeout(() => el.remove(), 2200);
}
(function () { if (typeof SFX === "undefined" || typeof SFX.turn !== "function") return; const f = SFX.turn; SFX.turn = function () { tarja("Sua vez!", "o jogo está esperando você"); return f.apply(this, arguments); }; })();
const PHW = { last: null };
setInterval(() => { if (typeof S === "undefined" || !S) { PHW.last = null; return; } if (PHW.last === "lobby" && S.phase !== "lobby" && S.phase !== "final") tarja("Bola rolando!", "a partida começou"); PHW.last = S.phase; }, 300);
