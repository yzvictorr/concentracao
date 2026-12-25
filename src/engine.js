/* ===== Concentração: regras dos 3 jogos (Super Trunfo, Olheiro e Stop da Bola) =====
   Roda no servidor da sala. Precisa de cartas.js e dicionario.js carregados antes. */

const COLORS = ["#f7c948", "#3fa9f5", "#ff4d61", "#19c37d", "#a98bff", "#ff8a3d", "#2fe0c0", "#ff9ecb", "#c6f432", "#8b9dff", "#ffb86b", "#7ee787", "#ffffff", "#e056fd", "#00bbf9", "#b5651d"];
const MAX_PLAYERS = 16;
const DEF = { mode: "trunfo", deck: "mundo", size: 32, tPick: 20, maxRounds: 40, codMode: "tudo", tClue: 120, tGuess: 120, rounds: 6, tWrite: 90, codTeams: 2, qRounds: 8, qVoltas: 1, qDeck: "mundo", eRounds: 5, eMin: 8, eSpies: 1, eLocs: "padrao", eCustom: [], cats: ["jog", "bra", "clb", "cle", "sel", "est", "tec", "ter"] };
const ATTRS = [["ovr", "Overall"], ["pot", "Potencial"], ["val", "Valor de mercado"], ["tit", "Títulos"], ["intl", "Títulos internacionais"], ["age", "Experiência"]];
const ATTRS_S = [["ovr", "Overall"], ["pj", "Partidas oficiais"], ["g", "Gols"], ["a", "Assistências"], ["tit", "Títulos"], ["val", "Valor de mercado"], ["h", "Altura"]];
const ATTRS_K = [["ovr", "Overall"], ["at", "Ataque"], ["df", "Defesa"], ["dec", "Decisivo"], ["pm", "Partidas"], ["g", "Gols"], ["h", "Altura"]];
const ATTRS_C = [["cg", "Gols em Copas"], ["cj", "Jogos em Copas"], ["cm", "Gols por jogo"], ["cc", "Copas disputadas"], ["ct", "Copas vencidas"]];
const ATTRS_V = [["vc", "Canelada"], ["vb", "Barriga"], ["vr", "Resenha"], ["vf", "Fôlego"], ["va", "Minutos de atraso"], ["vg", "Gols que jura ter feito"]];
const DECKS = ["mundo", "brasileirao", "brasil", "promessas", "premier", "sul", "kings", "copas", "varzea"];
const PACKS = ["varzea", "copas", "anos2000"];
const SUL = ["Brasil", "Argentina", "Uruguai", "Colômbia", "Chile", "Paraguai", "Equador", "Perú", "Bolívia", "Venezuela"];
const COD_MODES = ["tudo", "br", "mundo", "lendas", "resenha", "kings", "varzea", "copas", "anos2000"];
const LETTERS = "ABCDEFGHIJLMNOPRSTV";
const REVEAL_MS = 4200, STOP_GRACE = 5000;
const BRA_IDS = [199, 210, 221, 330, 537, 585, 609, 614, 679, 776, 978, 1023, 2125, 2462, 3876, 6600, 8793, 10010, 10997, 17776]; // clubes da Série A

