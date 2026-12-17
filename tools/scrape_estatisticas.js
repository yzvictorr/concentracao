// Estatísticas de carreira das cartas do Super Trunfo (partidas, gols, assistências, jogos sem sofrer gol).
// Como usar: abra qualquer página do transfermarkt.com.br, aperte F12, vá em Console, cole este arquivo inteiro e aperte Enter.
// Ele primeiro descobre de onde a página tira as estatísticas (abrindo a página do 1º jogador escondida),
// testa com 2 jogadores e depois lê todos. No fim baixa estatisticas.json: coloque em concentracao/tools/ e rode
//   python tools/gerar_dados.py   e depois   python build.py
// (este arquivo é gerado pelo gerar_dados.py com a lista de jogadores das cartas)
(async () => {
  const IDS = [418560, 342229, 937958, 566723, 581678, 683840, 487469, 288230, 132098, 357565, 108390, 502670, 661171, 616341, 435338, 411295, 28003, 670681, 357662, 371998, 495666, 398073, 344695, 480692, 315858, 240306, 262749, 161056, 139208, 121483, 914562, 433177, 406625, 369081, 388198, 255942, 257814, 350219, 181767, 182906, 148455, 105470, 648195, 576024, 607223, 451276, 962110, 687626, 349066, 316264, 520624, 315853, 401923, 284857, 580195, 198116, 258004, 561613, 357153, 315969, 516716, 459763, 196357, 326330, 636703, 567576, 861410, 503743, 568177, 708265, 397033, 598577, 709726, 583255, 478573, 392757, 475959, 406640, 325443, 318528, 411975, 466794, 249565, 338670, 223967, 270541, 225161, 262396, 193082, 182913, 282411, 126414, 130164, 111455, 88755, 206050, 27992, 1390649, 626724, 948294, 486049, 845654, 517894, 413039, 420243, 534033, 423440, 406635, 413112, 479999, 293385, 472423, 326029, 548111, 659813, 413403, 394327, 314353, 357119, 709187, 460939, 412363, 318470, 265088, 351478, 261504, 242086, 193004, 241641, 339314, 256448, 401530, 416090, 111873, 266302, 8198, 125781, 38253, 238537, 55089, 792380, 810092, 429014, 775605, 743413, 502821, 702869, 398184, 670858, 553875, 601883, 461496, 532826, 412669, 324503, 315779, 371149, 404418, 443710, 424784, 462250, 502676, 314875, 338424, 401578, 324358, 318204, 321528, 503482, 282660, 251664, 284730, 159471, 243714, 255901, 193116, 192735, 176553, 182712, 16306, 86202, 225083, 124502, 93740, 158863, 197929, 85288, 42205, 503733, 434675, 627442, 905011, 623570, 739443, 892160, 309400, 624690, 890290, 434224, 926993, 505219, 445939, 724520, 763079, 1005649, 733576, 424204, 451677, 742201, 496094, 357164, 425918, 565093, 324278, 364135, 355915, 406040, 564545, 333647, 408574, 454567, 606752, 694928, 258919, 395516, 426620, 571020, 326031, 370789, 493003, 203460, 646740, 469781, 666234, 144028, 339808, 524481, 294057, 257455, 524000, 368482, 354361, 248410, 238407, 296622, 186590, 243028, 181136, 187492, 190393, 257732, 238223, 225693, 261927, 283735, 169880, 256267, 177843, 200512, 184892, 250845, 140776, 74857, 59377, 108880, 242359, 138927, 141050, 46413, 207834, 111196, 157539, 57071, 744149, 820374, 855256, 576314, 745200, 487465, 918969, 844637, 691892, 557459, 521964, 466805, 808348, 618472, 503987, 543499, 461607, 640428, 659089, 503981, 410225, 480762, 964580, 475188, 566931, 602105, 572675, 485706, 811778, 699704, 607854, 823486, 335721, 668951, 557149, 578392, 730861, 636688, 314678, 463618, 435772, 503883, 258923, 357498, 585949, 340918, 618341, 844797, 808509, 444523, 432895, 588989, 225984, 68290, 321239, 215390, 580461, 354145, 341705, 676035, 203394, 574901, 288431, 374136, 496268, 352324, 191614, 217111, 620477, 489893, 982617, 476352, 432773, 309193, 288415, 167850, 188862, 135057, 678439, 815558, 578872, 936544, 371247, 468301, 974488, 565009, 641458, 457533, 440658, 468249, 406676, 362667, 435485, 346766, 364972, 525287, 244275, 215616, 379752, 315169, 330085, 102017, 255755, 249730, 264014, 80562, 29241, 943837, 1029227, 1233473, 1083207, 1089958, 957461, 1228194, 625569, 829969, 594226, 491704, 512385, 670021, 423604, 661133, 474589, 576026, 461937, 675178, 875332, 598629, 411662, 270188, 624291, 696719, 236202, 80444, 104505, 69400, 958598, 931007, 891353, 856085, 745191, 503052, 428783, 592735, 816144, 390638, 991134, 613873, 491705, 719635, 572042, 608216, 397458, 670201, 984416, 552549, 476344, 585747, 645602, 745927, 688690, 657746, 707447, 400960, 471639, 349585, 515638, 495689, 387925, 362842, 542598, 371009, 540458, 251813, 565232, 242201, 231614, 77100, 373446, 141660, 145707, 230014, 52896, 122155, 1221818, 468304, 888493, 856143, 1093951, 703321, 977465, 653348, 703322, 371256, 742095, 428791, 628750, 323910, 469822, 1056993, 743591, 743600, 655488, 735568, 711337, 553469, 585982, 333241, 691906, 681501, 1012564, 971570, 653610, 872171, 323704, 323874, 363205, 648020, 735570, 957874, 800176, 447661, 378710, 258626, 515496, 270051, 585264, 1082631, 1004725, 432164, 691316, 789082, 454121, 520662, 627228, 401529, 668267, 420064, 348263, 712107, 432953, 131789, 329145, 1005575, 984096, 900195, 735571, 743598, 879217, 646402, 403315, 515208, 518472, 373300, 457673, 444920, 442258, 1187629, 1476132, 1097139, 955357, 894914, 1018920, 1000674, 957653, 1075147, 997903, 1108466, 1138758, 981196, 1075577, 1162012, 929943, 1105541, 1460961, 1318933, 1194905, 1408622, 1009732, 1214123, 1193849, 1004301, 903693, 1168219, 890721, 748804, 866246, 1018938, 1061282, 990148, 924117, 859035, 1155723, 865682, 1011147, 800946, 1084638, 1279526, 1365897, 1058368, 1134199, 1309716, 822959, 720286, 727089, 927353, 834397, 904802, 895937, 1067904, 1364454, 922693, 1063338, 1057316, 922769, 900909, 1185888, 1004708, 935480, 1006411, 1301775, 897424, 746712, 1056966, 1070979, 1018912, 955448, 1189172, 997947, 1105532, 1111063, 1075583, 1058359, 1108475, 1073632, 1355486, 1009438, 1185507, 952282, 816585, 910905, 923831, 743386, 743384, 780136, 1190411, 890719, 646991, 420002, 480267, 279455, 425334, 504849, 399776, 348026, 431755, 51471, 177907, 135343, 880245, 973085, 1012534, 661053, 776890, 974982, 935231, 369316, 578391, 566799, 392771, 361093, 398065, 654539, 344069, 503680, 484547, 633992, 399434, 540941, 578539, 306024, 349701, 242631, 321247, 353032, 153084, 319859, 166237, 45320, 230030, 266807, 576028, 290249, 456617, 598769, 54781, 831161, 423436, 493000, 402733, 970518, 333921, 135853, 357956, 58088, 1019744, 843126, 642758, 755457, 665101, 481367, 294853, 292985, 294843, 563878, 323918, 376211, 596909, 60410, 184672, 1236677, 628366, 741685, 1190390, 565766, 491553, 974336, 435001, 893850, 665309, 442231, 514120, 959208, 373373, 741965, 337600, 454181, 284342, 282283, 487346, 76163, 424045, 87518, 75102, 1261395, 909737, 839029];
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
