# Concentração 🌙🃏

A resenha antes do jogo: três jogos de futebol num site só, para jogar online com os amigos, cada um no próprio celular. De 2 a 12 pessoas por sala. O anfitrião cria a sala, manda o link e escolhe o jogo lá dentro. Quando uma partida acaba, todo mundo volta para a mesma sala e pode escolher outro jogo.

## 🃏 Super Trunfo
- Cartas com dados de verdade: overall, partidas oficiais, gols, assistências, títulos, valor de mercado e altura. Enquanto o arquivo de estatísticas não existir, o jogo usa overall, potencial, valor, títulos, títulos internacionais e idade. Cada carta mostra escudo do clube, bandeira, liga, pé, camisa nas cores do clube e a prateleira de títulos (liga, Champions, Libertadores, Mundial, Copa do Mundo...).
- 7 baralhos: Craques do mundo, Brasileirão, Brasileiros, Promessas, Premier League, Sul-Americanos e **Kings League** (ataque, defesa, gols, assistências e pênalti).
- Quem está na vez escolhe o atributo. O maior valor leva as cartas de todo mundo. Empate vai para o monte.
- O **SUPER TRUNFO** ganha de todas, menos das cartas com **A** no código.

## 🔎 Olheiro
- Dois times (Vermelho e Azul), cada um com um olheiro. Mínimo de 2 pessoas por time.
- 6 modos de tabuleiro: Tudo misturado, Futebol brasileiro, Futebol internacional, Lendas, Resenha (gírias e jogadas) e Kings League.
- O olheiro dá uma dica de uma palavra e um número. Tocar numa carta só marca (o time vê quem marcou). Para chutar, aperte **Virar carta**. Dá para chutar até número + 1 cartas.
- Errou para o outro time ou num torcedor: passa a vez. Achou o **GOL CONTRA**: perde na hora.

## ✋ Stop da Bola
- 25 temas: jogador, jogador brasileiro, goleiro, defensor, meio-campista, atacante, lenda, campeão do mundo, clube brasileiro, clube estrangeiro, seleção, estádio, técnico, termo do futebol, campeonato, apelido de clube ou torcida, apelido de jogador, mascote, cidade com clube, narrador, árbitro, marca/chuteira/bola, posição, jogada ou drible, Kings League.
- O jogo confere sozinho cada resposta numa lista com milhares de nomes (aceita sem acento e com um errinho de digitação).
- Pontos por tema: **15** se só você acertou, **10** se a sua resposta é só sua mas outros também acertaram, **5** se alguém escreveu a mesma coisa.
- As respostas ficam em segredo: no fim da rodada aparece só o total de cada um.

## Estatísticas das cartas (partidas, gols, assistências, altura)
Os dados da Prancheta não têm essas estatísticas, então elas vêm de um script de navegador, igual aos que montaram a Prancheta:
1. Abra qualquer página do transfermarkt.com.br, aperte F12 e vá em **Console**.
2. Cole o conteúdo de `tools/scrape_estatisticas.js` e aperte Enter. Leva uns 5 minutos e baixa o arquivo `estatisticas.json`.
3. Coloque o `estatisticas.json` em `tools/`, rode `python tools/gerar_dados.py` e depois `python build.py`.

## Como está organizado
- `tools/gerar_dados.py` + `tools/listas.py`: geram `src/cartas.js` (cartas, palavras do Olheiro, temas) e `src/dicionario.js` (listas do Stop, ficam só no servidor) a partir dos dados do Prancheta FC e do Kings Leilão.
- `src/engine.js`: regras. `src/telas.js` e `src/app.js`: telas. `src/server.js`: salas. `src/conc.css`: visual.
- `python build.py` gera `docs/index.html` (site) e `server/worker.js` (servidor das salas).
- `node tests/test_game.js` roda partidas automáticas dos três jogos.

## Publicar
Site na Vercel (pasta `docs`), servidor das salas na Cloudflare (`wrangler.jsonc`, Worker `concentracao-salas`) e `publicar.bat` para enviar ao GitHub.