function tlSnap(S, box, f) { box.tl = box.tl || []; const v = {}; S.players.forEach(p => { v[p.pid] = Math.round(f(p)); }); box.tl.push(v); if (box.tl.length > 90) box.tl = box.tl.filter((_, i) => i % 2 === 0 || i === box.tl.length - 1); } // linha do tempo para o gráfico do fim
function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function cleanTxt(s, n) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n); }
function norm(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
function P(S, pid) { return S.players.find(p => p.pid === pid); }
function isOn(S, pid) { return !S.on || S.on[pid] !== 0; }
function addLog(S, txt, t) { S.log.push({ txt, t: t || 0 }); if (S.log.length > 50) S.log.splice(0, S.log.length - 50); }
function dl(S, t, sec) { return sec ? t + sec * 1000 : 0; }

function newGame(code, pid, name) {
  const S = { code, owner: pid, hostPid: pid, phase: "lobby", settings: JSON.parse(JSON.stringify(DEF)), players: [], chat: [], log: [], on: {}, rev: 0, seqs: {}, uid: code + ":" + Date.now(), g: null, win: null };
  addPlayer(S, pid, name); return S;
}
function addPlayer(S, pid, name) {
  if (S.players.some(p => p.pid === pid) || S.players.length >= MAX_PLAYERS) return false;
  const used = new Set(S.players.map(p => p.color));
  const reds = S.players.filter(p => p.team === 0).length, blues = S.players.filter(p => p.team === 1).length;
  S.players.push({ pid, name: cleanTxt(name, 16) || "Jogador", color: COLORS.find(c => !used.has(c)) || COLORS[0], av: "", pts: 0, team: reds <= blues ? 0 : 1, cap: false });
  return true;
}

/* ================= SUPER TRUNFO ================= */
function attrsOf(deck) { return { kings: ATTRS_K, copas: ATTRS_C, varzea: ATTRS_V }[deck] || ATTRS; }
function cardPool(deck) {
  if (deck === "kings") return KINGS.map(k => { const tc = KINGS_TEAMS[k[1]] || ["#7b2cff", "#111"]; return { n: k[0], club: k[1], cid: 0, pos: k[2], ovr: k[3], at: k[4], df: k[5], g: k[6], a: k[7], pk: k[8], age: k[9], pe: k[10], h: k[11], tags: k[12], nat: k[13], dec: k[14] || k[3], pm: k[15] || 0, kings: 1, ca: tc[0], cb: tc[1] }; });
  if (deck === "copas") return COPAS_C.map(c => { const k = COPAS_KIT[c[1]] || ["p", "#c9a227", "#ffffff"]; return { n: c[0], pid: c[8], nat: c[1], club: (c[6].length > 1 ? "Copas " : "Copa ") + c[6].join(", "), ult: Math.max(...c[6]), cid: 0, pos: "", ovr: c[7], cg: c[2], cj: c[3], cm: Math.round(c[2] / c[3] * 100) / 100, cc: c[4], ct: c[5], pk: "copas", kit: k, ca: k[1], cb: k[2] }; });
  if (deck === "varzea") return VARZEA_C.map(c => { const k = VARZEA_KIT[c[2]]; return { n: c[0], pos: c[1], club: c[2], cid: 0, nat: "", vc: c[3], vb: c[4], vr: c[5], vf: c[6], va: c[7], vg: c[8], ovr: c[9], pk: "varzea", kit: k, ca: k[1], cb: k[2] }; });
  if (deck === "anos2000") { const K = {}; CRAQUES.forEach(c => { K[c[1]] = K[c[1]] || c; }); return ANOS_C.map(c => { const k = K[c[1]]; return { n: c[0], pid: c[3], club: c[1], cid: k ? k[2] : 0, pos: "", nat: c[2], ovr: 90, pk: "anos2000", ca: k ? k[14] : "#33415c", cb: k ? k[15] : "#ffffff" }; }); }
  const all = CRAQUES.map(c => { const ts = c[12] || ""; let intl = 0; ts.replace(/([a-z])(\d+)/g, (m, k, n) => { if (k !== "l") intl += +n; }); return { n: c[0], pid: c[16], club: c[1], cid: c[2], pos: c[3], age: c[4], nat: c[5], ovr: c[6], pot: c[7], val: c[8], tit: c[9], intl, pe: c[10], nasc: c[11], ts, liga: c[13], ca: c[14], cb: c[15], pj: c[17] || 0, g: c[18] || 0, a: c[19] || 0, cs: c[20] || 0, h: c[21] || 0 }; });
  if (deck === "brasileirao") return all.filter(c => /Brasileir/.test(c.liga) && /Série A/.test(c.liga));
  if (deck === "brasil") return all.filter(c => c.nat === "Brasil");
  if (deck === "promessas") return all.filter(c => c.age <= 21).sort((a, b) => b.pot - a.pot || b.ovr - a.ovr);
  if (deck === "premier") return all.filter(c => c.liga === "Premier League");
  if (deck === "sul") return all.filter(c => SUL.includes(c.nat));
  return all.slice(0, 260);
}
function buildDeck(S) {
  const size = S.settings.size;
  let pool = cardPool(S.settings.deck);
  pool = shuffle(pool.slice(0, Math.max(size * 2, 60))).slice(0, size).sort((a, b) => b.ovr - a.ovr || (b.val || b.at || 0) - (a.val || a.at || 0));
  // códigos em ordem de força, como no Super Trunfo: A1 é a melhor carta depois do SUPER TRUNFO, depois A2, A3... B1, B2... (vale para todos os baralhos)
  const groups = Math.ceil((pool.length - 1) / 4) || 1;
  return pool.map((c, k) => Object.assign(c, { code: k === 0 ? "ST" : "ABCD"[Math.min(3, Math.floor((k - 1) / groups))] + (1 + (k - 1) % groups), st: k === 0 }));
}
function trunfoStart(S, t) {
  const deck = shuffle(buildDeck(S)), live = S.players;
  const withStats = attrsOf(S.settings.deck) === ATTRS && deck.filter(c => c.pj > 0).length >= deck.length * 0.8;
  const G = { kind: "trunfo", deck: S.settings.deck, attrs: withStats ? ATTRS_S : attrsOf(S.settings.deck), cards: {}, hands: {}, pot: [], round: 0, chooser: live[rnd(live.length)].pid, step: "pick", dl: 0, res: null, hist: [] };
  deck.forEach(c => G.cards[c.code] = c);
  live.forEach(p => G.hands[p.pid] = []);
  deck.forEach((c, k) => { if (k < Math.floor(deck.length / live.length) * live.length) G.hands[live[k % live.length].pid].push(c.code); else G.pot.push(c.code); });
  S.g = G; trunfoRound(S, t);
}
function alive3(S) { return S.players.filter(p => (S.g.hands[p.pid] || []).length > 0); }
function trunfoRound(S, t) {
  const G = S.g; tlSnap(S, G, p => (G.hands[p.pid] || []).length); G.round++; G.res = null; G.attr = null;
  if (!G.hands[G.chooser] || !G.hands[G.chooser].length) { const a = alive3(S); G.chooser = a[rnd(a.length)].pid; }
  G.step = "pick"; G.dl = dl(S, t, S.settings.tPick);
}
function attrVal(c, a) { return c[a] || 0; }
function trunfoResolve(S, attr, t) {
  const G = S.g, inPlay = alive3(S).map(p => ({ pid: p.pid, code: G.hands[p.pid][0] }));
  const card = x => G.cards[x.code];
  let winners;
  const st = inPlay.find(x => card(x).st), aCards = inPlay.filter(x => card(x).code.startsWith("A"));
  if (st && !aCards.length) winners = [st];
  else {
    const pool = st ? aCards : inPlay;
    const best = Math.max(...pool.map(x => attrVal(card(x), attr)));
    winners = pool.filter(x => attrVal(card(x), attr) === best);
  }
  inPlay.forEach(x => G.hands[x.pid].shift());
  const played = inPlay.map(x => x.code);
  let wpid = null;
  const potN = G.pot.length;
  if (winners.length === 1) { wpid = winners[0].pid; G.hands[wpid].push(...played, ...G.pot); G.pot = []; G.chooser = wpid; }
  else G.pot.push(...played);
  G.res = { attr, played: inPlay, win: wpid, tie: winners.length > 1, st: !!st && !aCards.length, stA: !!st && aCards.length > 0, potN: wpid ? potN : 0, t };
  G.hist.push({ r: G.round, attr, win: wpid });
  addLog(S, wpid ? `${P(S, wpid).name} venceu a rodada ${G.round} (${G.attrs.find(a => a[0] === attr)[1]})` : `Empate na rodada ${G.round}: as cartas vão para o monte`, t);
  G.step = "reveal"; G.dl = t + REVEAL_MS;
}
function trunfoAfter(S, t) {
  const G = S.g, a = alive3(S);
  S.players.forEach(p => p.pts = (G.hands[p.pid] || []).length);
  if (a.length <= 1 || (S.settings.maxRounds && G.round >= S.settings.maxRounds)) {
    const rank = S.players.slice().sort((x, y) => y.pts - x.pts);
    return finish(S, rank[0].pid, a.length <= 1 ? "Ficou com todas as cartas" : "Mais cartas no fim das rodadas", t);
  }
  trunfoRound(S, t);
}

/* ================= OLHEIRO ================= */
function codWords(mode) {
  const P_ = COD_POOLS;
  if (mode === "tudo") return [].concat(P_.br.slice(0, 120), P_.mundo.slice(0, 150), P_.lendas.slice(0, 120), P_.resenha.slice(0, 80));
  return P_[mode] || P_.br;
}
function codStart(S, t) {
  const pool = shuffle(codWords(S.settings.codMode).slice()), seen = new Set(), pick = [];
  for (const w of pool) { const k = norm(w[0]); if (seen.has(k)) continue; seen.add(k); pick.push(w); if (pick.length === 25) break; }
  const nT = S.settings.codTeams === 3 ? 3 : 2, first = rnd(nT), TK = tm => tm === 2 ? 4 : tm; // time 3 usa a chave 4 (2 = torcedor, 3 = gol contra)
  const cnt = nT === 3 ? [6, 6, 6] : [8, 8]; cnt[first]++; const neu = 25 - 1 - cnt.reduce((a, b) => a + b, 0);
  const key = shuffle([].concat(...cnt.map((n, tm) => Array(n).fill(TK(tm))), Array(neu).fill(2), [3]));
  Array.from({ length: nT }, (_, k) => k).forEach(tm => { const L = S.players.filter(p => p.team === tm); if (L.length && !L.some(p => p.cap)) L[0].cap = true; L.filter(p => p.cap).slice(1).forEach(p => p.cap = false); });
  S.g = { kind: "codinome", mode: S.settings.codMode, words: pick.map(w => w[0]), wk: pick.map(w => w[1]), wc: pick.map(w => w[2] || 0), wp: pick.map(w => w[3] || 0), key, open: Array(25).fill(false), turn: first, step: "clue", clue: null, guesses: 0, hist: [], dl: dl(S, t, S.settings.tClue), by: {} };
  S.g.nT = nT; S.g.left = cnt.slice(); S.g.out = Array(nT).fill(0);
}
function capOf(S, tm) { return S.players.find(p => p.team === tm && p.cap); }
function keyTeam(k) { return k === 4 ? 2 : k < 2 ? k : null; }
function codEndTurn(S, t) { const G = S.g, nT = G.nT || 2; G.marks = {}; let n = G.turn; for (let i = 0; i < nT; i++) { n = (n + 1) % nT; if (!(G.out && G.out[n])) break; } G.turn = n; G.step = "clue"; G.clue = null; G.guesses = 0; G.dl = dl(S, t, S.settings.tClue); }
function codReveal(S, i, pid, t) {
  const G = S.g; G.open[i] = true; G.by[i] = pid; const k = G.key[i], me = P(S, pid);
  addLog(S, `${me.name} chutou "${G.words[i]}"`, t);
  const TN = ["Vermelho", "Azul", "Verde"], nT = G.nT || 2;
  if (k === 3) {
    if (nT === 2) return finish(S, null, `"${G.words[i]}" era o GOL CONTRA! O time ${TN[G.turn]} perdeu`, t, 1 - G.turn);
    G.out[G.turn] = 1; addLog(S, `"${G.words[i]}" era o GOL CONTRA! O time ${TN[G.turn]} está fora`, t);
    const rest = G.out.map((o, tm) => o ? -1 : tm).filter(x => x >= 0);
    if (rest.length === 1) return finish(S, null, `"${G.words[i]}" era o GOL CONTRA! Sobrou o time ${TN[rest[0]]}`, t, rest[0]);
    return codEndTurn(S, t);
  }
  const kt = keyTeam(k);
  if (kt != null) { G.left[kt]--; if (G.left[kt] === 0) return finish(S, null, `O time ${TN[kt]} achou todas as suas cartas`, t, kt); }
  if (kt !== G.turn) return codEndTurn(S, t);
  G.guesses++; if (G.clue && G.guesses > G.clue.n) codEndTurn(S, t);
}

/* ================= QUEM SOU EU? ================= */
// um jogador por rodada tenta adivinhar o craque; só os outros veem o nome. Ele faz perguntas de sim ou não e os outros respondem.
const Q_ROUND_MS = 240000, Q_VOTE_MS = 30000, Q_REVEAL_MS = 7000, Q_MAXQ = 12, Q_MAXG = 3;
function quemStart(S, t) {
  const pool = shuffle(cardPool(S.settings.qDeck || "mundo").filter(c => c.n && c.club && (c.pk !== "copas" || c.nat === "Brasil" || c.ult >= 1978 || ["Eusébio", "Just Fontaine", "Gerd Müller", "Franz Beckenbauer"].includes(c.n))).slice(0, S.settings.qDeck === "copas" ? 60 : 220)); // Copas: só nomes que a mesa reconhece
  const nR = S.players.length * (S.settings.qVoltas || 1);
  S.g = { kind: "quem", round: 0, nR, deck: pool.slice(0, nR + 2), used: 0, order: shuffle(S.players.map(p => p.pid)) };
  S.players.forEach(p => p.pts = 0); quemRound(S, t);
}
function quemRound(S, t) {
  tlSnap(S, S.g, p => p.pts || 0);
  const G = S.g; G.round++; const c = G.deck[G.used++];
  G.order = G.order.filter(pid => P(S, pid)); if (!G.order.length) G.order = S.players.map(p => p.pid);
  G.guesser = G.order[(G.round - 1) % G.order.length];
  G.ans = { n: c.n, club: c.club, cid: c.cid, pos: c.pos, nat: c.nat, ovr: c.ovr, pid: c.pid, ca: c.ca, cb: c.cb, age: c.age, pk: c.pk, kit: c.kit };
  G.step = "ask"; G.t0 = t; G.dl = t + Q_ROUND_MS; G.qs = []; G.q = null; G.wrong = 0; G.guesses = []; G.hit = null;
}
function quemMatch(guess, name) {
  const g = norm(guess), n = norm(name); if (!g || g.length < 3) return false;
  if (g === n || g.replace(/ /g, "") === n.replace(/ /g, "")) return true;
  const parts = n.split(" "), last = parts[parts.length - 1];
  if (g === last && last.length >= 4) return true;
  if (parts.length > 2 && g === parts.slice(-2).join(" ")) return true;
  if (parts.length === 1 || (g === parts[0] && parts[0].length >= 5)) return g === parts[0];
  return (n.length >= 5 && lev1(g, n)) || (last.length >= 5 && lev1(g, last));
}
function quemCloseQ(S, t) {
  const G = S.g, q = G.q; if (!q) return; const v = Object.values(q.v);
  G.qs.push({ txt: q.txt, s: v.filter(x => x === "s").length, n: v.filter(x => x === "n").length, x: v.filter(x => x === "x").length });
  G.q = null; if (G.qs.length >= Q_MAXQ + Q_MAXG * 0 && G.qs.length >= Q_MAXQ) G.note = "Acabaram as perguntas: agora só dá pra chutar.";
}
function quemEnd(S, t, hit) {
  const G = S.g; G.step = "reveal"; G.hit = hit || null; G.q = null; G.dl = t + Q_REVEAL_MS;
  const gp = P(S, G.guesser);
  if (hit && gp) { const v = Math.max(3, 14 - G.qs.length - G.wrong * 2); gp.pts += v; G.hit = { v, n: G.qs.length }; S.players.forEach(p => { if (p.pid !== G.guesser) p.pts += 1; }); addLog(S, `${gp.name} descobriu ${G.ans.n} com ${G.qs.length} perguntas (+${v})`, t); }
  else addLog(S, `${gp ? gp.name : "?"} não descobriu: era ${G.ans.n}`, t);
}
function quemTick(S, t) {
  const G = S.g;
  if (G.step === "ask") {
    if (G.q && (t >= G.q.dl || S.players.filter(p => p.pid !== G.guesser && isOn(S, p.pid)).every(p => G.q.v[p.pid]))) { quemCloseQ(S, t); return true; }
    if (t >= G.dl || !P(S, G.guesser)) { quemEnd(S, t, false); return true; }
    return false;
  }
  if (G.step === "reveal" && t >= G.dl) {
    if (G.round >= G.nR || G.used >= G.deck.length) { const r = S.players.slice().sort((x, y) => y.pts - x.pts); finish(S, r[0].pid, "Mais pontos no Quem sou eu?", t); }
    else quemRound(S, t);
    return true;
  }
  return false;
}


/* ================= ESPIÃO NO ESTÁDIO ================= */
const E_Q_MS = 75000, E_ACC_MS = 30000, E_FV_MS = 45000, E_REV_MS = 10000;
const E_GROLES = ["Dono do pedaço", "Frequentador fiel", "Novato", "Fofoqueiro", "Quem chegou atrasado", "Organizador", "Quem só foi pela comida", "Visitante de primeira vez"];
const E_GC = ["#e9c46a", "#3fa9f5", "#ff6fb5", "#19c37d", "#a98bff", "#ff8a3d", "#2fe0c0", "#ff4d61"];
function espLocs(S) {
  const cu = (S.settings.eCustom || []).map((n, i) => ({ n, ic: "estrela", c: E_GC[i % E_GC.length], r: E_GROLES, g: 1 }));
  const m = S.settings.eLocs; if (LOCAIS_P[m]) return LOCAIS_P[m]; if (m === "galera" && cu.length >= 6) return cu; if (m === "mistura" && cu.length) return LOCAIS.concat(cu); return LOCAIS.slice();
}
function espStart(S, t) {
  const nR = Math.min(12, S.settings.eRounds || 5), locs = espLocs(S);
  S.g = { kind: "espiao", pk: LOCAIS_P[S.settings.eLocs] ? S.settings.eLocs : "", round: 0, nR, locs, deck: shuffle(locs.map((_, i) => i)), used: 0, spies: [] };
  S.players.forEach(p => p.pts = 0); espRound(S, t);
}
function espN(S) { return S.settings.eSpies === 2 && S.players.length >= 7 ? 2 : 1; }
function espRound(S, t) {
  tlSnap(S, S.g, p => p.pts || 0);
  const G = S.g; G.round++; G.loc = G.deck[G.used++ % G.deck.length];
  const ids = S.players.map(p => p.pid), k = espN(S); let pool = shuffle(ids.filter(id => !G.spies.includes(id))); // todo mundo é espião uma vez antes de repetir
  if (pool.length < k) pool = pool.concat(shuffle(ids.filter(id => !pool.includes(id))));
  G.spyIds = pool.slice(0, k); G.spy = G.spyIds[0]; G.spies.push(...G.spyIds);
  const roles = shuffle(G.locs[G.loc].r.slice()); G.roles = {}; ids.filter(id => !G.spyIds.includes(id)).forEach((id, k2) => G.roles[id] = roles[k2 % roles.length]);
  G.asker = ids[rnd(ids.length)]; G.qa = []; G.q = null; G.acc = null; G.accUsed = {}; G.fv = null; G.res = null; G.lastFrom = null; G.guessed = {};
  G.step = "talk"; G.t0 = t; G.dl = t + (S.settings.eMin || 8) * 60000;
}
function espReveal(S, t, o) {
  const G = S.g; G.step = "reveal"; G.dl = t + E_REV_MS; G.q = null; G.acc = null; G.fv = null;
  G.res = o; const nm = id => (P(S, id) || { name: "?" }).name, spies = G.spyIds.filter(id => P(S, id));
  if (o.spyWin) { spies.forEach(id => { P(S, id).pts += id === o.guesser ? 4 : 2; }); addLog(S, `${spies.length > 1 ? "Os espiões" : "O espião"} ${spies.map(nm).join(" e ")} ${spies.length > 1 ? "venceram" : "venceu"}: ${o.why}`, t); }
  else {
    S.players.forEach(p => { if (!G.spyIds.includes(p.pid)) p.pts += 1; }); if (o.by && P(S, o.by)) P(S, o.by).pts += 1;
    const esc2 = spies.filter(id => id !== o.accused && id !== o.guesser); esc2.forEach(id => { P(S, id).pts += 2; }); o.escaped = esc2;
    addLog(S, `Os agentes pegaram ${o.accused || o.guesser ? "o espião " + nm(o.accused || o.guesser) : "o espião"}${esc2.length ? ` (${esc2.map(nm).join(", ")} escapou)` : ""}`, t);
  }
}
function espAct(S, a, pid, t) {
  const G = S.g, p = P(S, pid); if (!p) return false;
  if (G.step === "talk") {
    if (a.t === "eask" && pid === G.asker && !G.q && !G.acc) {
      const to = String(a.to), txt = cleanTxt(a.txt, 120); if (to === pid || !P(S, to) || (to === G.lastFrom && S.players.length > 2) || txt.length < 3) return false;
      G.q = { from: pid, to, txt, dl: t + E_Q_MS }; return true;
    }
    if (a.t === "eans" && G.q && pid === G.q.to) { const txt = cleanTxt(a.txt, 120); if (!txt) return false; G.qa.push({ from: G.q.from, to: pid, q: G.q.txt, a: txt }); G.lastFrom = G.q.from; G.asker = pid; G.q = null; return true; }
    if (a.t === "eacc" && !G.acc && !G.accUsed[pid]) {
      const who = String(a.who); if (who === pid || !P(S, who)) return false;
      G.accUsed[pid] = 1; G.acc = { by: pid, who, v: { [pid]: 1 }, dl: t + E_ACC_MS }; G.dl += E_ACC_MS; addLog(S, `${p.name} acusou ${P(S, who).name}`, t); return true;
    }
    if (a.t === "evote" && G.acc && pid !== G.acc.who && G.acc.v[pid] == null) { G.acc.v[pid] = a.v ? 1 : 0; espAccCheck(S, t); return true; }
    if (a.t === "eguess" && G.spyIds.includes(pid) && !G.acc) {
      const i = +a.i; if (!(i >= 0 && i < G.locs.length)) return false; const ok = i === G.loc;
      espReveal(S, t, ok ? { spyWin: true, guess: i, guesser: pid, why: `${p.name} acertou o lugar: ${G.locs[i].n}` } : { spyWin: false, guess: i, guesser: pid, why: `${p.name} chutou ${G.locs[i].n} e errou` }); return true;
    }
    return false;
  }
  if (G.step === "vote" && a.t === "efv") { const who = String(a.who); if (who === pid || !P(S, who)) return false; G.fv[pid] = who; espFvCheck(S, t); return true; }
  return false;
}
function espAccCheck(S, t, timeout) {
  const G = S.g, A = G.acc; if (!A) return false;
  const voters = S.players.filter(x => x.pid !== A.who && (isOn(S, x.pid) || A.v[x.pid] != null));
  if (Object.values(A.v).some(v => v === 0) || (timeout && voters.some(x => A.v[x.pid] == null))) { addLog(S, `A acusação contra ${P(S, A.who) ? P(S, A.who).name : "?"} não passou`, t); G.acc = null; return true; }
  if (voters.every(x => A.v[x.pid] === 1)) {
    const hit = G.spyIds.includes(A.who);
    espReveal(S, t, hit ? { spyWin: false, by: A.by, accused: A.who, why: "acusação certeira" } : { spyWin: true, accused: A.who, why: `acusaram ${P(S, A.who).name}, que era inocente` });
    return true;
  }
  return false;
}
function espFvCheck(S, t, timeout) {
  const G = S.g, live = S.players.filter(x => isOn(S, x.pid) || G.fv[x.pid]);
  if (!timeout && !live.every(x => G.fv[x.pid])) return false;
  const cnt = {}; Object.values(G.fv).forEach(w => cnt[w] = (cnt[w] || 0) + 1);
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]); const tie = top.length > 1 && top[0][1] === top[1][1];
  if (!top.length || tie) espReveal(S, t, { spyWin: true, why: "a votação empatou e o espião escapou" });
  else if (G.spyIds.includes(top[0][0])) espReveal(S, t, { spyWin: false, accused: top[0][0], why: "a votação final pegou o espião" });
  else espReveal(S, t, { spyWin: true, accused: top[0][0], why: `votaram em ${P(S, top[0][0]).name}, que era inocente` });
  return true;
}
function espTick(S, t) {
  const G = S.g;
  if (G.step === "talk") {
    if (G.acc && t >= G.acc.dl) return espAccCheck(S, t, true);
    if (G.q && t >= G.q.dl) { G.qa.push({ from: G.q.from, to: G.q.to, q: G.q.txt, a: "(não respondeu)" }); G.lastFrom = G.q.from; G.asker = G.q.to; G.q = null; return true; }
    if (!G.q && !P(S, G.asker)) { G.asker = S.players[rnd(S.players.length)].pid; return true; }
    if (!G.spyIds.some(id => P(S, id))) { espReveal(S, t, { spyWin: false, why: "o espião saiu da sala" }); return true; }
    if (t >= G.dl && !G.acc) { G.step = "vote"; G.fv = {}; G.q = null; G.dl = t + E_FV_MS; return true; }
    return false;
  }
  if (G.step === "vote" && t >= G.dl) return espFvCheck(S, t, true);
  if (G.step === "reveal" && t >= G.dl) {
    if (G.round >= G.nR) { const r = S.players.slice().sort((x, y) => y.pts - x.pts); finish(S, r[0].pid, "Mais pontos no Espião no Estádio", t); }
    else espRound(S, t);
    return true;
  }
  return false;
}

