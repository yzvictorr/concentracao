// Estatísticas de carreira das cartas do Super Trunfo (partidas, gols, assistências, jogos sem sofrer gol).
// Como usar: abra qualquer página do transfermarkt.com.br, aperte F12, vá em Console, cole este arquivo inteiro e aperte Enter.
// Ele primeiro descobre de onde a página tira as estatísticas (abrindo a página do 1º jogador escondida),
// testa com 2 jogadores e depois lê todos. No fim baixa estatisticas.json: coloque em concentracao/tools/ e rode
//   python tools/gerar_dados.py   e depois   python build.py
// (este arquivo é gerado pelo gerar_dados.py com a lista de jogadores das cartas)
(async () => {
  const IDS = __IDS__;
  const OUT = {}, sleep = ms => new Promise(r => setTimeout(r, ms));
  const norm = s => String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const num = s => { s = String(s == null ? "" : s).replace(/\./g, "").replace(/[^\d-]/g, ""); return s && s !== "-" ? parseInt(s, 10) : 0; };
  const baixar = (nome, txt) => { const b = document.createElement("a"); b.href = URL.createObjectURL(new Blob([txt])); b.download = nome; document.body.appendChild(b); b.click(); };
  let DEBUG = "";
  const log = t => { DEBUG += t + "\n"; };
  const pageUrl = id => location.origin + "/-/leistungsdaten/spieler/" + id + "/saison/ges/plus/0";

  // ---------- 1) ler a tabela já desenhada (inclusive dentro de shadow DOM) ----------
  function allRoots(root) { const out = [root]; root.querySelectorAll("*").forEach(el => { if (el.shadowRoot) out.push(...allRoots(el.shadowRoot)); }); return out; }
  function readRendered(doc) {
    for (const root of allRoots(doc)) {
      for (const row of root.querySelectorAll("tr, [role=row]")) {
        const cells = [...row.children].map(c => c.innerText != null ? c.innerText.trim() : c.textContent.trim());
        if (!cells.length || !/^total/.test(norm(cells[0]))) continue;
        const nums = cells.slice(1).filter(x => /^[\d.]+'?$|^-$/.test(x)).map(num);
        if (nums.length >= 3 && nums[0] > 0) return { j: nums[0], g: nums[1], a: nums[2], cs: 0, raw: cells.join(" | ") };
      }
    }
    return null;
  }
  // ---------- 2) somar os números do JSON da API ----------
  const K = { j: ["gamesplayed", "appearances", "matches", "games", "matchesplayed", "einsaetze", "played"], g: ["goalsscored", "goals", "tore"], a: ["assists", "assist", "vorlagen"], cs: ["cleansheets", "zunullspiele"] };
  const keyOf = k => { const n = norm(k).replace(/[^a-z]/g, ""); for (const t in K) if (K[t].includes(n)) return t; return null; };
  // formato da tmapi /player/{id}/performance-game: uma entrada por jogo da carreira
  const FRIENDLY = ["FS", "KLUB", "WIFS", "NAFS"];
  function fromGames(data) {
    const L = data && data.data && data.data.performance; if (!Array.isArray(L)) return null;
    const s = { j: 0, g: 0, a: 0, cs: 0 };
    L.forEach(x => { const gi = x.gameInformation || {}, st = x.statistics || {}, gs = st.goalStatistics || {}, pt = st.playingTimeStatistics || {};
      if (FRIENDLY.includes(gi.competitionId)) return;
      const played = (pt.playedMinutes || 0) > 0 || pt.isStarting; if (!played) return;
      s.j++; s.g += gs.goalsScoredTotal != null ? gs.goalsScoredTotal : (gs.goalsScoredTotalOfficial || 0); s.a += gs.assists != null ? gs.assists : (gs.assistsOfficial || 0);
      if (gs.opponentGoalsOnThePitch === 0 && (pt.playedMinutes || 0) >= 60) s.cs++; });
    return s.j ? s : null;
  }
  function fromJson(data) {
    const fg = fromGames(data); if (fg) return fg;
    const found = [];
    const walk = (o, path) => {
      if (!o || typeof o !== "object") return;
      if (Array.isArray(o)) { o.forEach((v, i) => walk(v, path + "[" + i + "]")); return; }
      const rec = {}; let hit = 0;
      for (const k in o) { const t = keyOf(k); if (t && (typeof o[k] === "number" || /^\d+$/.test(o[k]))) { rec[t] = +o[k]; hit++; } }
      if (rec.j != null && rec.g != null) found.push({ path, rec });
      for (const k in o) walk(o[k], path + "." + k);
    };
    walk(data, "");
    if (!found.length) return null;
    const tot = found.find(f => /total|sum|overall/i.test(f.path));
    if (tot) return Object.assign({ j: 0, g: 0, a: 0, cs: 0 }, tot.rec);
    // soma só as folhas (registros que não têm outro registro dentro)
    const leaves = found.filter(f => !found.some(o => o !== f && o.path.startsWith(f.path + ".") || o !== f && o.path.startsWith(f.path + "[")));
    const s = { j: 0, g: 0, a: 0, cs: 0 }; leaves.forEach(f => { for (const t in s) s[t] += f.rec[t] || 0; });
    return s.j ? s : null;
  }

  // ---------- descobrir a API abrindo a página do 1º jogador escondida ----------
  function openFrame(id) {
    return new Promise(res => {
      const f = document.createElement("iframe"); f.style.cssText = "position:fixed;left:-3000px;top:0;width:1200px;height:2000px;opacity:0";
      f.src = pageUrl(id); document.body.appendChild(f);
      let tries = 0; const t = setInterval(() => { tries++; let r = null; try { r = readRendered(f.contentDocument); } catch (e) { }
        if (r || tries > 40) { clearInterval(t); let urls = []; try { urls = f.contentWindow.performance.getEntriesByType("resource").map(e => e.name); } catch (e) { } res({ f, r, urls }); } }, 500);
    });
  }
  console.log("Descobrindo de onde vêm as estatísticas...");
  const first = await openFrame(IDS[0]);
  const apiUrls = [...new Set(first.urls.filter(u => u.includes(String(IDS[0])) && !/\.(png|jpe?g|svg|gif|webp|css|js)(\?|$)/i.test(u) && !u.includes("/leistungsdaten/spieler/")))];
  log("tabela desenhada do 1º jogador: " + (first.r ? JSON.stringify(first.r) : "não encontrada"));
  log("endereços que a página chamou com o id do jogador:\n" + apiUrls.join("\n"));
  log("\ntodos os endereços (sem imagens):\n" + first.urls.filter(u => !/\.(png|jpe?g|svg|gif|webp|woff2?)(\?|$)/i.test(u)).slice(0, 120).join("\n"));
  first.f.remove();

  // testa cada endereço da API e escolhe o que dá números
  async function jget(u) { try { return await fetch(u); } catch (e) { return await fetch(u, { credentials: "include" }); } }
  let TEMPLATE = null;
  apiUrls.sort((a, b) => (/performance/.test(b) ? 1 : 0) - (/performance/.test(a) ? 1 : 0));
  if (!apiUrls.some(u => /performance-game/.test(u))) apiUrls.unshift("https://tmapi.transfermarkt.technology/player/" + IDS[0] + "/performance-game");
  for (const u of apiUrls) {
    try { const r = await jget(u); const txt = await r.text(); log("\n--- " + u + " (" + r.status + ")\n" + txt.slice(0, 2500));
      let data = null; try { data = JSON.parse(txt); } catch (e) { }
      const s = data && fromJson(data); log("leitura: " + JSON.stringify(s));
      if (s && s.j) { TEMPLATE = u; break; }
    } catch (e) { log("\n--- " + u + " erro: " + e); }
  }
  console.log(TEMPLATE ? "Achei a API: " + TEMPLATE : (first.r ? "Sem API, vou ler a tabela de cada página (mais lento)." : "Não achei os números."));
  if (!TEMPLATE && !first.r) { baixar("estatisticas_debug.txt", DEBUG); console.warn("Mande o estatisticas_debug.txt para o Claude."); return; }

  async function one(id) {
    if (TEMPLATE) { for (let i = 0; i < 3; i++) { try { const r = await jget(TEMPLATE.split(String(IDS[0])).join(String(id))); if (r.status === 200) { const s = fromJson(await r.json()); if (s && s.j) return s; return null; } await sleep(1500 * (i + 1)); } catch (e) { await sleep(1500); } } return null; }
    const fr = await openFrame(id); fr.f.remove(); return fr.r;
  }
  let k = 0, ok = 0;
  const conc = TEMPLATE ? 4 : 2;
  async function worker() { while (k < IDS.length) { const id = IDS[k++]; const s = await one(id); if (s && s.j) { OUT[id] = { j: s.j, g: s.g || 0, a: s.a || 0, cs: s.cs || 0 }; ok++; } if (k % 25 === 0) console.log(k + "/" + IDS.length, "ok:", ok); await sleep(100); } }
  await Promise.all(Array.from({ length: conc }, worker));
  // altura: vem do cadastro dos jogadores (de 40 em 40)
  console.log("Buscando a altura...");
  let hok = 0;
  for (let i = 0; i < IDS.length; i += 40) {
    const part = IDS.slice(i, i + 40), u = "https://tmapi.transfermarkt.technology/players?" + part.map(id => "ids[]=" + id).join("&");
    for (let t = 0; t < 3; t++) { try { const r = await jget(u); if (r.status !== 200) { await sleep(1500 * (t + 1)); continue; } const d = await r.json();
      (d.data || []).forEach(p => { const h = p.attributes && p.attributes.height; if (h) { const cm = Math.round(h > 3 ? h : h * 100); OUT[p.id] = Object.assign(OUT[p.id] || { j: 0, g: 0, a: 0, cs: 0 }, { h: cm }); hok++; } }); break; } catch (e) { await sleep(1500); } }
    await sleep(100);
  }
  console.log("altura de", hok, "jogadores");
  console.log("pronto:", ok, "de", IDS.length, "| exemplo:", JSON.stringify(OUT[IDS[0]]));
  baixar("estatisticas.json", JSON.stringify(OUT));
  if (ok < IDS.length / 2) { log("\nlidos: " + ok); baixar("estatisticas_debug.txt", DEBUG); console.warn("Poucos jogadores lidos. Mande também o estatisticas_debug.txt para o Claude."); }
})();
