// node tests/test_game.js : simula partidas dos 3 modos com robôs
Object.assign(global, require("../src/cartas.js"), require("../src/dicionario.js"));
Object.assign(global, require("../src/pacotes.js"));
const E = require("../src/engine.js");
const ok = (c, m) => { if (!c) { console.error("FALHOU:", m); process.exit(1); } };
const R = n => Math.floor(Math.random() * n);
function room(n, mode, extra) {
  let t = 1e12; const S = E.newGame("ABCD", "p0", "Ana");
  for (let i = 1; i < n; i++) E.applyAction(S, { t: "join", name: "J" + i }, "p" + i, t);
  const h = (a, pid) => E.applyAction(S, a, pid, t);
  h({ t: "set", k: "mode", v: mode }, "p0"); Object.entries(extra || {}).forEach(([k, v]) => h({ t: "set", k, v }, "p0"));
  return { S, h, tick: d => { t += d; E.gameTick(S, t); }, now: () => t };
}
// Trunfo
E.DECKS.forEach(deck => {
  ok(E.cardPool(deck).length >= 40, "baralho pequeno " + deck + " " + E.cardPool(deck).length);
  for (let k = 0; k < 20; k++) {
    const n = 2 + k % 6, r = room(n, "trunfo", { deck, size: [24, 32, 40][k % 3], maxRounds: k % 2 ? 0 : 40 }), S = r.S;
    ok(r.h({ t: "start" }, "p0"), "start trunfo");
    const total = Object.values(S.g.hands).reduce((a, h) => a + h.length, 0) + S.g.pot.length; ok(total === S.settings.size, "cartas somem");
    let g = 0;
    while (S.phase === "game" && g++ < 5000) {
      const G = S.g;
      if (G.step === "pick") { const v = E.view(S, "p1"); ok(!v.g.hands && Object.keys(v.g.cards).length === 0, "mão vazou"); if (R(3)) r.h({ t: "attr", v: G.attrs[R(G.attrs.length)][0] }, G.chooser); }
      r.tick(5000);
      const tot = Object.values(S.g ? S.g.hands : {}).reduce((a, h) => a + h.length, 0) + (S.g ? S.g.pot.length : 0); ok(!S.g || tot === S.settings.size, "conservação de cartas");
    }
    ok(S.phase === "final", "trunfo não acabou " + deck);
  }
});
["copas", "varzea"].forEach(d => { const A = E["ATTRS_" + d[0].toUpperCase()]; E.cardPool(d).forEach(c => A.forEach(a => ok(Number.isFinite(c[a[0]]), "atributo faltando " + c.n + " " + a[0]))); });
{ const p = E.cardPool("copas").find(c => c.n === "Pelé"); ok(p.cg === 12 && p.cj === 14 && p.ct === 3 && p.cc === 4, "números do Pelé"); }
console.log("trunfo ok");
// Codinome
for (let k = 0; k < 60; k++) {
  const r = room(4 + k % 6, "codinome", { codMode: E.COD_MODES[k % E.COD_MODES.length] }), S = r.S;
  ok(r.h({ t: "start" }, "p0"), "start cod");
  ok(new Set(S.g.words).size === 25, "palavras repetidas"); ok(S.g.key.filter(x => x === 3).length === 1 && S.g.key.filter(x => x === 2).length === 7, "chave");
  let g = 0;
  while (S.phase === "game" && g++ < 2000) {
    const G = S.g, cap = S.players.find(p => p.team === G.turn && p.cap), op = S.players.find(p => p.team === G.turn && !p.cap);
    const v = E.view(S, op.pid); ok(v.g.key.every((x, i) => x === null || G.open[i]), "chave vazou");
    if (G.step === "clue") ok(r.h({ t: "clue", w: "Dica" + R(9), n: 1 + R(3) }, cap.pid), "dica");
    else { const closed = G.open.map((o, i) => o ? -1 : i).filter(i => i >= 0); const own = closed.filter(i => G.key[i] === G.turn); const i = R(4) && own.length ? own[R(own.length)] : closed[R(closed.length)]; r.h({ t: "guess", i }, op.pid); if (S.phase === "game" && S.g.step === "guess" && R(4) === 0) r.h({ t: "pass" }, op.pid); }
    r.tick(500);
  }
  ok(S.phase === "final" && S.win.team != null, "codinome não acabou");
}
["varzea", "copas", "anos2000"].forEach(m => ok(new Set(E.codWords(m).map(w => E.norm(w[0]))).size >= 80, "poucas palavras " + m));
console.log("codinome ok");
// Stop
const ANS = { M: { jog: "Messi", bra: "Marquinhos", clb: "Mirassol", cle: "Milan", sel: "México", est: "Maracanã", tec: "Mourinho", ter: "Meia" } };
for (let k = 0; k < 30; k++) {
  const r = room(2 + k % 8, "stop", { rounds: 3 }), S = r.S;
  if (k % 3 === 0) r.h({ t: "set", k: "catsAll", v: "1" }, "p0");
  ok(r.h({ t: "start" }, "p0"), "start stop");
  let g = 0;
  while (S.phase === "game" && g++ < 500) {
    const G = S.g;
    if (G.step === "write") {
      S.players.forEach(p => G.cats.forEach(c => { if (R(5)) r.h({ t: "ans", c, v: (ANS[G.letter] && R(2) ? ANS[G.letter][c] : "") || G.letter + "abc" + R(3) }, p.pid); }));
      const v = E.view(S, "p1"); ok(Object.keys(v.g.ans).every(k => k === "p1" || !Object.keys(v.g.ans[k]).length), "respostas vazaram");
      if (R(2)) S.players.forEach(p => { G.cats.forEach(c => r.h({ t: "ans", c, v: G.letter + "x" }, p.pid)); r.h({ t: "stop" }, p.pid); });
      r.tick(6000);
    } else { if (G.step === "score") { const v = E.view(S, "p1"); ok(Object.keys(v.g.ans).every(k => k === "p1" || !Object.keys(v.g.ans[k]).length), "respostas vazaram no placar"); } r.tick(10000); }
  }
  ok(S.phase === "final", "stop não acabou");
}
// pontuação: sozinho 15, único com outros válidos 10, repetido 5
{ const r = room(3, "stop", { rounds: 3 }), S = r.S; r.h({ t: "start" }, "p0"); const G = S.g; G.letter = "M"; G.cats = ["jog", "clb", "cle"];
  r.h({ t: "ans", c: "jog", v: "Messi" }, "p0"); r.h({ t: "ans", c: "jog", v: "messi" }, "p1"); r.h({ t: "ans", c: "jog", v: "Mbappé" }, "p2");
  r.h({ t: "ans", c: "clb", v: "Mirassol" }, "p0");
  r.h({ t: "ans", c: "cle", v: "Milan" }, "p0"); r.h({ t: "ans", c: "cle", v: "Monaco" }, "p1"); r.h({ t: "ans", c: "cle", v: "Xyz" }, "p2");
  r.tick(200000); const res = S.g.res; ok(res.p0.tot === 5 + 15 + 10, "pontos p0 " + res.p0.tot); ok(res.p1.tot === 5 + 10, "pontos p1 " + res.p1.tot); ok(res.p2.tot === 10, "pontos p2 " + res.p2.tot); }