/* ================= STOP DA BOLA ================= */
const PERSON = new Set(["jog", "bra", "gol", "zag", "mei", "ata", "len", "cop", "tec", "nar", "arb", "kin"]);
let DICT = null;
function dict() {
  if (DICT) return DICT;
  DICT = {};
  Object.keys(STOP_DIC).forEach(cat => {
    const s = new Set(), byL = {};
    STOP_DIC[cat].forEach(x => {
      const n = norm(x); if (!n) return; s.add(n); s.add(n.replace(/ /g, ""));
      const parts = n.split(" ");
      if (parts.length > 1) { if (PERSON.has(cat)) { s.add(parts[parts.length - 1]); if (parts[0].length >= 4) s.add(parts[0]); if (parts.length > 2) s.add(parts.slice(-2).join(" ")); } else { const core = parts.filter(w => !["fc", "sc", "ec", "cf", "ac", "de", "da", "do", "club", "clube"].includes(w)).join(" "); if (core) s.add(core); } }
    });
    s.forEach(n => { if (n.length >= 5) (byL[n[0]] = byL[n[0]] || []).push(n); });
    DICT[cat] = { s, byL };
  });
  return DICT;
}
function lev1(a, b) { // distância de edição até 1 (erro de digitação)
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, e = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++e > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
  return e + (a.length - i) + (b.length - j) <= 1;
}
function autoCheck(cat, txt, letter) {
  const n = norm(txt); if (!n || n.length < 2) return { ok: false, why: "vazio" };
  if (n[0] !== norm(letter)) return { ok: false, why: "letra" };
  const D = dict()[cat]; if (!D) return { ok: false, why: "cat" };
  if (D.s.has(n) || D.s.has(n.replace(/ /g, ""))) return { ok: true, key: canon(cat, n) };
  if (n.length >= 5 && (D.byL[n[0]] || []).some(x => lev1(n, x))) return { ok: true, key: canon(cat, n) };
  return { ok: false, why: "lista" };
}
function canon(cat, n) { if (PERSON.has(cat)) { const p = n.split(" "); return p[p.length - 1]; } return n.replace(/ /g, ""); }
function stopRound(S, t) {
  tlSnap(S, S.g, p => p.pts || 0);
  const G = S.g; G.round++; const used = G.usedL || [];
  const free = LETTERS.split("").filter(l => !used.includes(l));
  G.letter = free[rnd(free.length)]; G.usedL = used.concat(G.letter);
  G.ans = {}; S.players.forEach(p => G.ans[p.pid] = {}); G.stopBy = null; G.step = "write"; G.t0 = t; G.dl = dl(S, t, S.settings.tWrite);
  G.res = null;
}
function stopStart(S, t) { S.g = { kind: "stop", round: 0, cats: S.settings.cats.slice(0, 25), usedL: [] }; S.players.forEach(p => p.pts = 0); stopRound(S, t); }
function stopScore(S, t) {
  const G = S.g, res = {};
  S.players.forEach(p => res[p.pid] = { tot: 0 });
  G.cats.forEach(c => {
    const chk = {}; S.players.forEach(p => chk[p.pid] = autoCheck(c, G.ans[p.pid][c], G.letter));
    const valid = S.players.filter(p => chk[p.pid].ok);
    valid.forEach(p => {
      const same = valid.filter(q => q.pid !== p.pid && chk[q.pid].key === chk[p.pid].key).length;
      res[p.pid].tot += same ? 5 : valid.length === 1 ? 15 : 10;
    });
  });
  S.players.forEach(p => { p.pts += res[p.pid].tot; res[p.pid].sum = p.pts; });
  G.res = res; G.step = "score"; G.dl = t + 10000;
  addLog(S, `Fim da rodada ${G.round} (letra ${G.letter})`, t);
}

