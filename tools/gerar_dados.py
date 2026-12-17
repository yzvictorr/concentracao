# Gera src/cartas.js (site + servidor) e src/dicionario.js (só servidor) para a Concentração.
# Fontes: data/world.json do Prancheta FC e players.json do Kings Leilão (os dois do próprio projeto).
import json, re, sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
WORLD = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "..", "reconstroi-fc", "data", "world.json")
KINGS = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, "..", "..", "kings-leilao", "src", "players.json")
STATS = sys.argv[3] if len(sys.argv) > 3 else os.path.join(HERE, "estatisticas.json")
TMFOTOS = sys.argv[4] if len(sys.argv) > 4 else None  # tm_fotos.json completo (opcional): atualiza tools/fotos_tm.json
OUT = os.path.join(os.path.dirname(__file__), "..", "src")
sys.path.insert(0, os.path.dirname(__file__))
from listas import *

d = json.load(open(WORLD, encoding="utf-8"))
LG = {l[0]: l for l in d["leagues"]}
CL = {c[0]: c for c in d["clubs"]}
PL = d["players"]

def nice_club(n):
    if n in FIX_CLUB: return FIX_CLUB[n]
    n = re.sub(r"^(FC|SC|CR|EC|SE|CA|AC|AS|SS|RC|RCD|CD|UD|SD|SL|SV|US|VfB|VfL|TSG|1\.FC|FK|AFC|CF|AA|CSA|ACF)\s+", "", n)
    n = re.sub(r"\s+(FC|SC|CF|AFC|FBPA|EC|FR|SAD|SFC|Calcio|Balompié|1899|1846|1907|1913|04|05|09|CFC)$", "", n)
    return FIX_CLUB.get(n, n)
old = {int(k): v for k, v in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "nomes_clubes.json"), encoding="utf-8")).items()}
def club_name(cid):
    if cid in old: return old[cid]
    c = CL.get(cid); return nice_club(c[1]) if c else "Sem clube"

TK = "lubxmwea"
def tit_str(t): return "".join(f"{k}{t[k]}" for k in TK if t.get(k))
ST = json.load(open(STATS, encoding="utf-8")) if os.path.exists(STATS) else {}
print("estatísticas de", len(ST), "jogadores")
def row(p):
    c = CL.get(p[2]) or [0, "", "", []]
    cols = c[3] if len(c) > 3 and c[3] else ["#2a3a5a", "#ffffff"]
    lg = LG.get(c[2], [None, ""])[1]
    return [p[1], club_name(p[2]), p[2], p[3], p[4], p[5], p[6], p[7], round(p[8] / 1e6, 1), sum(p[13].values()), p[10], p[11], tit_str(p[13]), lg, cols[0], cols[1] if len(cols) > 1 else "#ffffff", p[0]] + (lambda s: [s.get("j", 0), s.get("g", 0), s.get("a", 0), s.get("cs", 0), s.get("h", 0)] if s else [])(ST.get(str(p[0])))

by_ovr = sorted(PL, key=lambda p: (-p[6], -p[8]))
sel, seen = [], set()
def take(L, n):
    k = 0
    for p in L:
        if k >= n: break
        if p[0] in seen: continue
        seen.add(p[0]); sel.append(p); k += 1
take(by_ovr, 320)
take([p for p in by_ovr if CL.get(p[2], [0, 0, ""])[2] == "BRA1"], 150)
take([p for p in by_ovr if p[5] == "Brasil"], 60)
take(sorted([p for p in PL if p[4] <= 21], key=lambda p: (-p[7], -p[6])), 90)
take([p for p in by_ovr if CL.get(p[2], [0, 0, ""])[2] in ("GB1",)], 40)
take([p for p in by_ovr if CL.get(p[2], [0, 0, ""])[2] in ("ARG1", "BRA2")], 60)
CRAQUES = [row(p) for p in sel]

K = json.load(open(KINGS, encoding="utf-8"))
KINGS_ROWS = [[p["n"], p["t"], p["p"], p["o"], p.get("at") or 0, p.get("df") or 0, p.get("g") or 0, p.get("a") or 0, p.get("pk") or 0, p.get("age") or 0, (p.get("ft") or "")[:1], p.get("h") or 0, (p.get("tags") or [])[:3], (p.get("nat") or ["Brasil"])[0], p.get("dec") or p["o"], p.get("pm") or 0] for p in sorted(K, key=lambda p: -p["o"])]

nats = sorted(set(p[5] for p in PL))
missing = [n for n in nats if n not in FLAG]
if missing: print("sem bandeira:", missing[:40])