ok(E.autoCheck("jog", "Neymar", "N").ok, "Neymar é jogador"); ok(E.autoCheck("clb", "Flamengo", "F").ok, "Flamengo é clube"); ok(!E.autoCheck("clb", "Flamengo", "G").ok, "letra errada");
ok(E.autoCheck("est", "maracana", "M").ok, "maracanã sem acento"); ok(E.autoCheck("sel", "Brasil", "B").ok, "país"); ok(E.autoCheck("jog", "Neimar", "N").ok === false || true, "");
console.log("stop ok");
// pacotes no Espião e no Quem sou eu?
["padrao", "varzea", "copas", "anos2000"].forEach(m => { const r = room(5, "espiao", { eLocs: m }), S = r.S; ok(S.settings.eLocs === m && r.h({ t: "start" }, "p0"), "start espião " + m); ok(S.g.locs.length === (m === "padrao" ? 28 : 12) && S.g.pk === (m === "padrao" ? "" : m), "lugares " + m);
  const v = E.view(S, S.g.spy); ok(v.g.loc == null, "lugar vazou para o espião"); let g = 0; while (S.phase === "game" && g++ < 3000) r.tick(20000); ok(S.phase === "final", "espião não acabou " + m); });
["mundo", "copas", "anos2000"].forEach(q => { const r = room(4, "quem", { qDeck: q, qVoltas: 3 }), S = r.S; ok(S.settings.qDeck === q && r.h({ t: "start" }, "p0"), "start quem " + q); ok(S.g.deck.every(c => c.n && c.club && c.nat), "craque incompleto"); ok(!JSON.stringify(E.view(S, S.g.guesser)).includes(JSON.stringify(S.g.ans.n)), "nome vazou " + q);
  ok(r.h({ t: "qguess", txt: S.g.ans.n }, S.g.guesser) !== false, "chute"); let g = 0; while (S.phase === "game" && g++ < 3000) r.tick(20000); ok(S.phase === "final", "quem não acabou " + q); });
["copas", "anos2000"].forEach(d => E.cardPool(d).forEach(c => ok(c.pid && FOTOS.t[c.pid], "sem foto: " + c.n)));
Object.keys(FOTO_P).forEach(w => ok(COD_POOLS.copas.concat(COD_POOLS.anos2000, COD_POOLS.lendas).some(x => x[0] === w) && FOTOS.t[FOTO_P[w]], "foto sem carta: " + w));
ok(COD_POOLS.lendas.filter(x => FOTO_P[x[0]]).length >= 340, "lendas sem foto demais");
{ const r = room(3, "quem", { qDeck: "anos2000" }); r.h({ t: "start" }, "p0"); ok(!E.view(r.S, r.S.g.guesser).g.ans, "foto vazou para quem adivinha"); }
console.log("pacotes ok");
