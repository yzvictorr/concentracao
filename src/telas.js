/* ================= Concentração: telas dos 4 jogos ================= */
const MODES = {
  trunfo: { n: "Super Trunfo", ic: "🃏", tag: "Cartas", d: "Cartas de craques com dados de verdade. Escolha o atributo e leve as cartas de todo mundo." },
  codinome: { n: "Olheiro", ic: "🔎", tag: "Times", d: "Dois times, um olheiro em cada. Dê uma dica de uma palavra e ache os seus nomes no tabuleiro." },
  stop: { n: "Stop da Bola", ic: "✋", tag: "Rapidez", d: "Sorteia uma letra e todo mundo corre: jogador, clube, estádio, técnico, narrador..." },
  quem: { n: "Quem sou eu?", ic: "🕵️", tag: "Adivinhe", d: "Todo mundo vê o craque, menos um. Ele pergunta, a galera responde sim ou não, e ele tenta adivinhar." },
  espiao: { n: "Espião no Estádio", ic: "🥷", tag: "Blefe", d: "Todo mundo sabe onde está, menos o espião. Perguntem uns aos outros, desconfiem de todo mundo e desmascarem o infiltrado." }
};
const DECK_N = { mundo: ["🌍", "Craques do mundo", "Os 260 melhores do planeta"], brasileirao: ["🇧🇷", "Brasileirão", "Só quem joga a Série A"], brasil: ["💛", "Brasileiros", "Brasileiros em qualquer liga"], promessas: ["🌱", "Promessas", "Até 21 anos"], premier: ["🦁", "Premier League", "Só a liga inglesa"], sul: ["🌎", "Sul-Americanos", "Só jogadores da Conmebol"], kings: ["👑", "Kings League", "Ataque, defesa, decisivo, partidas e gols"], copas: ["🏆", "Copas do Mundo", "Gols, jogos e títulos reais em Copas"], varzea: ["🟤", "Várzea", "Barriga, canelada, atraso e resenha"] };
const COD_N = { tudo: ["🎲", "Tudo misturado", "Jogadores, clubes, estádios, lendas e resenha"], br: ["🇧🇷", "Futebol brasileiro", "Só Brasileirão: jogadores, clubes e estádios"], mundo: ["🌍", "Futebol internacional", "Craques, clubes e estádios lá de fora"], lendas: ["👑", "Lendas", "Só os grandes da história"], resenha: ["📣", "Resenha", "Gírias, jogadas e termos do futebol"], kings: ["🟣", "Kings League", "Jogadores, presidentes e times da Kings do mundo todo"], varzea: ["🟤", "Várzea", "Terrão, churrasquinho e juiz ladrão"], copas: ["🏆", "Copas do Mundo", "Heróis, mascotes, bolas e grandes momentos"], anos2000: ["📼", "Anos 2000", "Penta, videogame, Orkut e craques da década"] };
const PACK_N = { varzea: "Várzea", copas: "Copas do Mundo", anos2000: "Anos 2000" };
const TITK = { l: ["🏆", "Liga nacional"], u: ["⭐", "Champions League"], b: ["🏅", "Libertadores"], x: ["🥈", "Liga Europa"], m: ["🌐", "Mundial de Clubes"], w: ["🌍", "Copa do Mundo"], e: ["🇪🇺", "Eurocopa"], a: ["🌎", "Copa América"] };
const TEAM = [{ n: "Vermelho", c: "#ff4d61" }, { n: "Azul", c: "#3fa9f5" }, { n: "Verde", c: "#19c37d" }];
function nTeams() { return (S && S.g && S.g.nT) || (S && S.settings && S.settings.codTeams) || 2; }
function teamIdx() { return Array.from({ length: nTeams() }, (_, k) => k); }
function keyTeamC(k) { return k === 4 ? 2 : k < 2 ? k : null; }
const POSN = { GOL: "Goleiro", ZAG: "Zagueiro", LD: "Lateral-direito", LE: "Lateral-esquerdo", VOL: "Volante", MC: "Meio-campo", MEI: "Meia", PD: "Ponta-direita", PE: "Ponta-esquerda", SA: "Segundo atacante", ATA: "Atacante", DEF: "Defensor" };
function crestImg(cid, cls) { return cid ? `<img class="crimg ${cls || ""}" src="https://tmssl.akamaized.net/images/wappen/head/${cid}.png" alt="" loading="lazy" onerror="this.style.display='none'">` : ""; }
/* fotos dos jogadores: Transfermarkt (craques) e CDN da Kings League (fotos do Kings League Scout) */
const KCDN = "https://kingsleague-cdn.kama.football/account/production/";
function fotoURL(c) { if (typeof FOTOS === "undefined" || !c) return ""; if (c.kings) return FOTOS.k[c.n] ? KCDN + FOTOS.k[c.n] : ""; const ft = c.pid && String(FOTOS.t[c.pid] || ""); if (ft && ft[0] === "=") return "https://img.a.transfermarkt.technology/portrait/big/" + ft.slice(1); return c.pid && FOTOS.t[c.pid] ? `https://img.a.transfermarkt.technology/portrait/big/${c.pid}-${FOTOS.t[c.pid]}${String(FOTOS.t[c.pid]).includes(".") ? "" : ".jpg"}` : ""; }
/* lendas com foto livre do Wikimedia Commons: endereço, recorte do rosto (esquerda, topo e lado, em fração da largura) e crédito */
const WIKI = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";
const FOTO_W = {
  "Neto": ["d/d5/Jos%C3%A9_Ferreira_Neto_01.jpg/500px-Jos%C3%A9_Ferreira_Neto_01.jpg", .15, .06, .56, "Ricardo Stuckert/PR e tales.ebner, CC BY 3.0 BR"],
  "Castilho": ["a/a5/Goalkeeper_Castilho_poses_for_a_photographic_session_at_the_Laranjeiras_stadium%2C_c._1953.jpg/500px-Goalkeeper_Castilho_poses_for_a_photographic_session_at_the_Laranjeiras_stadium%2C_c._1953.jpg", .35, 0, .33, "domínio público"],
  "Barbosa": ["1/16/Vasco45_barbosa.jpg/330px-Vasco45_barbosa.jpg", .46, .06, .52, "acervo do C.R. Vasco da Gama, domínio público"],
  "Obdulio Varela": ["9/9e/Obdulio_varela_uruguay.jpg/330px-Obdulio_varela_uruguay.jpg", .32, .02, .45, "domínio público"]
};
function wordImg(u, w, k, erro) {
  const c = k === "l" && FOTO_W[w]; if (!c) return `<img class="oc-ph ${k === "k" ? "kph" : ""}" src="${u}" alt="" loading="lazy" referrerpolicy="no-referrer" ${erro}>`;
  const pc = v => (v / c[3] * 100).toFixed(1) + "%"; return `<span class="oc-ph rec" title="Foto: ${esc(c[4])}, Wikimedia Commons"><img src="${u}" alt="" loading="lazy" referrerpolicy="no-referrer" style="width:${pc(1)};left:-${pc(c[1])};top:-${pc(c[2])}" ${erro}></span>`;
}
function wordFoto(kind, ref, w) { if (kind === "l" && FOTO_W[w]) return WIKI + FOTO_W[w][0]; if ((kind === "w" || kind === "n" || kind === "l") && FOTO_P[w]) return fotoURL({ pid: FOTO_P[w] }); if (!ref) return ""; return kind === "k" ? fotoURL({ kings: 1, n: ref }) : kind === "j" ? fotoURL({ pid: ref }) : ""; }
// caricatura dos personagens da Várzea (inventados): o nome define o rosto, sempre o mesmo
const CARA = { "Barbosa": { pele: 3, cab: 1, cor: "#1f1712", bar: 0, boca: 0 }, "Castilho": { pele: 1, cab: 1, cor: "#1f1712", bar: 0, boca: 0 }, "Raí": { pele: 1, cab: 1, cor: "#1f1712", bar: 0, boca: 0 }, "Neto": { pele: 0, cab: 1, cor: "#2f1f14", bar: 0, boca: 0 }, "Müller": { pele: 3, cab: 1, cor: "#1f1712", bar: 0, boca: 0 }, "Obdulio Varela": { pele: 2, cab: 1, cor: "#1f1712", bar: 0, boca: 0 }, "Sérgio Ricardo": { pele: 1, cab: 1, bar: 0, boca: 0 }, "Vô Nestor": { cab: 5, gri: 1, bar: 3 }, "Careca da Kombi": { cab: 0 }, "Bigode": { bar: 1 }, "Foguinho": { cab: 1, cor: "#d1541c" }, "Alemão da Oficina": { cor: "#e3b34a", pele: 0 }, "Lourinho da Feira": { cor: "#ecc65a", cab: 4 }, "Seu Osvaldo": { cab: 5, gri: 1, bar: 1 }, "Professor Bimba": { ocu: 1 }, "Doutor Prancheta": { ocu: 1, cab: 5 }, "Muralha de Isopor": { cab: 3 }, "Quase Neymar": { cab: 3, cor: "#e3b34a" }, "Sorriso": { boca: 2 }, "Dentinho do Gás": { boca: 3 }, "Neto Ressaca": { olho: 1, boca: 1 }, "Xerife Dirceu": { bar: 1, ocu: 2 }, "Cabeção": { lar: 7 }, "Pirulito": { lar: -7 } };
function carinha(n, gordo) {
  let h = 7; for (const c of n) h = (h * 33 + c.charCodeAt(0)) >>> 0; const o = CARA[n] || {}, r = (k, m) => (h >>> k) % m, v = (k, d) => o[k] != null ? o[k] : d;
  const pele = ["#f0c6a0", "#dba277", "#b97a4c", "#8d5631", "#643a20"][v("pele", r(2, 5))], cor = o.gri ? "#c9c6bf" : o.cor || ["#1f1712", "#2f1f14", "#51331b"][r(5, 3)], cab = v("cab", r(7, 6)), bar = v("bar", [0, 1, 2, 0, 3][r(10, 5)]), ocu = v("ocu", 0), boca = v("boca", r(13, 3)), olho = v("olho", 0);
  const w = 22 + Math.max(-4, Math.min(7, (gordo - 50) / 7)) + (o.lar || 0) * .6, L = 50 - w, R = 50 + w;
  const hair = ["", `<path d="M${L - 1} 44Q${L - 3} 18 50 17Q${R + 3} 18 ${R + 1} 44Q${R - 5} 31 50 30Q${L + 5} 31 ${L - 1} 44Z"/>`, [0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${L + i * w / 3}" cy="${30 - Math.sin(i / 6 * Math.PI) * 9}" r="8.5"/>`).join(""), `<path d="M42 32Q40 12 50 9Q60 12 58 32Q50 28 42 32Z"/>`, `<path d="M${L - 3} 66Q${L - 6} 17 50 17Q${R + 6} 17 ${R + 3} 66L${R - 3} 60Q${R + 1} 36 60 31Q50 37 38 31Q${L - 1} 38 ${L + 3} 60Z"/>`, `<path d="M${L - 2} 53Q${L - 4} 38 ${L + 3} 35L${L + 4} 50ZM${R + 2} 53Q${R + 4} 38 ${R - 3} 35L${R - 4} 50Z"/>`][cab];
  const eye = x => olho ? `<path d="M${x - 5} 49Q${x} 53 ${x + 5} 49" stroke="#17120e" stroke-width="2.2" fill="none"/><path d="M${x - 4} 56Q${x} 59 ${x + 4} 56" stroke="#5a3a4a" stroke-width="1.6" fill="none" opacity=".6"/>` : `<ellipse cx="${x}" cy="49" rx="4.6" ry="4.2" fill="#fff"/><circle cx="${x + (r(16, 3) - 1)}" cy="49.6" r="2.3" fill="#17120e"/>`;
  return `<svg class="cara" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#d9b06f"/><path d="M0 74H100V100H0Z" fill="#a8642f"/><path d="M0 73H100" stroke="#fff6e0" stroke-width="2"/>
    <path d="M${L - 12} 100Q${L - 10} 84 40 82H60Q${R + 10} 84 ${R + 12} 100Z" fill="var(--ca)"/><path d="M41 82Q50 91 59 82L62 83Q50 97 38 83Z" fill="var(--cb)"/><path d="M42 70H58V83Q50 89 42 83Z" fill="${pele}"/><path d="M42 74Q50 82 58 74V79Q50 85 42 79Z" fill="#000" opacity=".16"/>
    <circle cx="${L}" cy="51" r="5.5" fill="${pele}"/><circle cx="${R}" cy="51" r="5.5" fill="${pele}"/><path d="M${L} 46Q${L} 21 50 21Q${R} 21 ${R} 46V54Q${R - 1} 77 50 78Q${L + 1} 77 ${L} 54Z" fill="${pele}"/>
    ${bar === 3 ? `<path d="M${L} 53Q${L + 1} 80 50 82Q${R - 1} 80 ${R} 53Q${R - 5} 62 60 60Q50 57 40 60Q${L + 5} 62 ${L} 53Z" fill="${cor}"/>` : bar === 2 ? `<path d="M43 71Q50 68 57 71Q56 80 50 80Q44 80 43 71Z" fill="${cor}"/>` : ""}
    <g fill="${cor}">${hair}</g>${eye(41)}${eye(59)}<path d="M35 ${42 - r(18, 3)}L46 ${42 + r(20, 3)}M54 ${42 + r(20, 3)}L65 ${42 - r(18, 3)}" stroke="${o.gri ? "#a9a59c" : "#1f1712"}" stroke-width="3" stroke-linecap="round"/>
    <path d="M50 49Q${54 + r(22, 4)} 58 50 59Q46 59 46 57" stroke="#000" stroke-opacity=".35" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    ${[`<path d="M42 67Q50 72 58 67" stroke="#6b2a22" stroke-width="2.6" fill="none" stroke-linecap="round"/>`, `<path d="M43 69Q50 65 57 69" stroke="#6b2a22" stroke-width="2.6" fill="none" stroke-linecap="round"/>`, `<path d="M39 64H61Q59 74 50 74Q41 74 39 64Z" fill="#fff" stroke="#6b2a22" stroke-width="2"/>`, `<path d="M41 64H59Q58 73 50 73Q42 73 41 64Z" fill="#5a1d18"/><rect x="47" y="64" width="6" height="5" fill="#fff"/>`][boca]}
    ${bar === 1 ? `<path d="M37 65Q43 58 50 61Q57 58 63 65Q56 65 50 64Q44 65 37 65Z" fill="${cor}"/>` : ""}
    ${ocu ? `<g fill="${ocu === 2 ? "#17120e" : "rgba(255,255,255,.25)"}" stroke="#17120e" stroke-width="2.2"><circle cx="41" cy="49" r="7.5"/><circle cx="59" cy="49" r="7.5"/><path d="M48.500 49H51.500" /></g>` : ""}</svg>`;
}
const PHFAIL = `onerror="var a=this.closest('[data-ph]');if(a)a.classList.remove('has-ph');this.remove()"`;
function flagImg(nat, cls) { const c = (FLAG[nat] || "").toLowerCase(); return c ? `<img class="flg ${cls || ""}" src="https://flagcdn.com/w40/${c}.png" alt="${esc(nat)}" title="${esc(nat)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('b'),{className:'flgt',textContent:'${esc(c.slice(-2).toUpperCase())}'}))">` : ""; }
function valTxt(v) { return v >= 1 ? "€ " + String(Math.round(v * 10) / 10).replace(".", ",") + " mi" : "€ " + Math.round(v * 1000) + " mil"; }
function attrTxt(c, a) { return a === "h" ? (c.h ? String((c.h / 100).toFixed(2)).replace(".", ",") + " m" : "—") : a === "val" ? valTxt(c.val) : a === "age" ? c.age + " anos" : a === "cm" ? c.cm.toFixed(2).replace(".", ",") : a === "va" ? c.va + " min" : (c[a] == null ? 0 : c[a]); }
function attrBar(c, a) { const ref = { h: [160, 205], pj: [0, 800], ovr: [60, 94], pot: [65, 96], val: [0, 200], tit: [0, 25], intl: [0, 10], age: [16, 40], at: [40, 96], df: [30, 96], g: [0, 110], a: [0, 60], pk: [20, 98], dec: [55, 98], pm: [0, 60], cg: [0, 22], cj: [0, 34], cm: [0, 2.4], cc: [0, 6], ct: [0, 3], vc: [0, 100], vb: [0, 100], vr: [0, 100], vf: [0, 100], va: [0, 60], vg: [0, 1000] }[a] || [0, 100]; return Math.max(6, Math.min(100, ((c[a] || 0) - ref[0]) / (ref[1] - ref[0]) * 100)); }
function initials(n) { const p = String(n || "").replace(/['"]/g, "").split(" ").filter(Boolean); if (!p.length) return ""; return (p.length > 1 ? p[0][0] + p[p.length - 1][0] : p[0].slice(0, 2)).toUpperCase(); }
// padrão de camisa de cada clube: [tipo, cor1, cor2, cor3]
// v = listras verticais, h = listras horizontais, s = faixa diagonal, c = faixa central vertical, b = faixa horizontal no peito,
// m = mangas de outra cor, x = metades, p = lisa
const KITS = {
  "Barcelona": ["v", "#a50044", "#004d98"], "Juventus": ["v", "#ffffff", "#111111"], "Inter de Milão": ["v", "#0a4aa6", "#111111"], "Milan": ["v", "#d0101b", "#111111"],
  "Atlético de Madrid": ["v", "#d0101b", "#ffffff", "#1b2a6b"], "Newcastle United": ["v", "#111111", "#ffffff"], "Athletic Bilbao": ["v", "#d0101b", "#ffffff"], "Botafogo": ["v", "#111111", "#ffffff"],
  "Atlético-MG": ["v", "#111111", "#ffffff"], "Grêmio": ["v", "#0d80bf", "#111111", "#ffffff"], "Athletico-PR": ["v", "#c8102e", "#111111"], "Fluminense": ["v", "#8a1538", "#00613c", "#ffffff"],
  "Porto": ["v", "#1d4fa8", "#ffffff"], "Rosario Central": ["v", "#0a3a8f", "#f7d117"], "Club Estudiantes de La Plata": ["v", "#d0101b", "#ffffff"], "Brentford": ["v", "#d0101b", "#ffffff", "#111111"],
  "Sunderland": ["v", "#d0101b", "#ffffff"], "Club Brugge": ["v", "#0a3a8f", "#111111"], "Olympiacos Pireu": ["v", "#d0101b", "#ffffff"], "Bournemouth": ["v", "#d0101b", "#111111"],
  "Stoke City": ["v", "#d0101b", "#ffffff"], "Crystal Palace": ["v", "#1b458f", "#c4122e"], "Vélez Sarsfield": ["c", "#ffffff", "#1d4fa8"], "Belgrano": ["p", "#5ab4e5", "#ffffff"],
  "Flamengo": ["h", "#c8102e", "#111111"], "Sport": ["h", "#d71920", "#111111"], "Vitória": ["h", "#cc1010", "#111111"], "Celtic": ["h", "#0b8a3c", "#ffffff"], "Sporting CP": ["h", "#0b7a3c", "#ffffff"],
  "Fortaleza": ["h", "#d0101b", "#0b3d91", "#ffffff"], "Bahia": ["b", "#ffffff", "#0055a4", "#e30613"], "São Paulo": ["b", "#ffffff", "#e30613", "#111111"], "Vasco": ["s", "#111111", "#ffffff"],
  "River Plate": ["s", "#ffffff", "#d0101b"], "Boca Juniors": ["b", "#0a2a6b", "#f7c600"], "Paris Saint-Germain": ["c", "#0a1d4a", "#d0101b", "#ffffff"], "Ajax": ["c", "#ffffff", "#c8102e"],
  "Arsenal": ["m", "#ef0107", "#ffffff"], "Racing Club": ["v", "#5ab4e5", "#ffffff"], "Lanús": ["p", "#7a0019", "#ffffff"], "Talleres": ["v", "#0a2a6b", "#ffffff"],
  "Real Madrid": ["p", "#ffffff", "#e8c400"], "Manchester City": ["p", "#6cabdd", "#ffffff"], "Liverpool": ["p", "#c8102e", "#ffffff"], "Bayern Munique": ["p", "#dc052d", "#ffffff"],
  "Tottenham Hotspur": ["p", "#ffffff", "#132257"], "Palmeiras": ["p", "#006437", "#ffffff"], "Manchester United": ["p", "#da291c", "#ffffff"], "Borussia Dortmund": ["p", "#fde100", "#111111"],
  "Chelsea": ["p", "#034694", "#ffffff"], "Cruzeiro": ["p", "#0033a0", "#ffffff"], "Santos": ["p", "#ffffff", "#111111"], "Aston Villa": ["m", "#7a003c", "#95bfe5"], "Corinthians": ["p", "#ffffff", "#111111"],
  "Roma": ["p", "#8e1f2f", "#f0bc42"], "Leipzig": ["p", "#ffffff", "#dd0741"], "Bayer 04 Leverkusen": ["p", "#e32221", "#111111"], "Al-Nassr": ["p", "#f7d117", "#0a2a8f"], "Napoli": ["p", "#12a0d7", "#ffffff"],
  "Nottingham Forest": ["p", "#dd0000", "#ffffff"], "Internacional": ["p", "#e30613", "#ffffff"], "Al-Hilal SFC": ["p", "#0a4aa6", "#ffffff"], "Como 1907": ["p", "#1f4ea1", "#ffffff"],
  "Everton": ["p", "#003399", "#ffffff"], "Stuttgart": ["b", "#ffffff", "#e32219"], "Fenerbahce": ["v", "#0a2a6b", "#f7d117"], "Brighton & Hove Albion": ["v", "#0057b8", "#ffffff"],
  "ACF Fiorentina": ["p", "#4b2e83", "#ffffff"], "Leeds United": ["p", "#ffffff", "#1d428a"], "Galatasaray": ["x", "#a90432", "#fdb912"], "Benfica": ["p", "#e30613", "#ffffff"], "Real Betis Balompié": ["v", "#00954c", "#ffffff"],
  "Bragantino": ["p", "#ffffff", "#d0101b"], "Fulham": ["p", "#ffffff", "#111111"], "Inter Miami": ["p", "#f7b5cd", "#111111"], "Atalanta BC": ["v", "#1e71b8", "#111111"], "Real Sociedad": ["v", "#0067b1", "#ffffff"],
  "Villarreal": ["p", "#ffe667", "#005187"], "SG Eintracht Frankfurt": ["p", "#111111", "#e1000f"], "Besiktas JK": ["v", "#111111", "#ffffff"], "Coritiba": ["b", "#ffffff", "#00543a"], "Olympique Lyon": ["b", "#ffffff", "#1d4fa8", "#d0101b"],
  "Monaco": ["x", "#d0101b", "#ffffff"], "Eindhoven": ["v", "#d0101b", "#ffffff"], "West Ham United": ["m", "#7a263a", "#1bb1e7"], "Lazio": ["p", "#87d8f7", "#ffffff"], "Olympique Marselha": ["p", "#ffffff", "#2faee0"],
  "Mirassol": ["p", "#f7d117", "#008d36"], "Avaí": ["v", "#0a4aa6", "#ffffff"], "Juventude": ["v", "#00843d", "#ffffff"], "Ceará": ["v", "#111111", "#ffffff"], "Goiás": ["p", "#006437", "#ffffff"],
  "Vila Nova": ["p", "#d0101b", "#ffffff"], "Criciúma": ["v", "#f7d117", "#111111"], "Chapecoense": ["p", "#00843d", "#ffffff"], "Remo": ["p", "#0b0340", "#ffffff"], "América-MG": ["p", "#006437", "#111111"],
  "Atlético-GO": ["v", "#d0101b", "#111111"], "Cuiabá": ["p", "#f7d117", "#008d36"], "Ponte Preta": ["s", "#ffffff", "#111111"], "Náutico": ["v", "#d0101b", "#ffffff"], "Furia Novorizontino": ["v", "#f7d117", "#111111"], "Novorizontino": ["v", "#f7d117", "#111111"],
  "Operário": ["v", "#111111", "#ffffff"], "Londrina": ["p", "#5ab4e5", "#ffffff"], "CRB": ["h", "#d0101b", "#ffffff"], "Botafogo-SP": ["v", "#d0101b", "#111111", "#ffffff"]
};
function jersey(ca, cb, txt, num, club) {
  const k = Array.isArray(club) ? club : club && KITS[club], pat = k ? k[0] : "p", c1 = k ? k[1] : ca, c2 = k ? k[2] : cb, c3 = k && k[3] ? k[3] : c2;
  const id = "j" + (jersey.n = (jersey.n || 0) + 1);
  const SH = "M30 12 L42 8 Q50 16 58 8 L70 12 L92 26 L82 44 L72 38 L72 92 L28 92 L28 38 L18 44 L8 26 Z";
  let deco = "";
  if (pat === "v") { const n = c3 !== c2 ? 3 : 2, w = 100 / 9; for (let i = 0; i < 9; i++) if (i % 2) deco += `<rect x="${i * w}" y="0" width="${w}" height="100" fill="${n === 3 && i % 4 === 3 ? c3 : c2}"/>`; }
  if (pat === "h") { for (let i = 0; i < 8; i++) if (i % 2) deco += `<rect x="0" y="${8 + i * 11}" width="100" height="11" fill="${c3 !== c2 && i % 4 === 3 ? c3 : c2}"/>`; }
  if (pat === "s") deco = `<path d="M18 20 L34 8 L86 92 L70 92 Z" fill="${c2}"/>`;
  if (pat === "c") deco = `<rect x="40" y="0" width="20" height="100" fill="${c2}"/>${c3 !== c2 ? `<rect x="37" y="0" width="3" height="100" fill="${c3}"/><rect x="60" y="0" width="3" height="100" fill="${c3}"/>` : ""}`;
  if (pat === "b") deco = c3 !== c2 ? `<rect x="0" y="40" width="100" height="7" fill="${c2}"/><rect x="0" y="47" width="100" height="5" fill="#ffffff"/><rect x="0" y="52" width="100" height="7" fill="${c3}"/>` : `<rect x="0" y="40" width="100" height="16" fill="${c2}"/>`;
  if (pat === "m") deco = `<path d="M70 12 L92 26 L82 44 L72 38 Z M30 12 L8 26 L18 44 L28 38 Z" fill="${c2}"/>`;
  if (pat === "x") deco = `<rect x="50" y="0" width="50" height="100" fill="${c2}"/>`;
  if (pat === "p" && !k) deco = `<path d="M28 50 H72 V58 H28Z" fill="${c2}" opacity=".9"/>`;
  const trim = pat === "p" ? c2 : "#ffffff", numCol = pat === "p" ? c2 : (["v", "h", "x"].includes(pat) ? "#ffffff" : c2);
  return `<svg class="jsy" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="c${id}"><path d="${SH}"/></clipPath><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient></defs>
    <path d="${SH}" fill="${c1}"/><g clip-path="url(#c${id})">${deco}</g>
    <path d="M44 8 Q50 16 56 8 L58 9 Q50 22 42 9Z" fill="${trim}"/>
    <path d="${SH}" fill="url(#g${id})" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>
    <text x="50" y="${num ? 82 : 80}" text-anchor="middle" font-family="Big Shoulders Display, Archivo, sans-serif" font-weight="900" font-size="${num ? 22 : 20}" fill="${numCol}" stroke="rgba(0,0,0,.55)" stroke-width="1">${esc(num || initials(txt))}</text></svg>`;
}
function kingsBadge(team) { const c = KINGS_TEAMS[team] || ["#7b2cff", "#111"]; return `<span class="kbadge" style="--a:${c[0]};--b:${c[1]}">${esc(initials(team.replace(/ FC| SC/g, "")))}</span>`; }
function shelf(ts) { const L = []; String(ts || "").replace(/([a-z])(\d+)/g, (m, k, n) => { if (TITK[k]) L.push(`<span title="${TITK[k][1]}">${TITK[k][0]}<b>${n}</b></span>`); }); return L.length ? `<div class="shelf">${L.join("")}</div>` : `<div class="shelf none">Sem títulos ainda</div>`; }
function cardHTML(c, o) {
  o = o || {};
  if (o.back) return `<div class="tc4 back ${o.cls || ""}" style="${o.style || ""}"><div class="tback">${LOGO}<span>CONCENTRAÇÃO</span></div></div>`;
  const tier = c.pk ? "pk-" + c.pk + (c.st ? " stp2" : "") : c.st ? "stc" : c.kings ? "kings" : c.ovr >= 86 ? "gold" : c.ovr >= 78 ? "silver" : "bronze";
  const attrs = (S && S.g && S.g.attrs) || (c.kings ? [["ovr", "Overall"], ["at", "Ataque"], ["df", "Defesa"], ["dec", "Decisivo"], ["pm", "Partidas"], ["g", "Gols"], ["h", "Altura"]] : [["ovr", "Overall"], ["pot", "Potencial"], ["val", "Valor de mercado"], ["tit", "Títulos"], ["intl", "Títulos internacionais"], ["age", "Experiência"]]);
  const shown = o.only ? attrs.filter(a => a[0] === o.only) : attrs;
  const ca = c.ca || "#2a3a5a", cb = c.cb || "#fff";
  return `<div class="tc4 ${tier} ${o.win ? "win" : ""} ${o.lose ? "lose" : ""} ${o.only ? "compact" : ""} ${o.cls || ""}" style="--ca:${ca};--cb:${cb};${o.style || ""}">${["gold", "kings", "stc"].includes(tier) || (c.pk && c.st) ? `<i class="holo"></i>` : ""}
    <div class="tc-top"><div class="tc-ovr">${c.pk === "copas" ? `<b class="num">${c.cg}</b><span>gols</span>` : c.pk === "varzea" ? `<b class="num">${c.vc}</b><span>canela</span>` : `<b class="num">${c.ovr}</b><span>${esc(c.pos)}</span>`}</div>
      ${(() => { const u = fotoURL(c), js = jersey(ca, cb, c.n, "", c.kings ? null : c.kit || c.club); if (c.pk === "varzea") return `<div class="tc-art has-ph"><div class="tc-ph">${carinha(c.n, c.vb)}</div><span class="tc-js">${js}</span></div>`; return u ? `<div class="tc-art has-ph ${c.kings ? "kph" : "tph"}" data-ph><div class="tc-ph"><img src="${u}" alt="" loading="lazy" referrerpolicy="no-referrer" ${PHFAIL}></div><span class="tc-js">${js}</span></div>` : `<div class="tc-art">${js}</div>`; })()}
      <div class="tc-ids">${c.kings ? kingsBadge(c.club) : c.pk === "varzea" ? `<span class="vzb" style="--a:${ca};--b:${cb}">${esc(initials(c.club))}</span>` : crestImg(c.cid, "lg")}${flagImg(c.nat)}<span class="code">${esc(c.code || "")}</span></div></div>
    ${c.st ? `<div class="stlab">★ SUPER TRUNFO ★</div>` : ""}
    <div class="tc-name">${esc(c.n)}</div>
    <div class="tc-club">${c.pk === "copas" ? esc(c.nat) : esc(c.club)}${c.liga ? ` · <span>${esc(c.liga)}</span>` : c.kings ? " · <span>Kings League</span>" : ""}</div>
    ${o.only ? "" : c.pk === "copas" ? `<div class="tc-meta"><span>${esc(c.club)}</span></div><div class="pkstars">${c.ct ? `${"★".repeat(c.ct)} <small>${c.ct === 1 ? "campeão do mundo" : c.ct + " vezes campeão"}</small>` : `<small>Nunca levantou a taça</small>`}</div>` : c.pk === "varzea" ? `<div class="tc-meta"><span>${esc(c.pos)}</span><span>Federado no grupo do WhatsApp</span></div>` : `<div class="tc-meta"><span>${esc(POSN[c.pos] || c.pos)}</span><span>${c.age ? c.age + " anos" : "—"}</span><span>${c.pe === "e" ? "Canhoto" : c.pe === "a" ? "Ambidestro" : c.pe === "d" ? "Destro" : c.pe === "c" ? "Canhoto" : "—"}</span>${c.h ? `<span>${(c.h / 100).toFixed(2).replace(".", ",")} m</span>` : ""}<span>${esc(c.nat)}</span></div>
    ${c.kings ? `<div class="shelf">${(c.tags || []).map(x => `<span class="kt">${esc(x)}</span>`).join("") || "<span>Kings League</span>"}</div>` : shelf(c.ts)}`}
    <div class="tattrs">${shown.map(([a, lab]) => `<button class="tat ${o.pick ? "pick" : ""} ${o.attr === a ? "on" : ""}" ${o.pick ? `data-a="attr" data-v="${a}"` : "disabled"}><span class="tl">${lab}</span><i class="tb"><i style="width:${attrBar(c, a)}%"></i></i><b class="num">${attrTxt(c, a)}</b></button>`).join("")}</div>
    ${c.st && !o.only ? `<div class="stnote">Ganha de todas, menos das cartas com "A" no código</div>` : ""}
  </div>`;
}

/* ---------- moldura ---------- */
function topBar() {
  const mob = isMobile();
  const code = S ? `<span class="chip">${mob ? "" : "Sala "}<b>${codeTxt(S.code)}</b>${mob ? "" : `<button class="btn sm ghost icb" data-a="copy">${ic("link")} Link</button>`}</span>` : "";
  const mode = S && S.phase !== "lobby" && S.g ? `<span class="chip mchip">${MODES[S.g.kind].ic} ${mob ? "" : MODES[S.g.kind].n}</span>` : "";
  return `<header class="top"><div class="wrap"><div class="brand" data-a="home">${LOGO}${S && mob ? "" : `<span class="bname">Concentração</span>`}</div>${centralBt()}${code}${mode}<span class="spacer"></span>
    ${thmBtn()}<button class="btn sm ghost icb ${UI.streamer ? "on" : ""}" data-a="streamer" title="Modo streamer (esconde o código da sala)">${ico(UI.streamer ? "olhox" : "olho")}</button><button class="btn sm ghost icb" data-a="mute">${ic(UI.mute ? "mute" : "sound")}</button><button class="btn sm ghost icb" data-a="rules">${ic("help")}${mob ? "" : " Regras"}</button>
    ${S ? `<button class="btn sm ${UI.leaveAsk ? "red" : "ghost"} icb" data-a="leave">${ic("exit")}${UI.leaveAsk ? " Sair mesmo?" : mob ? "" : " Sair"}</button>` : ""}</div></header>`;
}
function room() {
  const spect = !me() ? `<div class="flash" style="margin-top:14px">👀 ${S.phase === "lobby" ? "Entrando na sala..." : "A partida já começou: você está assistindo."}</div>` : "";
  if (S.phase === "lobby") return spect + lobbyView();
  if (S.phase === "final") return spect + finalView();
  const v = S.g.kind === "trunfo" ? trunfoView() : S.g.kind === "codinome" ? codView() : S.g.kind === "quem" ? quemView() : S.g.kind === "espiao" ? espView() : stopView();
  const host = isHost() ? `<div class="row"><button class="btn sm ghost" data-a="endgame">${UI.endAsk ? "Encerrar mesmo?" : "Encerrar partida"}</button></div>` : "";
  const stepKey = S.g.kind + S.g.round + S.g.step; if (UI.mtKey !== stepKey) { if (UI.mtKey && UI.mt === "placar") UI.mt = "jogo"; UI.mtKey = stepKey; }
  const mt = UI.mt || "jogo", unread = chatUnread();
  const nav = `<nav class="bnav">${[["jogo", "Jogo", S.g.kind === "stop" ? "relogio" : S.g.kind === "codinome" ? "alvo" : "cartas"], ["placar", "Placar", "taca"], ["chat", "Resenha", "balao"]].map(([k, n, i]) => `<button class="${mt === k ? "on" : ""}" data-a="mt" data-k="${k}">${ico(i)}<span>${n}</span>${k === "chat" && unread && mt !== "chat" ? `<em class="nb">${unread}</em>` : ""}</button>`).join("")}</nav>`;
  return spect + `<div class="gside g-${S.g.kind} mt-${mt}"><div class="col gmain">${v}</div><aside class="col">${sidePanel()}<div class="mt-placar">${host}</div></aside></div>` + nav;
}
function sidePanel() {
  const G = S.g;
  let score = "";
  if (G.kind === "codinome") score = teamIdx().map(tm => `<div class="card col teamcard ${G.out && G.out[tm] ? "tout" : ""}" style="--c:${TEAM[tm].c}"><div class="row"><span class="tjs">${jersey(TEAM[tm].c, "#fff", "", String(tm + 1))}</span><h3>Time ${TEAM[tm].n}</h3><span class="spacer"></span>${G.out && G.out[tm] ? `<span class="pill bad">fora</span>` : `<div class="left"><b class="num">${G.left[tm]}</b><small>faltam</small></div>`}</div><div class="people">${S.players.filter(p => p.team === tm).map(p => `<div>${tag(p.pid)}${p.cap ? `<span class="pill">🔎 olheiro</span>` : ""}</div>`).join("")}</div></div>`).join("");
  else { const rk = S.players.slice().sort((a, b) => (G.kind === "trunfo" ? (G.counts[b.pid] || 0) - (G.counts[a.pid] || 0) : b.pts - a.pts)); score = `<div class="card col"><h3>${G.kind === "trunfo" ? "Cartas na mão" : "Placar"}</h3><div class="board">${rk.map((p, i) => `<div class="${p.pid === MYPID ? "mine" : ""} ${online(p.pid) ? "" : "off"}"><span class="pos num">${i + 1}</span>${tag(p.pid)}<span class="spacer"></span><b class="num">${G.kind === "trunfo" ? (G.counts[p.pid] || 0) : p.pts}</b></div>`).join("")}</div>${G.kind === "trunfo" && G.potN ? `<span class="small muted">Monte: ${G.potN} ${G.potN === 1 ? "carta" : "cartas"}</span>` : ""}</div>`; }
  return `<div class="mt-placar col">${score}</div><div class="mt-chat col">${chatBox()}</div>`;
}

/* ---------- início ---------- */
function posterArt(k) {
  if (k === "trunfo") { const L = [CRAQUES[0], CRAQUES[2], CRAQUES[4]]; return `<div class="pa-cards">${L.map((c, i) => `<div class="pa-c c${i} ${fotoURL({ pid: c[16] }) ? "has-ph" : ""}" data-ph style="--ca:${c[14]};--cb:${c[15]}"><b class="num">${c[6]}</b>${fotoURL({ pid: c[16] }) ? `<img class="paph" src="${fotoURL({ pid: c[16] })}" alt="" loading="lazy" referrerpolicy="no-referrer" ${PHFAIL}>` : ""}${jersey(c[14], c[15], c[0], "", c[1])}<span>${esc(c[0].split(" ").slice(-1)[0])}</span></div>`).join("")}</div>`; }
  if (k === "codinome") { const cols = ["r", "b", "n", "r", "x", "b", "n", "r", "b", "n", "b", "r", "n", "b", "r"]; return `<div class="pa-board">${cols.map((c, i) => `<i class="${c}" style="animation-delay:${i * 0.12}s"></i>`).join("")}<span class="pa-lupa">🔎</span></div>`; }
  if (k === "quem") return `<div class="pa-quem"><div class="pq-card"><span>?</span></div><ol><li>🇧🇷 Brasil</li><li>⚽ Atacante, canhoto</li><li>🏟️ Joga na Premier</li><li class="dim">…</li></ol></div>`;
  if (k === "espiao") return `<div class="pa-esp"><div class="pe-loc"><span class="pe-ic">${ico("estadio")}</span><b>Final da Libertadores</b><small>Seu papel: Gandula</small></div><div class="pe-spy"><span>${ico("olho")}</span><b>ESPIÃO</b></div></div>`;
  return `<div class="pa-stop"><div class="led"><b>M</b></div><div class="pa-ans"><span>⚽ Messi</span><span>🏟️ Maracanã</span><span>🛡️ Milan</span><span class="ok">+15</span></div></div>`;
}
function inviteView() {
  return `<section class="invwrap"><div class="card col play invcard" id="jogar"><span class="kick">Você foi convidado</span><h2>Sala <b class="num">${codeTxt(UI.invite)}</b></h2><label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off" enterkeyhint="go"></label><div class="f">Sua camisa${kitPicker(store("ar_av"), UI.name)}</div><input type="hidden" id="code" value="${esc(UI.invite)}"><button class="btn gold big" data-a="join">Entrar na sala</button><div class="err">${esc(UI.err)}</div><button class="btn sm ghost" data-a="noinv">Ver o jogo ou criar outra sala</button></div></section>`;
}
// cartão de criar/entrar na sala, usado pela página inicial
function playCard() {
  return `<div class="card col play" id="jogar">
    <div class="row"><span class="pi">${ico("casa")}</span><div><h3>Entrar na concentração</h3><span class="muted small">Crie uma sala, mande o link e escolham o jogo lá dentro.</span></div></div>
    <div class="grid2"><label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off"></label>
    <div class="f">Sua camisa${kitPicker(store("ar_av"), UI.name)}</div></div>
    ${window.CG_SERVER ? `<div class="row"><button class="btn gold big" data-a="create">Criar sala</button><span class="muted small">ou</span><input type="${UI.streamer ? "password" : "text"}" id="code" maxlength="4" placeholder="Código" value="${esc(UI.invite)}" style="max-width:130px;text-transform:uppercase" autocomplete="off"><button class="btn big" data-a="join">Entrar</button></div>
    ${rooms().length ? `<div class="row"><span class="small muted">Voltar para:</span>${rooms().slice(0, 3).map(r => `<button class="btn sm" data-a="rejoin" data-k="${esc(r.code)}">Sala ${codeTxt(r.code)}</button>`).join("")}</div>` : ""}`
    : `<div class="warn">O servidor das salas ainda não foi configurado nesta versão (arquivo <b>config.js</b>).</div>`}
    <div class="err">${esc(UI.err)}</div></div>`;
}
function homeView() {
  if (UI.invite && !NET.code) return inviteView();
  const M = Object.entries(MODES), n = M.length;
  return `<section class="hm hm-cc"><div class="hmfelt"><h1 class="hlogo" aria-label="Concentração">${MARCA}</h1>
      <p>Véspera de jogo, todo mundo no hotel e ninguém com sono. Mandem o link no grupo e escolham uma carta da mesa.</p>
      <div class="hmdeal">${M.map(([k, m], i) => `<article class="hmdc p-${k}" style="--i:${i};--r:${((i - (n - 1) / 2) * 2.6).toFixed(1)}deg;--y:${Math.round(Math.abs(i - (n - 1) / 2) ** 2 * 5)}px"><div class="p-art" aria-hidden="true">${posterArt(k)}</div><h2>${m.n}</h2><p>${m.d}</p></article>`).join("")}</div></div>
    <div class="hmkeyrow">${playCard()}<div class="howto"><h2>Uma sala, a noite toda</h2><p>O anfitrião escolhe o jogo lá dentro. Quando a partida acaba, vocês voltam para a mesma sala e puxam outra carta, sem mandar link de novo.</p><div class="row hbt"><button class="btn" data-a="rules">Regras de cada jogo</button></div></div></div></section>`;
}

/* ---------- sala de espera ---------- */
function deckSample(deck) {
  if (deck === "kings") return KINGS.slice(0, 3).map(k => ({ n: k[0], kings: 1, ovr: k[3], ca: (KINGS_TEAMS[k[1]] || ["#7b2cff"])[0], cb: "#fff" }));
  if (deck === "copas") return ["Pelé", "Diego Maradona", "Ronaldo"].map(n => COPAS_C.find(c => c[0] === n)).filter(Boolean).map(c => ({ n: c[0], pid: c[8], ovr: c[2], ca: COPAS_KIT[c[1]][1], cb: COPAS_KIT[c[1]][2], kit: COPAS_KIT[c[1]] }));
  if (deck === "varzea") return ["Zé Canela", "Gordo Leve", "Mão de Alface"].map(n => VARZEA_C.find(c => c[0] === n)).filter(Boolean).map(c => ({ n: c[0], cara: carinha(c[0], c[4]), ovr: c[3], ca: VARZEA_KIT[c[2]][1], cb: VARZEA_KIT[c[2]][2], kit: VARZEA_KIT[c[2]] }));
  const f = { brasileirao: c => /Série A/.test(c[13]), brasil: c => c[5] === "Brasil", promessas: c => c[4] <= 21, premier: c => c[13] === "Premier League", sul: c => ["Brasil", "Argentina", "Uruguai", "Colômbia"].includes(c[5]) }[deck] || (() => true);
  return CRAQUES.filter(f).slice(0, 3).map(c => ({ n: c[0], pid: c[16], ovr: c[6], ca: c[14], cb: c[15], cid: c[2], club: c[1] }));
}
function lobbyView() {
  const st = S.settings, h = isHost(), dis = !h, m = st.mode;
  let opts = "";
  if (m === "trunfo") opts = `<label class="f">Baralho</label><div class="decks7">${Object.entries(DECK_N).map(([k, d]) => `<button class="dk7 dk-${k} ${st.deck === k ? "on" : ""}" data-a="set" data-k="deck" data-v="${k}" ${dis ? "disabled" : ""}><div class="dk7a">${deckSample(k).map((c, i) => `<i style="--ca:${c.ca};--cb:${c.cb};--i:${i}" ${fotoURL(c) ? `class="has-ph" data-ph` : ""}>${fotoURL(c) ? `<img class="dkph ${c.kings ? "kph" : ""}" src="${fotoURL(c)}" alt="" loading="lazy" referrerpolicy="no-referrer" ${PHFAIL}>` : ""}${c.cara || jersey(c.ca, c.cb, c.n, "", c.kit || c.club)}<b class="num">${c.ovr}</b></i>`).join("")}</div><b>${d[0]} ${d[1]}</b><small>${d[2]}</small></button>`).join("")}</div>
    <div class="grid2"><label class="f">Cartas no baralho${seg("size", st.size, [[24, "24"], [32, "32"], [40, "40"]], dis)}</label><label class="f">Tempo para escolher${seg("tPick", st.tPick, [[15, "15s"], [20, "20s"], [30, "30s"], [0, "Livre"]], dis)}</label>
    <label class="f">Limite de rodadas${seg("maxRounds", st.maxRounds, [[25, "25"], [40, "40"], [60, "60"], [0, "Sem limite"]], dis)}</label></div>`;
  if (m === "codinome") opts = `<label class="f">Modo do tabuleiro</label><div class="decks7 cm">${Object.entries(COD_N).map(([k, d]) => `<button class="dk7 dk-${k} ${st.codMode === k ? "on" : ""}" data-a="set" data-k="codMode" data-v="${k}" ${dis ? "disabled" : ""}><b>${d[0]} ${d[1]}</b><small>${d[2]}</small></button>`).join("")}</div>
    <div class="grid2"><label class="f">Tempo do olheiro${seg("tClue", st.tClue, [[60, "1 min"], [120, "2 min"], [180, "3 min"], [0, "Livre"]], dis)}</label><label class="f">Tempo para chutar${seg("tGuess", st.tGuess, [[60, "1 min"], [120, "2 min"], [180, "3 min"], [0, "Livre"]], dis)}</label></div>
    <label class="f">Times${seg("codTeams", st.codTeams || 2, [[2, "2 times"], [3, "3 times"]], dis)}<span class="small muted">${(st.codTeams || 2) === 3 ? "Três times disputam o mesmo tabuleiro. Quem achar o gol contra está fora; os outros seguem." : "O clássico: Vermelho contra Azul."}</span></label>
    ${S.hostPid === MYPID ? `<div class="sortbar"><button class="btn gold" data-a="teamsort">🎲 Sortear os times</button><span class="small muted">Divide todo mundo em ${(st.codTeams || 2) === 3 ? "três times" : "dois times"} e escolhe um olheiro em cada.</span></div>` : ""}
    <div class="vsboard ${(st.codTeams || 2) === 3 ? "t3" : ""}">${teamIdx().map(tm => { const L = S.players.filter(p => p.team === tm), cap = L.find(p => p.cap), rest = L.filter(p => !p.cap), mine = me() && me().team === tm;
      return `<div class="tside t${tm} ${mine ? "mine" : ""}" style="--c:${TEAM[tm].c}">
        <div class="tsh"><span class="tsj">${jersey(TEAM[tm].c, "#fff", "", String(tm + 1))}</span><div><small>${L.length} ${L.length === 1 ? "jogador" : "jogadores"}</small><b>Time ${TEAM[tm].n}</b></div></div>
        <div class="tslot cap ${cap ? "" : "empty"}"><span class="tsl">🔎 Olheiro</span>${cap ? `<span class="tpl">${tag(cap.pid)}</span>` : mine ? `<button class="btn sm gold" data-a="cap">Ser o olheiro</button>` : `<span class="small muted">vaga aberta</span>`}</div>
        <div class="tslot"><span class="tsl">⚽ No campo</span><div class="tpls">${rest.map(p => `<span class="tpl">${tag(p.pid)}${p.pid === MYPID ? ` <button class="lnk" data-a="cap">virar olheiro</button>` : ""}</span>`).join("") || `<span class="small muted">ninguém ainda</span>`}</div></div>
        ${mine ? `<span class="tyou">Você está aqui</span>` : `<button class="btn tjoin" data-a="team" data-v="${tm}">Jogar no ${TEAM[tm].n}</button>`}</div>`; }).join(`<div class="vsmid"><b>VS</b></div>`)}</div>
    <span class="small muted">Cada time precisa de pelo menos 2 pessoas: o olheiro (dá as dicas) e quem chuta.</span>`;
  if (m === "espiao") { const cu = st.eCustom || [], big = S.players.length >= 7;
    opts = `<div class="grid2"><label class="f">Rodadas${seg("eRounds", st.eRounds || 5, [[3, "3"], [5, "5"], [8, "8"]], dis)}</label><label class="f">Tempo por rodada${seg("eMin", st.eMin || 8, [[5, "5 min"], [8, "8 min"], [10, "10 min"]], dis)}</label></div>
    <label class="f">Espiões${seg("eSpies", st.eSpies || 1, [[1, "1 espião"], [2, "2 espiões (7+ jogadores)"]], dis)}<small class="muted">${(st.eSpies || 1) === 2 ? (big ? "Dois espiões que não se conhecem. Se um for pego, o outro ainda pode pontuar escapando." : "Com menos de 7 jogadores a rodada usa 1 espião.") : "Um espião por rodada."}</small></label>
    <label class="f">Locais${seg("eLocs", st.eLocs || "padrao", [["padrao", "Do jogo"], ["varzea", "Várzea"], ["copas", "Copas"], ["anos2000", "Anos 2000"], ["mistura", "Jogo + da galera"], ["galera", "Só da galera"]], dis)}<small class="muted">${st.eLocs === "galera" && cu.length < 6 ? "Para jogar só com os locais da galera, crie pelo menos 6 (por enquanto vão os do jogo)." : PACK_N[st.eLocs] ? `Pacote ${PACK_N[st.eLocs]}: 12 lugares, cada um com 8 papéis. Com menos lugares, o espião tem mais chance de acertar.` : "Crie lugares com piada interna: o bar de sempre, a pelada de quinta…"}</small></label>
    ${["mistura", "galera"].includes(st.eLocs) ? `<div class="eloccu"><div class="echips">${cu.map((n, i) => `<span class="ecu">⭐ ${esc(n)}${h ? `<button data-a="elocdel" data-k="${i}" aria-label="Tirar">×</button>` : ""}</span>`).join("") || `<span class="small muted">Nenhum local da galera ainda.</span>`}</div>${h ? `<div class="row"><input type="text" id="elocin" maxlength="40" placeholder="Ex.: Churrasco na casa do Igão" style="flex:1" autocomplete="off"><button class="btn sm gold" data-a="elocadd">Adicionar</button></div>` : ""}</div>` : ""}
    <p class="small muted">De 3 a 12 jogadores. Cada um vira espião uma vez antes de alguém repetir.</p>`; }
  if (m === "quem") opts = `<div class="grid2"><label class="f">Voltas${seg("qVoltas", st.qVoltas || 1, [[1, "1 vez cada"], [2, "2 vezes cada"], [3, "3 vezes cada"]], dis)}</label><label class="f">Craques${seg("qDeck", st.qDeck || "mundo", [["mundo", "Do mundo"], ["brasileirao", "Brasileirão"], ["brasil", "Brasileiros"], ["copas", "Heróis das Copas"], ["anos2000", "Anos 2000"]], dis)}</label></div>
    <div class="howq"><b>Como funciona:</b> em cada rodada um jogador é o "adivinhador". Todo mundo vê o craque, menos ele. Ele faz perguntas de sim ou não (até 12) e o resto responde. Quando souber, chuta o nome (3 chutes). Quanto menos perguntas, mais pontos, e quem respondeu também ganha +1 se ele acertar.</div>`;
  if (m === "stop") opts = `<div class="grid2"><label class="f">Rodadas${seg("rounds", st.rounds, [[3, "3"], [5, "5"], [6, "6"], [8, "8"], [10, "10"]], dis)}</label><label class="f">Tempo para escrever${seg("tWrite", st.tWrite, [[60, "1 min"], [90, "1min30"], [120, "2 min"], [180, "3 min"]], dis)}</label></div>
    <div class="row"><label class="f" style="margin:0">Temas (${st.cats.length} de ${STOP_CATS.length})</label><span class="spacer"></span>${h ? `<button class="btn sm" data-a="set" data-k="catsAll" data-v="1">Todos</button><button class="btn sm ghost" data-a="set" data-k="catsAll" data-v="0">Padrão</button>` : ""}</div>
    <div class="catpick">${STOP_CATS.map(c => `<button class="${st.cats.includes(c.id) ? "on" : ""}" data-a="set" data-k="cat" data-v="${c.id}" ${dis ? "disabled" : ""}><i>${c.ic}</i><span>${esc(c.n)}</span></button>`).join("")}</div>
    <div class="scorehelp"><span><b>15</b> só você acertou o tema</span><span><b>10</b> resposta só sua, mas outros também acertaram</span><span><b>5</b> resposta igual à de alguém</span></div>
    <span class="small muted">O jogo confere sozinho cada resposta numa lista com milhares de nomes. Ninguém vê o que os outros escreveram: no fim da rodada aparece só o total de cada um.</span>`;
  const can = m === "codinome" ? [0, 1].every(tm => S.players.filter(p => p.team === tm).length >= 2) : S.players.length >= (m === "espiao" ? 3 : 2);
  return `<section class="banner lob"><div><span class="kick">Sala de espera</span><h2>Sala ${codeTxt(S.code)}</h2><p>Manda o link pros amigos: quem abrir entra direto na sala.</p></div><div class="row bx"><button class="btn sm gold icb" data-a="copy">${ic("link")} ${isMobile() ? "Enviar link" : "Copiar link da sala"}</button><button class="btn sm icb" data-a="qr">${ic("qr")} QR code</button><span class="pill">${S.players.length}/12 jogadores</span></div></section>${dicaBox()}
  <div class="side"><div class="col">
    <div class="card col"><div class="row"><h3>Qual jogo?</h3>${h ? "" : `<span class="muted small">(o anfitrião escolhe)</span>`}</div>
      <div class="modepick3">${Object.entries(MODES).map(([k, x]) => `<button class="mp3 p-${k} ${m === k ? "on" : ""}" data-a="set" data-k="mode" data-v="${k}" ${dis ? "disabled" : ""}><div class="mp-art">${posterArt(k)}</div><b>${x.ic} ${x.n}</b><small>${x.d}</small></button>`).join("")}</div></div>
    <div class="card col">${opts}</div></div>
  <div class="col"><div class="card col"><div class="row"><h3>Jogadores</h3><span class="pill">${S.players.length}/16</span></div>
    <div class="people">${S.players.map(p => `<div class="${online(p.pid) ? "" : "off"}">${tag(p.pid, p.pid === S.hostPid ? " 👑" : "")}${p.pid === MYPID ? `<span class="pill you">você</span>` : ""}<span class="spacer"></span>${h && p.pid !== MYPID ? `<button class="btn sm ghost" data-a="kick" data-k="${p.pid}">✕</button>` : ""}</div>`).join("")}</div>
    ${me() ? `<div class="row"><input type="text" id="rn" maxlength="16" value="${esc(me().name)}" style="flex:1" autocomplete="off"><button class="btn sm" data-a="rename">Trocar nome</button></div>` : ""}
    ${h ? `<button class="btn gold big" data-a="start" ${can ? "" : "disabled"}>${can ? "Começar " + MODES[m].n : m === "codinome" ? "Cada time precisa de 2 pessoas" : (m === "espiao" ? "Precisa de pelo menos 3 jogadores" : "Precisa de pelo menos 2 jogadores")}</button>` : `<div class="flash small">Esperando o anfitrião começar.</div>`}</div>
    ${chatBox()}</div></div>`;
}

/* ---------- SUPER TRUNFO ---------- */
function seats(G, mine) {
  return `<div class="seats">${S.players.filter(p => p.pid !== MYPID).map(p => { const n = G.counts[p.pid] || 0, ch = G.chooser === p.pid; return `<div class="seat ${ch ? "ch" : ""} ${n ? "" : "out"}" style="--c:${p.color}"><div class="stack">${Array.from({ length: Math.min(4, n) }, (_, i) => `<i style="--i:${i}"></i>`).join("")}<b class="num">${n}</b></div>${tag(p.pid)}${ch ? `<span class="pill gold">escolhendo</span>` : ""}</div>`; }).join("")}</div>`;
}
function trunfoView() {
  const G = S.g, mine = G.chooser === MYPID, myN = G.counts[MYPID] || 0, an = (G.attrs.find(a => G.res && a[0] === G.res.attr) || [0, ""])[1];
  if (G.step === "reveal" && G.res) {
    const r = G.res, a = r.attr, take = r.played.length + (r.potN || 0);
    return `<section class="mesa"><div class="fhead"><span class="kick">Rodada ${G.round}</span><h2>${esc(an)}</h2><p>${r.win ? `${tag(r.win)} levou <b>${take}</b> ${take === 1 ? "carta" : "cartas"}${r.st ? " com o SUPER TRUNFO!" : r.stA ? " (a carta A derrubou o Super Trunfo!)" : ""}` : "Empate! As cartas vão para o monte e o próximo vencedor leva tudo."}</p></div>
      <div class="reveal4">${r.played.map((x, k) => `<div class="rv" style="${animDelay(r.t + k * 220)}">${tag(x.pid)}${cardHTML(G.cards[x.code], { attr: a, only: a, win: x.pid === r.win, lose: r.win && x.pid !== r.win })}</div>`).join("")}</div></section>`;
  }
  const top = G.top;
  return `<section class="mesa"><div class="fhead"><span class="kick">Rodada ${G.round}${S.settings.maxRounds ? " de " + S.settings.maxRounds : ""} · ${DECK_N[G.deck] ? DECK_N[G.deck][0] + " " + DECK_N[G.deck][1] : ""}</span><h2>${mine ? "Sua vez de escolher!" : `${esc(pl(G.chooser).name)} está escolhendo`}</h2><p>${mine ? "Toque no atributo em que a sua carta é mais forte." : "Olhe a sua carta e torça."} ${dlEl(G.dl)}</p></div>
    ${seats(G)}
    ${top ? `<div class="myhand"><div class="cwrap"><div class="mystack">${Array.from({ length: Math.min(5, myN - 1) }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>${cardHTML(top, { pick: mine, cls: UI.lastTop !== top.code + G.round ? "deal" : "" })}${(UI.lastTop = top.code + G.round, "")}</div><div class="handinfo"><b class="num">${myN}</b><span>${myN === 1 ? "carta" : "cartas"} na mão</span>${G.potN ? `<span class="pill">Monte: ${G.potN}</span>` : ""}</div></div>` : `<div class="flash">Você ficou sem cartas. Agora é só torcer!</div>`}</section>`;
}

/* ---------- OLHEIRO ---------- */
const WK = { j: ["⚽", "Jogador"], c: ["🛡️", "Clube"], e: ["🏟️", "Estádio"], l: ["👑", "Lenda"], t: ["📣", "Resenha"], k: ["🟣", "Kings League"], kt: ["🟣", "Time da Kings"], kp: ["🎙️", "Presidente"], v: ["🟤", "Várzea"], w: ["🏆", "Copa"], n: ["📼", "Anos 2000"] };
const longW = w => Math.max(...String(w).split(/[ -]/).map(x => x.length)); // maior palavra: a letra encolhe para não quebrar no meio
// quem não tem foto pública ganha um retrato desenhado; o nome define o rosto, sempre o mesmo
const semFoto = (wk, w) => wk === "l" || wk === "j" ? `<span class="oc-des" style="--ca:var(--tc);--cb:#fff">${carinha(w, 50)}</span>` : "";
const packIc = (wk, ic) => ["v", "w", "n"].includes(wk) && ic ? ic : ""; // cada carta dos pacotes tem o próprio desenho
function codView() {
  const G = S.g, my = me(), cap = my && my.cap, myTeam = my ? my.team : -1, myTurn = myTeam === G.turn, tc = TEAM[G.turn];
  const head = `<section class="chalk" style="--c:${tc.c}"><div class="ch-l"><span class="kick">Vez do time ${tc.n} · ${COD_N[G.mode] ? COD_N[G.mode][1] : ""}</span>${G.step === "clue" ? `<h2>${cap && myTurn ? "Dê a dica!" : "O olheiro está pensando…"}</h2>` : `<h2 class="clue">“${esc(G.clue.w)}” <b class="num">${G.clue.n}</b></h2><p>${G.guesses} ${G.guesses === 1 ? "chute" : "chutes"} · pode chutar até ${G.clue.n + 1}</p>`}</div><div class="ch-r">${dlEl(G.dl)}<div class="ch-sc">${teamIdx().map(t => `<span style="--c:${TEAM[t].c}" class="${G.out && G.out[t] ? "tout" : ""}"><b class="num">${G.out && G.out[t] ? "✕" : G.left[t]}</b>${TEAM[t].n}</span>`).join("")}</div></div></section>`;
  const form = cap && myTurn && G.step === "clue" ? `<div class="card row clueform"><input type="text" id="cw" maxlength="24" placeholder="Dica (uma palavra)" autocomplete="off" style="flex:1"><select id="cn">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<option value="${n}">${n}</option>`).join("")}</select><button class="btn gold" data-a="clue">Dar dica</button></div><span class="small muted">A dica não pode ser uma palavra que está no tabuleiro.</span>` : "";
  const canGuess = myTurn && !cap && G.step === "guess";
  const bid = G.words.join("|"), fresh = UI.codBoard !== bid; if (fresh) { UI.codBoard = bid; UI.codSeen = {}; }
  const grid = `<div class="ogrid ${PACK_N[G.mode] ? "pkb pkb-" + G.mode : ""} ${cap ? "iscap" : ""}">${G.words.map((w, i) => {
    const k = G.key[i], o = G.open[i], cls = k == null ? "" : ["r", "b", "n", "x", "g"][k], wk = G.wk[i] || "t", typ = WK[wk] || WK.t, cid = G.wc[i];
    const who = S.players.filter(p => G.marks && G.marks[i + "|" + p.pid]), mineM = !!(G.marks && G.marks[i + "|" + MYPID]);
    const flip = o && !UI.codSeen[i] && !fresh; if (o) UI.codSeen[i] = 1;
    const face = o ? `<div class="oc-face">${k === 3 ? `<span class="ocf-ic">🥅</span><b>GOL CONTRA</b>` : k === 2 ? `<span class="ocf-ic">🧍</span><b>TORCEDOR</b>` : `<span class="ocf-js">${jersey(TEAM[keyTeamC(k)].c, "#fff", "", String(keyTeamC(k) + 1))}</span><b>TIME ${TEAM[keyTeamC(k)].n.toUpperCase()}</b>`}<small>${esc(w)}${G.by[i] ? " · " + esc(pl(G.by[i]).name) : ""}</small></div>` : "";
    const keyTag = cap && !o && k != null ? `<span class="oc-key">${["Vermelho", "Azul", "Torcedor", "Gol contra", "Verde"][k]}</span>` : "";
    return `<div class="oc t-${wk} ${fresh ? "intro" : ""} ${flip ? "flip" : ""} ${o ? "open " + cls : cap ? "key " + cls : ""} ${mineM ? "marked" : ""} ${who.length ? "hasmk" : ""} ${!o && canGuess ? "can" : ""}" ${!o && canGuess ? `data-a="mark" data-i="${i}"` : ""} style="animation-delay:${fresh ? i * 25 : 0}ms">
      <div class="oc-top"><span>${typ[0]}</span>${typ[1]}</div>
      ${(() => { const u = wordFoto(wk, G.wp && G.wp[i], w), base = cid ? crestImg(cid, "oc-cr") : `<span class="oc-ic">${packIc(wk, G.wp && G.wp[i]) || typ[0]}</span>`; if (!u && semFoto(wk, w)) return `<div class="oc-med">${semFoto(wk, w)}</div>`; return u ? `<div class="oc-med has-ph" data-ph>${wordImg(u, w, wk, PHFAIL)}<span class="oc-base">${base}</span></div>` : `<div class="oc-med">${base}</div>`; })()}
      <div class="oc-name" style="--L:${longW(w)}"><span>${esc(w)}</span></div>${keyTag}
      ${!o && who.length ? `<div class="oc-mk">${who.map(p => `<i style="--c:${p.color}" title="${esc(p.name)}">${AV(p)}</i>`).join("")}</div>` : ""}
      ${!o && canGuess && mineM ? `<button class="oc-flip" data-a="guess" data-i="${i}">↻ Virar carta</button>` : ""}${face}</div>`;
  }).join("")}</div>`;
  const ctl = canGuess ? `<div class="row ohelp"><span class="small">👆 Toque numa carta para marcar e mostrar pro seu time. Para chutar de verdade, use <b>Virar carta</b>.</span><span class="spacer"></span>${G.guesses > 0 ? `<button class="btn" data-a="pass">Passar a vez</button>` : ""}</div>` : !myTurn ? `<div class="small muted">É a vez do outro time. ${cap ? "Você vê a cor de todas as cartas." : ""}</div>` : cap && G.step === "guess" ? `<div class="small muted">Seu time está chutando. Olheiro não pode falar nem gesticular! 🤐</div>` : "";
  const hist = G.hist.length ? `<div class="row chist">${G.hist.slice(-8).map(c => `<span class="pill" style="border-color:${TEAM[c.team].c}">${esc(c.w)} ${c.n}</span>`).join("")}</div>` : "";
  return head + form + grid + ctl + hist;
}

/* ---------- QUEM SOU EU? ---------- */
function quemView() {
  const G = S.g, m = me(), gp = pl(G.guesser), amG = G.guesser === MYPID, rev = G.step === "reveal", A = G.ans;
  const card = A ? `<div class="qcard rev ${A.pk ? "pkq-" + A.pk : ""}" style="--ca:${A.ca || "#333"};--cb:${A.cb || "#fff"}">${fotoURL(A) ? `<img class="qph" src="${fotoURL(A)}" alt="" referrerpolicy="no-referrer" ${PHFAIL}>` : jersey(A.ca || "#333", A.cb || "#fff", A.n, "", A.kit || A.club)}<b>${esc(A.n)}</b><small>${esc(A.club)} · ${esc(A.nat)}</small>${!rev ? `<span class="qsec">só ${esc(gp ? gp.name : "ele")} não vê</span>` : ""}</div>`
    : `<div class="qcard hid"><span class="qmark">?</span><small>Quem sou eu?</small></div>`;
  const log = `<ol class="qlog">${G.qs.map((q, k) => { const tot = q.s + q.n; const yes = q.s > q.n, no = q.n > q.s; return `<li><span class="num">${k + 1}</span><b>${esc(q.txt)}</b><em class="${yes ? "sim" : no ? "nao" : "talvez"}">${yes ? "SIM" : no ? "NÃO" : tot ? "DIVIDIU" : "SEM RESPOSTA"}</em><small>${q.s} sim · ${q.n} não${q.x ? ` · ${q.x} não sei` : ""}</small></li>`; }).join("") || `<li class="off">Nenhuma pergunta ainda.</li>`}</ol>${G.guesses.length ? `<div class="qwrong">${G.guesses.map(x => `<span class="pill ${x.ok ? "ok" : "bad"}">${x.ok ? "✓" : "✕"} ${esc(x.txt)}</span>`).join("")}</div>` : ""}`;
  let ctl = "";
  if (rev) ctl = `<div class="flash ${G.hit ? "ok" : ""}">${G.hit ? `🎉 ${esc(gp.name)} descobriu com ${G.hit.n} ${G.hit.n === 1 ? "pergunta" : "perguntas"}: <b>+${G.hit.v}</b> (e +1 pra quem respondeu)` : `😬 Não foi dessa vez. Era <b>${esc(A ? A.n : "")}</b>.`}</div>`;
  else if (amG) ctl = G.q ? `<div class="qpend"><span class="kick">Sua pergunta</span><b>“${esc(G.q.txt)}”</b><span class="small muted">Esperando a galera responder… ${Object.keys(G.q.v).length} de ${S.players.length - 1}</span></div>`
    : `<div class="qform">${G.qs.length < 12 ? `<input type="text" id="qa" maxlength="90" placeholder="Pergunte algo de sim ou não. Ex.: joga na Europa?" autocomplete="off"><button class="btn" data-a="qask">Perguntar</button>` : `<span class="small muted">Acabaram as 12 perguntas. Agora é chutar.</span>`}</div>
      <div class="qform"><input type="text" id="qg" maxlength="40" placeholder="Já sabe? Digite o nome" autocomplete="off"><button class="btn gold" data-a="qguess">Chutar</button><span class="small muted">${3 - G.wrong} ${3 - G.wrong === 1 ? "chute" : "chutes"}</span><button class="btn sm ghost" data-a="qskip">Desistir</button></div>`;
  else ctl = G.q ? `<div class="qpend"><span class="kick">${esc(gp.name)} perguntou</span><b>“${esc(G.q.txt)}”</b>${m ? `<div class="row qvote">${[["s", "👍 Sim"], ["n", "👎 Não"], ["x", "🤷 Não sei"]].map(([v, l]) => `<button class="btn ${G.q.v[MYPID] === v ? "gold" : ""}" data-a="qans" data-k="${v}">${l}</button>`).join("")}</div>` : ""}</div>`
    : `<div class="small muted">Esperando ${esc(gp ? gp.name : "")} fazer uma pergunta ou chutar.</div>`;
  return `<section class="qboard"><div class="qhead"><span class="kick">Rodada ${G.round} de ${G.nR}</span><h2>${rev ? "Era ele!" : amG ? "Quem sou eu?" : `Vez de ${esc(gp ? gp.name : "")}`}</h2>${dlEl(G.q && !rev ? G.q.dl : G.dl)}</div>
    <div class="qgrid">${card}<div class="col">${amG && !rev ? `<p class="small qhelp">Você é o único que não vê o craque. Pergunte e os outros respondem sim ou não. Quanto menos perguntas, mais pontos.</p>` : ""}${log}</div></div></section>${ctl}`;
}

/* ---------- ESPIÃO NO ESTÁDIO ---------- */
function espPass(o) {
  return `<div class="cred ${o.cls || ""} ${S.g && S.g.pk ? "pkc-" + S.g.pk : ""}"><span class="lan"></span><div class="pass ${o.spy ? "spy" : ""} ${o.hid ? "hid" : ""}" ${o.a ? `data-a="${o.a}"` : ""} style="--c:${o.c || "#0b3420"}"><span class="hole"></span>
    <div class="ptop"><span>${o.top}</span><span>${o.top2}</span></div><div class="part">${o.art}</div><h3>${o.title}</h3>${o.role ? `<span class="prole">${o.role}</span>` : ""}
    <div class="pbc"></div><div class="pfoot"><span>${o.foot}</span><span>${o.foot2 || ""}</span></div></div></div>`;
}
function espView() {
  const G = S.g, m = me(), rev = G.step === "reveal", LL = G.locs || LOCAIS, L = G.loc != null ? LL[G.loc] : null, amSpy = G.amSpy, hid = UI.espHide;
  const nm = pid => esc(pl(pid) ? pl(pid).name : "?"), num = String((S.players.findIndex(p => p.pid === MYPID) + 1) || 0).padStart(2, "0");
  const spyIds = G.spyIds || (G.spy ? [G.spy] : []);
  const secret = rev ? `<div class="ecard2 ${G.res.spyWin ? "spywin" : "agwin"}" style="--c:${L ? L.c : "#333"}"><span class="kick">${G.res.spyWin ? (spyIds.length > 1 ? "Os espiões venceram" : "O espião venceu") : "Espião desmascarado"}</span><div class="espavs">${spyIds.map(id => `<div class="espav">${AV(pl(id))}<b>${nm(id)}</b></div>`).join("")}</div><b>${spyIds.length > 1 ? "Eram os espiões" : "Era o espião"}</b><small>${esc(G.res.why)}${G.res.escaped && G.res.escaped.length ? ` · ${G.res.escaped.map(nm).join(", ")} escapou` : ""}</small><div class="eloc2">${ico(L.ic)} ${esc(L.n)}</div></div>`
    : amSpy ? espPass({ spy: 1, hid, a: "esphide", top: `Credencial · Rodada ${G.round}`, top2: "Sem acesso", art: `<span class="pem">🥷</span>`, title: "Você é o espião", role: G.nSpies > 1 ? "Tem outro espião, e você não sabe quem" : "Descubra onde todos estão", foot: `Nº ?? · ANÔNIMO`, foot2: "toque para esconder" })
    : espPass({ hid, a: "esphide", c: L.c, top: `Credencial · Rodada ${G.round}`, top2: "Acesso total", art: `<span class="pic">${ico(L.ic)}</span>`, title: esc(L.n), role: `🎟️ Sua função: ${esc(G.role || "")}`, foot: `Nº ${num} · ${esc((me() || { name: "" }).name.toUpperCase())}`, foot2: "toque para esconder" });
  const log = `<div class="chat5">${G.qa.map(x => `<div class="bq"><small>${nm(x.from)} pergunta para ${nm(x.to)}</small>${esc(x.q)}</div><div class="ba"><small>${nm(x.to)} responde</small>${esc(x.a)}</div>`).reverse().join("") || `<span class="small muted">Ninguém perguntou nada ainda.</span>`}</div>`;
  let ctl = "";
  if (!rev && G.step === "talk") {
    if (G.acc) { const A = G.acc, canV = A.who !== MYPID && A.v[MYPID] == null && m; ctl = `<div class="eacc2"><div><b class="t">${nm(A.who)} foi acusad${"o"}</b><small>${nm(A.by)} acusou · todos precisam concordar · ${Object.values(A.v).filter(v => v === 1).length} de ${S.players.length - 1}</small>${canV ? `<div class="row"><button class="btn gold" data-a="evote" data-k="1">Concordo</button><button class="btn" data-a="evote" data-k="0">Não concordo</button></div>` : A.who === MYPID ? `<small>Você foi acusado. Torça.</small>` : ""}</div>${dlEl(A.dl)}</div>`; }
    else if (G.q) ctl = G.q.to === MYPID ? `<div class="eform"><span class="kick">${nm(G.q.from)} pergunta pra você</span><b>“${esc(G.q.txt)}”</b><div class="row"><input type="text" id="ea" maxlength="120" placeholder="Responda sem entregar o lugar" autocomplete="off"><button class="btn gold" data-a="eans">Responder</button></div>${dlEl(G.q.dl)}</div>`
      : `<div class="eform"><span class="kick">${nm(G.q.from)} pergunta a ${nm(G.q.to)}</span><b>“${esc(G.q.txt)}”</b><span class="small muted">esperando a resposta…</span></div>`;
    else if (G.asker === MYPID) { UI.espTo = UI.espTo && UI.espTo !== MYPID && pl(UI.espTo) && !(UI.espTo === G.lastFrom && S.players.length > 2) ? UI.espTo : null;
      ctl = `<div class="eform"><span class="kick">Sua vez de perguntar</span><div class="echips">${S.players.filter(p => p.pid !== MYPID).map(p => { const no = p.pid === G.lastFrom && S.players.length > 2; return `<button class="echip ${UI.espTo === p.pid ? "on" : ""}" data-a="espto" data-k="${p.pid}" ${no ? "disabled title='Não dá pra devolver a pergunta pra quem acabou de te perguntar'" : ""} style="--c:${p.color}"><i class="av">${AV(p)}</i>${esc(p.name)}</button>`; }).join("")}</div><div class="row"><input type="text" id="eq" maxlength="120" placeholder="${UI.espTo ? "Pergunta para " + esc(pl(UI.espTo).name) : "Escolha alguém acima"}" autocomplete="off"><button class="btn gold" data-a="eask" ${UI.espTo ? "" : "disabled"}>Perguntar</button></div></div>`; }
    else ctl = `<div class="small muted ewait">${nm(G.asker)} está escolhendo a quem perguntar…</div>`;
  }
  if (!rev && G.step === "vote") ctl = `<div class="eacc2"><div><b class="t">Quem é o espião?</b><div class="echips">${S.players.filter(p => p.pid !== MYPID).map(p => `<button class="echip ${G.fv && G.fv[MYPID] === p.pid ? "on" : ""}" data-a="efv" data-k="${p.pid}" style="--c:${p.color}"><i class="av">${AV(p)}</i>${esc(p.name)}</button>`).join("")}</div><small>${Object.keys(G.fv || {}).length} de ${S.players.length} votaram · empate salva o espião</small></div>${dlEl(G.dl)}</div>`;
  const acts = !rev && G.step === "talk" && m && !G.acc ? `<div class="eacts">${!G.accUsed[MYPID] ? `<details class="eaccuse"><summary class="btn">Acusar alguém</summary><div class="echips">${S.players.filter(p => p.pid !== MYPID).map(p => `<button class="echip" data-a="eacc" data-k="${p.pid}" style="--c:${p.color}"><i class="av">${AV(p)}</i>${esc(p.name)}</button>`).join("")}</div></details>` : `<span class="small muted">Você já acusou nesta rodada.</span>`}${amSpy ? `<span class="small">Sabe onde é? Toque no lugar na lista para chutar.</span>` : ""}</div>` : "";
  UI.espX = UI.espX || {}; const X = UI.espX[G.round] || {};
  const grid = `<div class="egrid5">${LL.map((l, i) => `<button class="eloc5 ${X[i] ? "x" : ""} ${l.g ? "gal" : ""} ${rev && i === G.loc ? "hit" : ""} ${rev && G.res.guess === i ? "guess" : ""}" data-a="${amSpy && !rev && G.step === "talk" && !G.acc ? "eguess" : "espx"}" data-k="${i}" style="--c:${l.c}"><span class="li">${ico(l.ic)}</span><span class="ln">${esc(l.n)}</span></button>`).join("")}</div>`;
  return `<section class="eboard ${G.pk ? "pke-" + G.pk : ""}"><div class="qhead"><span class="kick">Rodada ${G.round} de ${G.nR}${G.nSpies > 1 ? " · 2 espiões" : ""}</span><h2>${rev ? (G.res.spyWin ? "O espião escapou" : "Pegamos o espião") : G.step === "vote" ? "Votação final" : "Espião no Estádio"}</h2>${dlEl(G.dl)}</div>
    <div class="egrid2"><div class="col">${secret}${acts}</div><div class="col"><div class="card col"><h3>Interrogatório</h3>${ctl}${log}</div></div></div>
    <div class="card col"><h3>${amSpy && !rev ? "Onde vocês estão? Toque para chutar (você só tem um chute)" : "Locais"}</h3><span class="small muted">${amSpy && !rev ? "Errou, os agentes ganham." : "Toque para riscar os que você já descartou (só você vê)."}</span>${grid}</div></section>`;
}

/* ---------- STOP DA BOLA ---------- */
function catOf(id) { return STOP_CATS.find(c => c.id === id) || { n: id, ic: "•" }; }
function led(letter) { return `<div class="led3"><b>${letter}</b></div>`; }
function stopView() {
  const G = S.g, m = me();
  if (G.step === "write") {
    const stopTxt = G.stopBy ? `<div class="stopbar">✋ ${esc(pl(G.stopBy).name)} apitou! ${dlEl(G.dl)} segundos para terminar</div>` : "";
    const filled = m ? G.cats.filter(c => (UI.draft[c] != null ? UI.draft[c] : (G.ans[MYPID] || {})[c] || "").trim()).length : 0;
    return `<section class="sboard">${led(G.letter)}<div class="sb-t"><span class="kick">Rodada ${G.round} de ${S.settings.rounds}</span><h2>Letra ${G.letter}</h2><p>Preencha tudo e aperte STOP para acabar a rodada de todo mundo.</p></div>${G.stopBy ? "" : `<div class="sb-c">${dlEl(G.dl)}<small>segundos</small></div>`}</section>${stopTxt}
      ${m ? `<div class="sform4">${G.cats.map((c, i) => { const k = catOf(c), v = UI.draft[c] != null ? UI.draft[c] : (G.ans[MYPID] || {})[c] || ""; return `<label class="sin4 ${v.trim() ? "done" : ""}"><span class="si-ic">${k.ic}</span><span class="si-n">${esc(k.n)}</span><input type="text" id="s_${c}" data-stop="${c}" maxlength="40" value="${esc(v)}" placeholder="${G.letter}…" autocomplete="off" autocapitalize="words" spellcheck="false"></label>`; }).join("")}</div>
      <div class="row stoprow"><button class="stopbtn4" data-a="stop" ${filled < G.cats.length || G.stopBy ? "disabled" : ""}><span>✋</span>STOP!</button><span class="small muted" id="sfill">${filled}/${G.cats.length} preenchidas</span></div>` : ""}
      <div class="row wrapchips">${S.players.map(p => `<span class="pill">${esc(p.name)} ${G.filled ? G.filled[p.pid] : 0}/${G.cats.length}</span>`).join("")}</div>`;
  }
  const R = G.res || {}, L = S.players.slice().sort((a, b) => b.pts - a.pts), best = Math.max(1, ...L.map(p => (R[p.pid] || {}).tot || 0));
  return `<section class="sboard">${led(G.letter)}<div class="sb-t"><span class="kick">Rodada ${G.round} de ${S.settings.rounds} · resultado</span><h2>Pontos da letra ${G.letter}</h2><p>As respostas ficam em segredo. Só o total aparece.</p></div><div class="sb-c">${dlEl(G.dl)}<small>próxima</small></div></section>
    <div class="card col sres">${L.map((p, i) => { const r = R[p.pid] || { tot: 0 }; return `<div class="sr ${p.pid === MYPID ? "mine" : ""}" style="--c:${p.color};animation-delay:${i * 120}ms"><span class="pos num">${i + 1}º</span>${tag(p.pid)}<i class="srbar"><i style="width:${r.tot / best * 100}%;animation-delay:${i * 120 + 200}ms"></i></i><b class="plus num">+${r.tot}</b><b class="tot num">${p.pts}</b></div>`; }).join("")}</div>
    ${isHost() ? `<button class="btn gold" data-a="next">${G.round >= S.settings.rounds ? "Ver o campeão" : "Próxima rodada"}</button>` : ""}`;
}

/* ---------- fim ---------- */
function finalView() {
  const w = S.win, isTeam = w.team != null;
  const title = isTeam ? `Time ${TEAM[w.team].n}` : w.pid ? `${AV(pl(w.pid))} ${esc(pl(w.pid).name)}` : "Fim de jogo";
  const pod = !isTeam && w.rank.length ? `<div class="pod7">${[1, 0, 2].filter(i => w.rank[i]).map(i => { const r = w.rank[i], p = pl(r.pid); return `<div class="pd p${i}" style="--c:${p.color}"><span class="pdav">${AV(p)}</span><b>${esc(p.name)}</b><span class="num">${r.pts} ${w.mode === "trunfo" ? "cartas" : "pts"}</span><div class="blk num">${i + 1}º</div></div>`; }).join("")}</div>` : "";
  return `<section class="champ2" style="--c:${isTeam ? TEAM[w.team].c : w.pid ? pl(w.pid).color : "#f7c948"}"><div class="champtf">${trofeu3d(trofeuDe())}</div><span class="kick">${MODES[w.mode].ic} ${MODES[w.mode].n}</span><h1>${title}</h1><p>${esc(w.reason)}</p></section>${shareTop()}${!isTeam && S.g ? timelineHTML(S.g.tl, { title: w.mode === "trunfo" ? "Cartas na mão de cada um" : "Pontos rodada a rodada" }) : ""}
  ${pod}
  ${isTeam && S.g && S.g.words ? `<div class="card col"><h3>O tabuleiro</h3><div class="ogrid ${PACK_N[S.g.mode] ? "pkb pkb-" + S.g.mode : ""} iscap">${S.g.words.map((w, i) => { const k = S.g.key[i], fu = wordFoto(S.g.wk[i], S.g.wp && S.g.wp[i], w), typ = WK[S.g.wk[i]] || WK.t; return `<div class="oc t-${S.g.wk[i] || "t"} key ${["r", "b", "n", "x"][k]} ${S.g.open[i] ? "" : "dim"}"><div class="oc-top"><span>${typ[0]}</span>${typ[1]}</div><div class="oc-med">${fu ? wordImg(fu, w, S.g.wk[i], 'onerror="this.remove()"') : semFoto(S.g.wk[i], w) ? semFoto(S.g.wk[i], w) : S.g.wc[i] ? crestImg(S.g.wc[i], "oc-cr") : `<span class="oc-ic">${packIc(S.g.wk[i], S.g.wp && S.g.wp[i]) || typ[0]}</span>`}</div><div class="oc-name" style="--L:${longW(w)}"><span>${esc(w)}</span></div><span class="oc-key">${["Vermelho", "Azul", "Torcedor", "Gol contra"][k]}</span></div>`; }).join("")}</div></div>` : ""}
  ${isTeam ? `<div class="grid2 ${nTeams() === 3 ? "g3" : ""}">${teamIdx().map(tm => `<div class="card col" style="border-color:${TEAM[tm].c}"><h3>Time ${TEAM[tm].n} ${tm === w.team ? "🏆" : ""}</h3><div class="people">${S.players.filter(p => p.team === tm).map(p => `<div>${tag(p.pid, p.cap ? " 🔎" : "")}</div>`).join("")}</div></div>`).join("")}</div>`
    : `<div class="card col"><h3>Classificação</h3><table class="tbl rank"><tr><th>#</th><th>Jogador</th><th>${w.mode === "trunfo" ? "Cartas" : "Pontos"}</th></tr>${w.rank.map((r, k) => `<tr class="${r.pid === MYPID ? "hum" : ""}"><td class="num">${k + 1}</td><td>${tag(r.pid)}</td><td class="num">${r.pts}</td></tr>`).join("")}</table></div>`}
  ${endBar({ again: "Escolher outro jogo" })}`;
}

/* ---------- regras ---------- */
function rulesModal() {
  return `<div class="modal" data-a="rulesclose"><div class="mbox rules" data-stop="1"><button class="btn sm ghost mx" data-a="rulesclose">${ic("x")}</button><span class="kick">Regras</span><h2>Concentração</h2>
    <h4>📦 Pacotes</h4><p><b>Várzea</b>, <b>Copas do Mundo</b> e <b>Anos 2000</b> trocam as cartas e o visual, nunca as regras. Os três aparecem no Olheiro e no Espião. No Super Trunfo há Copas (números reais) e Várzea (personagens inventados). No Quem sou eu? há Heróis das Copas e Anos 2000.</p>
    <h4>🃏 Super Trunfo</h4><p>O baralho é dividido entre todos. Quem está na vez escolhe o atributo da própria carta (Overall, Partidas oficiais, Gols, Assistências, Títulos, Valor de mercado e Altura; na Kings: Ataque, Defesa, Decisivo, Partidas, Gols e Altura; nas Copas: gols, jogos, média, Copas disputadas e vencidas; na Várzea: canelada, barriga, resenha, fôlego, atraso e gols que jura ter feito). O maior valor leva as cartas de todo mundo. Empate manda as cartas para o monte, que vai para o próximo vencedor. O <b>SUPER TRUNFO</b> ganha de todas, menos das cartas com <b>A</b> no código. Vence quem ficar com todas as cartas (ou com mais cartas no fim das rodadas).</p>
    <h4>🔎 Olheiro</h4><p>Dois ou três times, cada um com um olheiro. Com três times, quem virar o gol contra está fora e os outros seguem. No tabuleiro há 25 nomes do modo escolhido. Só os olheiros sabem de que time é cada carta. Na sua vez, o olheiro dá uma dica de uma palavra e um número. O time conversa tocando nas cartas: um toque só marca a carta (aparece o seu ícone para todos do time). Para chutar de verdade, aperte <b>Virar carta</b>. Errou para o outro time ou num torcedor, passa a vez. Achou o <b>GOL CONTRA</b>, perde na hora. Vence quem achar todas as suas cartas primeiro.</p>
    <h4>🕵️ Quem sou eu?</h4><p>Cada rodada um jogador é o adivinhador: todo mundo vê o nome do craque, menos ele. Ele faz perguntas de sim ou não (até 12) e os outros respondem com os botões. Quando souber, chuta o nome (vale só o sobrenome, 3 chutes). Quanto menos perguntas, mais pontos, e quem respondeu ganha +1 se ele acertar. Todo mundo adivinha a mesma quantidade de vezes.</p>
    <h4>🥷 Espião no Estádio</h4><p>Cada rodada todo mundo recebe o mesmo lugar (por exemplo "Final da Libertadores no Maracanã") e um papel nele, menos o espião, que não sabe onde está. Quem está na vez faz uma pergunta a outra pessoa, que responde e passa a perguntar. Responda sem entregar o lugar, mas sem parecer perdido. A qualquer momento alguém pode <b>acusar</b> (uma vez por rodada): se todos os outros concordarem, o acusado é revelado. O espião pode a qualquer hora <b>chutar o lugar</b>. Quando o tempo acaba, todos votam. <b>Pontos:</b> espião que escapa ganha 2 (4 se acertar o lugar); se o espião for pego, cada agente ganha 1 e quem acusou ganha mais 1.</p><p><b>Dois espiões:</b> com 7 jogadores ou mais, o anfitrião pode ligar dois espiões que não se conhecem. Se um for pego, o outro ganha 2 pontos por ter escapado. <b>Locais da galera:</b> o anfitrião pode criar lugares próprios (o bar de sempre, a pelada de quinta) e jogar com eles misturados aos do jogo, ou só com eles (pelo menos 6).</p>
    <h4>✋ Stop da Bola</h4><p>Sai uma letra e todo mundo preenche os temas. Quem completar tudo aperta <b>STOP</b>: os outros têm 5 segundos para terminar. O jogo confere sozinho cada resposta. Pontos por tema: <b>15</b> se só você acertou, <b>10</b> se a sua resposta é só sua mas outros também acertaram, <b>5</b> se alguém escreveu a mesma coisa. As respostas ficam em segredo: no fim da rodada aparece só o total.</p>
    <h4>📷 Fotos do Wikimedia Commons</h4><p>${Object.entries(FOTO_W).map(([n, c]) => `<b>${esc(n)}</b>: ${esc(c[4])}`).join("; ")}. Recortadas no rosto.</p></div></div>`;
}
const BOLA = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#fff" stroke="#14161c" stroke-width="4"/><path d="M50 30L68 43L61 64H39L32 43Z" fill="#14161c"/><path d="M50 30V8M68 43L90 36M61 64L75 84M39 64L25 84M32 43L10 36" stroke="#14161c" stroke-width="4"/><path d="M36 9L50 16L64 9M88 28L84 44L93 56M80 80L66 82L60 92M20 80L34 82L40 92M12 28L16 44L7 56" fill="none" stroke="#14161c" stroke-width="4"/></svg>`;
function effects(prev) {
  if (!S || !prev) return; const G = S.g, PG = prev.g;
  if (G && PG && G.kind === "codinome" && PG.kind === "codinome" && PG.open && (G.open || []).some((o, i) => o && !PG.open[i] && G.key[i] === 3)) momento({ k: "queda", kick: "Time " + (TEAM[PG.turn] || { n: "" }).n + " virou a carta proibida", t: "Gol contra!", selo: "Gol contra", a: BOLA });
  if (S.phase === "final" && prev.phase !== "final") return; // a cena do título entra depois do 3-2-1 (TV_WATCH)
  if (!G || !PG) return;
  if (G.kind === "trunfo") { if (G.step === "reveal" && PG.step !== "reveal") { SFX.flip(); setTimeout(() => G.res && G.res.win === MYPID ? SFX.win() : null, 900); } if (G.step === "pick" && G.chooser === MYPID && (PG.step !== "pick" || PG.chooser !== MYPID)) SFX.turn(); }
  if (G.kind === "codinome") { const n = G.open.filter(Boolean).length, pn = PG.open.filter(Boolean).length; if (n > pn) { const i = G.open.findIndex((o, k) => o && !PG.open[k]); const k = G.key[i]; (k === 3 ? SFX.bad : k === (me() ? me().team : -1) ? SFX.win : SFX.flip)(); } if (G.turn !== PG.turn) SFX.turn(); }
  if (G.kind === "stop") { if (G.stopBy && !PG.stopBy) SFX.whistle(); if (G.round !== PG.round) SFX.turn(); if (G.step === "score" && PG.step !== "score") SFX.win(); }
}
// mensagens novas desde a última vez que a aba Resenha ficou aberta
function chatUnread() { const n = (S.chat || []).length; if (UI.mt === "chat" || !isMobile()) { UI.chatSeen = n; return 0; } if (UI.chatSeen == null) UI.chatSeen = n; return Math.max(0, n - UI.chatSeen); }
function chatBox() { return `<div class="card chat col"><h3>Resenha</h3><div class="msgs">${(S.chat || []).map(c => `<div><b style="color:${c.c}">${esc(c.n)}:</b> ${esc(c.txt)}</div>`).join("") || `<span class="muted small">Ninguém falou nada ainda.</span>`}</div><div class="row"><input type="text" id="chatin" maxlength="200" placeholder="Mensagem" style="flex:1" autocomplete="off"><button class="btn sm" data-a="chat">Enviar</button></div></div>`; }