# ---------- Olheiro (palavras com tipo) ----------
def W(w, k, cid=0): return [w, k, cid]
br_ids = {c[0] for c in d["clubs"] if c[2] in ("BRA1", "BRA2")}
pool = {"br": [], "mundo": [], "lendas": [], "resenha": [], "kings": []}
def short(n):
    parts = n.split(" ")
    return n if len(n) <= 16 else parts[-1]
for p in by_ovr[:140]:
    if p[2] not in br_ids: pool["mundo"].append(W(short(p[1]), "j", p[2]) + [p[0]])
for p in [p for p in by_ovr if p[2] in br_ids][:110]: pool["br"].append(W(short(p[1]), "j", p[2]) + [p[0]])
for c in d["clubs"]:
    if c[2] in ("BRA1", "BRA2"): pool["br"].append(W(club_name(c[0]), "c", c[0]))
    if c[2] in ("GB1", "ES1", "IT1", "L1", "FR1", "PO1", "NL1") and c[0] in {p[2] for p in by_ovr[:900]}: pool["mundo"].append(W(club_name(c[0]), "c", c[0]))
    if c[1] in ("CA Boca Juniors", "CA River Plate", "Inter Miami CF", "Al-Hilal SFC", "Al-Nassr FC"): pool["mundo"].append(W(club_name(c[0]), "c", c[0]))
pool["br"] += [W(x, "e") for x in ESTADIOS_BR_COD]
pool["mundo"] += [W(x, "e") for x in ESTADIOS_MUNDO_COD]
_ln = [x[0] for x in LENDAS]
pool["lendas"] += [W(n, "l") for n in _ln if not any(o != n and o in n for o in _ln) and len(n.split()) <= 2]
pool["resenha"] += [W(x, "t") for x in RESENHA_COD]
pool["kings"] += [W(r[0] if len(r[0]) <= 16 else r[0].split(" ")[-1], "k") + [r[0]] for r in KINGS_ROWS[:60]] + [W(t, "kt") for t in sorted(set(r[1] for r in KINGS_ROWS))] + [W(t, "kt") for t in KINGS_MUNDO] + [W(t, "kp") for t in KINGS_PRES]
for k in pool:
    s, out = set(), []
    for w in pool[k]:
        key = w[0].lower()
        if key in s or len(w[0]) > 18: continue
        s.add(key); out.append(w)
    pool[k] = out
    print("olheiro", k, len(out))

# ---------- Stop (dicionários, só no servidor) ----------
def uniq(L): return sorted(set(x for x in L if x))
jog = [p[1] for p in PL] + [x[0] for x in LENDAS] + [r[0] for r in KINGS_ROWS]
bra = [p[1] for p in PL if p[5] == "Brasil"] + [x[0] for x in LENDAS if x[1] == "Brasil"]
gol = [p[1] for p in PL if p[3] == "GOL"] + [x[0] for x in LENDAS if x[2] == "GOL"] + GOLEIROS_EXTRA
ata = [p[1] for p in PL if p[3] in ("ATA", "SA", "PE", "PD")] + [x[0] for x in LENDAS if x[2] == "ATA"]
zag = [p[1] for p in PL if p[3] in ("ZAG", "LD", "LE")] + [x[0] for x in LENDAS if x[2] == "DEF"]
meio = [p[1] for p in PL if p[3] in ("VOL", "MC", "MEI")] + [x[0] for x in LENDAS if x[2] == "MEI"]
copa = [p[1] for p in PL if "w" in p[13]] + [x[0] for x in LENDAS if x[3]]
clubes_estr = [nice_club(c[1]) for c in d["clubs"] if c[2] not in ("BRA1", "BRA2")] + [c[1] for c in d["clubs"] if c[2] not in ("BRA1", "BRA2")] + CLUBES_ESTR_EXTRA
clubes_br = CLUBES_BR_STOP + [nice_club(c[1]) for c in d["clubs"] if c[2] in ("BRA1", "BRA2")]
paises = nats + PAISES_EXTRA
ligas = [l[1] for l in d["leagues"]] + [l[5] for l in d["leagues"] if len(l) > 5] + CAMPEONATOS
kings = [r[0] for r in KINGS_ROWS] + [r[1] for r in KINGS_ROWS] + KINGS_EXTRA
DIC = {
    "jog": uniq(jog), "bra": uniq(bra), "gol": uniq(gol), "ata": uniq(ata), "zag": uniq(zag), "mei": uniq(meio), "len": uniq([x[0] for x in LENDAS]),
    "cop": uniq(copa), "clb": uniq(clubes_br), "cle": uniq(clubes_estr), "sel": uniq(paises), "est": uniq(ESTADIOS), "tec": uniq(TECNICOS),
    "ter": uniq(TERMOS), "cam": uniq(ligas), "ape": uniq(APELIDOS_CLUBE), "mas": uniq(MASCOTES), "cid": uniq(CIDADES), "nar": uniq(NARRADORES),
    "arb": uniq(ARBITROS), "mar": uniq(MARCAS), "pos": uniq(POSICOES), "kin": uniq(kings), "jgd": uniq(JOGADAS), "fam": uniq(APELIDOS_JOG),
}
for k, v in DIC.items(): print("stop", k, len(v))