/* ================= comum ================= */
function finish(S, pid, reason, t, team) {
  if (S.g && S.g.kind !== "codinome") tlSnap(S, S.g, p => S.g.kind === "trunfo" ? (S.g.hands[p.pid] || []).length : p.pts || 0);
  S.phase = "final"; const rank = S.players.slice().sort((a, b) => b.pts - a.pts).map(p => ({ pid: p.pid, pts: p.pts, team: p.team }));
  S.win = { pid: pid || null, team: team != null ? team : null, reason, rank, mode: S.settings.mode, t };
  addLog(S, reason, t);
}
function applyAction(S, a, pid, t) {
  // revanche: mesma sala, mesmos jogadores e configurações, começa direto
  if (a && a.t === "rematch") { if (!applyAction(S, { t: "again" }, pid, t)) return false; applyAction(S, { t: "start" }, pid, t); return true; }
  if (!a || typeof a !== "object") return false;
  const p = P(S, pid);
  if (a.t === "join") { if (S.phase !== "lobby") return false; return addPlayer(S, pid, a.name); }
  if (a.t === "chat") { const txt = cleanTxt(a.txt, 200); if (!txt) return false; S.chat.push({ n: p ? p.name : "Visitante", c: p ? p.color : "#8d9bb4", txt, t }); if (S.chat.length > 60) S.chat.splice(0, S.chat.length - 60); return true; }
  if (a.t === "avatar") { if (!p) return false; p.av = cleanTxt(a.av, 7); return true; }
  if (!p) return false;
  const host = pid === S.hostPid, st = S.settings;
  if (S.phase === "lobby") {
    if (a.t === "leave") { S.players = S.players.filter(x => x.pid !== pid); return true; }
    if (a.t === "rename") { const n = cleanTxt(a.name, 16); if (!n) return false; p.name = n; return true; }
    if (a.t === "kick") { if (!host || a.pid === pid) return false; S.players = S.players.filter(x => x.pid !== a.pid); return true; }
    if (a.t === "team") { if (!(+a.v >= 0 && +a.v < (st.codTeams || 2))) return false; p.team = +a.v; p.cap = false; return true; }
    if (a.t === "teamsort") { if (pid !== S.hostPid) return false; const nT = st.codTeams || 2, L = shuffle(S.players.slice()); L.forEach((x, k) => { x.team = k % nT; x.cap = k < nT; }); return true; }
    if (a.t === "cap") { S.players.forEach(x => { if (x.team === p.team) x.cap = false; }); p.cap = true; return true; }
    if (a.t === "eloc") {
      if (!host) return false; const L = st.eCustom = st.eCustom || [];
      if (a.op === "add") { const n = cleanTxt(a.n, 40); if (n.length < 3 || L.length >= 24 || L.some(x => x.toLowerCase() === n.toLowerCase())) return false; L.push(n); return true; }
      if (a.op === "del") { const i = +a.i; if (!(i >= 0 && i < L.length)) return false; L.splice(i, 1); return true; }
      return false;
    }
    if (a.t === "set") {
      if (!host) return false; const v = a.v;
      const opts = { mode: ["trunfo", "codinome", "stop", "quem", "espiao"], eRounds: [3, 5, 8], eMin: [5, 8, 10], eSpies: [1, 2], eLocs: ["padrao", ...PACKS, "mistura", "galera"], deck: DECKS, codMode: COD_MODES, size: [24, 32, 40], tPick: [0, 15, 20, 30], maxRounds: [0, 25, 40, 60], tClue: [0, 60, 120, 180], tGuess: [0, 60, 120, 180], rounds: [3, 5, 6, 8, 10], codTeams: [2, 3], qRounds: [5, 8, 12], qVoltas: [1, 2, 3], qDeck: ["mundo", "brasileirao", "brasil", "copas", "anos2000"], tWrite: [60, 90, 120, 180] };
      if (a.k === "catsAll") { st.cats = v === "1" ? STOP_CATS.map(c => c.id) : ["jog", "bra", "clb", "cle", "sel", "est", "tec", "ter"]; return true; }
      if (a.k === "cat") { const L = st.cats; const i = L.indexOf(v); if (i >= 0) { if (L.length <= 3) return false; L.splice(i, 1); } else { if (L.length >= 25 || !STOP_CATS.some(c => c.id === v)) return false; L.push(v); } return true; }
      if (!opts[a.k]) return false; const val = typeof opts[a.k][0] === "number" ? +v : String(v); if (!opts[a.k].includes(val)) return false;
      st[a.k] = val; return true;
    }
    if (a.t === "start") {
      if (!host) return false; const n = S.players.length;
      if (st.mode === "codinome") { const nT = st.codTeams || 2; S.players.forEach(x => { if (!(x.team >= 0 && x.team < nT)) x.team = 0; }); if (Array.from({ length: nT }, (_, k) => k).some(tm => S.players.filter(x => x.team === tm).length < 2)) return false; }
      else if (n < (st.mode === "espiao" ? 3 : 2)) return false;
      S.players.forEach(x => x.pts = 0); S.log = []; S.win = null; S.phase = "game"; S.startT = t;
      if (st.mode === "trunfo") trunfoStart(S, t); else if (st.mode === "codinome") codStart(S, t); else if (st.mode === "quem") quemStart(S, t); else if (st.mode === "espiao") espStart(S, t); else stopStart(S, t);
      return true;
    }
    return false;
  }
  if (S.phase === "final") { if (a.t === "again" && host) { S.phase = "lobby"; S.g = null; S.win = null; return true; } return false; }
  const G = S.g; if (!G) return false;
  if (a.t === "endgame" && host) { const rank = S.players.slice().sort((x, y) => y.pts - x.pts); finish(S, G.kind === "codinome" ? null : rank[0].pid, "O anfitrião encerrou a partida", t, G.kind === "codinome" ? G.left.map((n, tm) => [G.out && G.out[tm] ? 99 : n, tm]).sort((a, b) => a[0] - b[0])[0][1] : null); return true; }
  if (G.kind === "trunfo") {
    if (a.t === "attr" && G.step === "pick" && pid === G.chooser && G.attrs.some(x => x[0] === a.v)) { trunfoResolve(S, a.v, t); return true; }
    return false;
  }
  if (G.kind === "espiao") return espAct(S, a, pid, t);
  if (G.kind === "quem") {
    if (G.step !== "ask") return false;
    if (a.t === "qask" && pid === G.guesser && !G.q && G.qs.length < Q_MAXQ) { const txt = cleanTxt(a.txt, 90); if (txt.length < 3) return false; G.q = { txt, v: {}, dl: t + Q_VOTE_MS }; return true; }
    if (a.t === "qans" && G.q && pid !== G.guesser && ["s", "n", "x"].includes(a.v)) { G.q.v[pid] = a.v; if (S.players.filter(x => x.pid !== G.guesser && isOn(S, x.pid)).every(x => G.q.v[x.pid])) quemCloseQ(S, t); return true; }
    if (a.t === "qguess" && pid === G.guesser) {
      const txt = cleanTxt(a.txt, 40); if (!txt) return false; const ok = quemMatch(txt, G.ans.n); G.guesses.push({ txt, ok });
      if (ok) quemEnd(S, t, true); else { G.wrong++; if (G.wrong >= Q_MAXG) quemEnd(S, t, false); }
      return true;
    }
    if (a.t === "qskip" && pid === G.guesser) { quemEnd(S, t, false); return true; }
    return false;
  }
  if (G.kind === "codinome") {
    if (a.t === "clue" && G.step === "clue") {
      const cap = capOf(S, G.turn); if (!cap || cap.pid !== pid) return false;
      const w = cleanTxt(a.w, 24), n = Math.floor(+a.n); if (!w || w.includes(" ") && w.split(" ").length > 2 || !(n >= 0 && n <= 9)) return false;
      if (G.words.some((x, i) => !G.open[i] && norm(x).split(" ").includes(norm(w)))) return false; // não pode usar palavra do tabuleiro
      G.clue = { w, n, team: G.turn }; G.hist.push(G.clue); G.step = "guess"; G.guesses = 0; G.dl = dl(S, t, S.settings.tGuess);
      addLog(S, `${p.name} deu a dica: ${w} ${n}`, t); return true;
    }
    if (a.t === "guess" && G.step === "guess") {
      if (p.team !== G.turn || p.cap) return false; const i = +a.i; if (!(i >= 0 && i < 25) || G.open[i]) return false;
      codReveal(S, i, pid, t); return true;
    }
    if (a.t === "pass" && G.step === "guess" && p.team === G.turn && !p.cap && G.guesses > 0) { codEndTurn(S, t); return true; }
    if (a.t === "mark" && G.step === "guess" && p.team === G.turn && !p.cap) { const i = +a.i; G.marks = G.marks || {}; const k = i + "|" + pid; if (G.marks[k]) delete G.marks[k]; else G.marks[k] = 1; return true; }
    return false;
  }
  if (G.kind === "stop") {
    if (a.t === "ans" && G.step === "write") { if (!G.cats.includes(a.c)) return false; G.ans[pid][a.c] = cleanTxt(a.v, 40); return true; }
    if (a.t === "stop" && G.step === "write" && !G.stopBy) {
      const filled = G.cats.every(c => norm(G.ans[pid][c])); if (!filled) return false;
      G.stopBy = pid; G.dl = t + STOP_GRACE; addLog(S, `${p.name} apitou! STOP`, t); return true;
    }
    if (a.t === "next" && G.step === "score" && host) { G.dl = t; return true; }
    return false;
  }
  return false;
}
function gameTick(S, t) {
  if (S.phase !== "game" || !S.g) return false;
  const G = S.g;
  if (G.kind === "trunfo") {
    if (G.step === "pick") {
      if (!isOn(S, G.chooser) && (!G.dl || G.dl - t > 4000)) { G.dl = t + 4000; return true; }
      if (G.dl && t >= G.dl) { const c = G.cards[G.hands[G.chooser][0]]; const best = G.attrs.map(x => x[0]).sort((x, y) => rankAttr(c, y) - rankAttr(c, x))[0]; trunfoResolve(S, best, t); return true; }
    }
    if (G.step === "reveal" && t >= G.dl) { trunfoAfter(S, t); return true; }
    return false;
  }
  if (G.kind === "quem") return quemTick(S, t);
  if (G.kind === "espiao") return espTick(S, t);
  if (G.kind === "codinome") {
    if (G.dl && t >= G.dl) { if (G.step === "clue") { G.clue = { w: "(sem dica)", n: 1, team: G.turn }; G.step = "guess"; G.guesses = 0; G.dl = dl(S, t, S.settings.tGuess); } else codEndTurn(S, t); return true; }
    return false;
  }
  if (G.kind === "stop") {
    if (G.step === "write" && G.dl && t >= G.dl) { stopScore(S, t); return true; }
    if (G.step === "score" && t >= G.dl) { if (G.round >= S.settings.rounds) { const r = S.players.slice().sort((x, y) => y.pts - x.pts); finish(S, r[0].pid, "Mais pontos no Stop da Bola", t); } else stopRound(S, t); return true; }
  }
  return false;
}
// para escolher sozinho o melhor atributo quando o tempo acaba: posição relativa do valor
function rankAttr(c, a) { const ref = { h: [165, 200], pj: [20, 700], ovr: [60, 92], pot: [65, 95], val: [1, 200], tit: [0, 20], intl: [0, 8], age: [17, 38], at: [50, 95], df: [40, 95], g: [0, 80], a: [0, 40], pk: [30, 97], dec: [60, 97], pm: [0, 60], cg: [3, 16], cj: [3, 26], cm: [0, 1.6], cc: [0, 5], ct: [0, 3], vc: [0, 100], vb: [0, 100], vr: [30, 100], vf: [0, 100], va: [0, 60], vg: [0, 1000] }[a] || [0, 100]; return ((c[a] || 0) - ref[0]) / (ref[1] - ref[0]); }
function view(S, pid) {
  const V = JSON.parse(JSON.stringify(S)); delete V.seqs; V.seq = (S.seqs || {})[pid] || 0;
  const G = V.g; if (!G) return V;
  if (G.kind === "trunfo") {
    V.g.counts = {}; Object.keys(G.hands).forEach(k => V.g.counts[k] = G.hands[k].length);
    V.g.top = G.hands[pid] && G.hands[pid].length ? G.cards[G.hands[pid][0]] : null; V.g.potN = G.pot.length;
    delete V.g.hands; if (G.step !== "reveal") V.g.cards = {}; else { const keep = {}; G.res.played.forEach(x => keep[x.code] = G.cards[x.code]); V.g.cards = keep; }
  }
  if (G.kind === "codinome") { const me = P(S, pid); if (!(me && me.cap) && S.phase !== "final") V.g.key = G.key.map((k, i) => G.open[i] ? k : null); }
  if (G.kind === "espiao") { delete V.g.deck; delete V.g.spies; const open = G.step === "reveal" || S.phase === "final", amS = G.spyIds.includes(pid); V.g.amSpy = amS; V.g.nSpies = G.spyIds.length; V.g.role = G.roles[pid] || null; if (!open) { if (amS) V.g.loc = null; V.g.spy = amS ? pid : null; V.g.spyIds = amS ? [pid] : []; delete V.g.guessed; } delete V.g.roles; if (open) V.g.roles = G.roles; if (G.fv && !open) V.g.fv = Object.fromEntries(Object.keys(G.fv).map(k => [k, k === pid ? G.fv[k] : 1])); }
  if (G.kind === "quem") { delete V.g.deck; if (pid === G.guesser && G.step !== "reveal" && S.phase !== "final") delete V.g.ans; }
  if (G.kind === "stop") { V.g.filled = {}; Object.keys(G.ans).forEach(k => { V.g.filled[k] = G.cats.filter(c => norm(G.ans[k][c])).length; if (k !== pid) V.g.ans[k] = {}; }); }
  return V;
}
if (typeof module !== "undefined") module.exports = { ATTRS_C, ATTRS_V, codWords, ATTRS_S, DEF, newGame, applyAction, gameTick, view, P, norm, autoCheck, buildDeck, ATTRS, ATTRS_K, DECKS, COD_MODES, cardPool };