js = "// GERADO por tools/gerar_dados.py. Não edite à mão.\n"
js += "// craques: [nome, clube, id do clube, posição, idade, país, overall, potencial, valor (mi €), títulos, pé, nascimento, títulos por tipo, liga, cor 1, cor 2, id do jogador, (se houver estatísticas) partidas, gols, assistências, jogos sem sofrer gol, altura em cm]\n"
js += "const CRAQUES = " + json.dumps(CRAQUES, ensure_ascii=False, separators=(",", ":")) + ";\n"
js += "// Kings League: [nome, time, posição, overall, ataque, defesa, gols, assistências, pênalti, idade, pé, altura, conquistas, país]\n"
js += "const KINGS = " + json.dumps(KINGS_ROWS, ensure_ascii=False, separators=(",", ":")) + ";\n"
js += "const FLAG = " + json.dumps(FLAG, ensure_ascii=False, separators=(",", ":")) + ";\n"
js += "const KINGS_TEAMS = " + json.dumps(KINGS_TEAMS, ensure_ascii=False, separators=(",", ":")) + ";\n"
js += "const COD_POOLS = " + json.dumps(pool, ensure_ascii=False, separators=(",", ":")) + ";\n"
# ---------- fotos dos jogadores ----------
# Transfermarkt: tools/fotos_tm.json (id -> código da foto). Kings League: tools/fotos_kings.json (nome -> caminho no CDN da Kings, tirado do Kings League Scout)
need = sorted(set([r[16] for r in CRAQUES] + [w[3] for k in pool for w in pool[k] if w[1] == "j" and len(w) > 3]))
FT_PATH = os.path.join(HERE, "fotos_tm.json")
if TMFOTOS:
    full = json.load(open(TMFOTOS, encoding="utf-8"))
    json.dump({str(i): full[str(i)] for i in need if str(i) in full}, open(FT_PATH, "w", encoding="utf-8"), separators=(",", ":"))
FT = json.load(open(FT_PATH, encoding="utf-8")) if os.path.exists(FT_PATH) else {}
FK = json.load(open(os.path.join(HERE, "fotos_kings.json"), encoding="utf-8"))
EXT = json.load(open(os.path.join(HERE, "fotos_tm_ext.json"), encoding="utf-8")) if os.path.exists(os.path.join(HERE, "fotos_tm_ext.json")) else {"png": [], "none": []}
for i in EXT["none"]: FT.pop(i, None)
for i in EXT["png"]:
    if i in FT: FT[i] = FT[i] + ".png"
FOTOS = {"t": {str(i): FT[str(i)] for i in need if str(i) in FT}, "k": {r[0]: FK[r[0]] for r in KINGS_ROWS if r[0] in FK}}
print("fotos", len(FOTOS["t"]), "de", len(need), "· kings", len(FOTOS["k"]), "de", len(KINGS_ROWS))
js += "const FOTOS = " + json.dumps(FOTOS, ensure_ascii=False, separators=(",", ":")) + ";\n"
js += "const STOP_CATS = " + json.dumps(STOP_CATS, ensure_ascii=False, separators=(",", ":")) + ";\n"
js += 'if (typeof module !== "undefined") module.exports = { CRAQUES, KINGS, FLAG, KINGS_TEAMS, COD_POOLS, STOP_CATS, FOTOS };\n'
open(os.path.join(OUT, "cartas.js"), "w", encoding="utf-8").write(js)
js2 = "// GERADO por tools/gerar_dados.py. Dicionários do Stop (ficam só no servidor).\nconst STOP_DIC = " + json.dumps(DIC, ensure_ascii=False, separators=(",", ":")) + ";\n"
js2 += 'if (typeof module !== "undefined") module.exports = { STOP_DIC };\n'
open(os.path.join(OUT, "dicionario.js"), "w", encoding="utf-8").write(js2)
print("cartas", len(CRAQUES), "kings", len(KINGS_ROWS))
ids = [r[16] for r in CRAQUES]
sc = open(os.path.join(HERE, "scrape_estatisticas_modelo.js"), encoding="utf-8").read().replace("__IDS__", json.dumps(ids))
open(os.path.join(HERE, "scrape_estatisticas.js"), "w", encoding="utf-8").write(sc)
