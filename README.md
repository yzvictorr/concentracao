# Concentração 🌙🃏

A resenha antes do jogo: cinco jogos de futebol num site só, para jogar online com os amigos, cada um no próprio celular. De 2 a 16 pessoas por sala. O anfitrião cria a sala, manda o link e escolhe o jogo lá dentro. Quando uma partida acaba, todo mundo volta para a mesma sala e pode escolher outro jogo.

🌐 **Jogar:** https://concentracao-jogo.vercel.app

🧱 **Todos os jogos da turma:** https://central-da-resenha.vercel.app (o botão no topo da página inicial leva até lá)

## 🃏 Super Trunfo
- Cartas com dados de verdade: overall, partidas oficiais, gols, assistências, títulos, valor de mercado e altura. Cada carta mostra a foto do jogador, o escudo, a bandeira, a liga, a camisa do clube e a prateleira de títulos. As fotos da Kings League vêm do [Kings League Scout](https://klscout.netlify.app/).
- 9 baralhos: Craques do mundo, Brasileirão, Brasileiros, Promessas, Premier League, Sul-Americanos e **Kings League** (overall, ataque, defesa, decisivo, partidas, gols e altura), **Copas do Mundo** e **Várzea** (veja os pacotes).
- As cartas têm código em ordem de força, como no Super Trunfo de verdade: o **SUPER TRUNFO** é a melhor, depois A1, A2, A3… e assim até a letra D.
- Quem está na vez escolhe o atributo. O maior valor leva as cartas de todo mundo. Empate vai para o monte.
- O **SUPER TRUNFO** ganha de todas, menos das cartas com **A** no código.

## 🔎 Olheiro
- Dois times (Vermelho e Azul), cada um com um olheiro. Mínimo de 2 pessoas por time. Cada um escolhe o seu time, ou o anfitrião aperta **Sortear os times**.
- As cartas de jogadores mostram a foto do jogador (com o escudo do clube), e as de lendas também: 348 das 349 têm foto. Só Sérgio Ricardo ainda usa um retrato desenhado.
- Fotos do Wikimedia Commons, recortadas no rosto: Neto (Ricardo Stuckert/PR e tales.ebner, CC BY 3.0 BR), Barbosa (acervo do C.R. Vasco da Gama, domínio público), Castilho e Obdulio Varela (domínio público).
- 9 modos de tabuleiro: Tudo misturado, Futebol brasileiro, Futebol internacional, Lendas, Resenha (gírias e jogadas) e Kings League (jogadores, presidentes e times da Kings do mundo todo), além dos pacotes Várzea, Copas do Mundo e Anos 2000.
- O olheiro dá uma dica de uma palavra e um número. Tocar numa carta só marca (o time vê quem marcou). Para chutar, aperte **Virar carta**. Dá para chutar até número + 1 cartas.
- Errou para o outro time ou num torcedor: passa a vez. Achou o **GOL CONTRA**: perde na hora.

## 📦 Pacotes
Trocam as cartas e o visual, nunca as regras. O anfitrião escolhe na sala.

| Pacote | Olheiro | Espião | Super Trunfo | Quem sou eu? |
|---|---|---|---|---|
| 🟤 **Várzea** | 94 cartas (terrão, churrasquinho, juiz ladrão) | 12 lugares | 44 personagens inventados: canelada, barriga, resenha, fôlego, atraso e gols que jura ter feito | não tem |
| 🏆 **Copas do Mundo** | 97 cartas (heróis, mascotes, bolas, momentos) | 12 lugares | 111 craques: gols, jogos, gols por jogo, Copas disputadas e vencidas | Heróis das Copas |
| 📼 **Anos 2000** | 95 cartas (penta, videogame, Orkut) | 12 lugares | não tem | 69 craques da década |

As cartas de jogadores mostram a **foto** de cada um (Transfermarkt): os 111 das Copas, os 69 dos Anos 2000 e as 48 cartas de jogador do Olheiro. Os personagens da Várzea são inventados, então cada um tem uma **caricatura** desenhada pelo jogo. A lista de fotos fica em `tools/fotos_pacotes.json`.

Os números das Copas são reais, até a final de 2026, tirados da [lista de artilheiros da Wikipédia](https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_top_goalscorers) (CC BY-SA). O baralho reúne quem fez 5 gols ou mais em Copas. Para mudar um pacote, edite `tools/gerar_pacotes.py` e rode `python3 tools/gerar_pacotes.py && python3 build.py`.

## ✋ Stop da Bola
- 25 temas: jogador, jogador brasileiro, goleiro, defensor, meio-campista, atacante, lenda, campeão do mundo, clube brasileiro, clube estrangeiro, seleção, estádio, técnico, termo do futebol, campeonato, apelido de clube ou torcida, apelido de jogador, mascote, cidade com clube, narrador, árbitro, marca/chuteira/bola, posição, jogada ou drible, Kings League.
- O jogo confere sozinho cada resposta numa lista com milhares de nomes (aceita sem acento e com um errinho de digitação).
- Pontos por tema: **15** se só você acertou, **10** se a sua resposta é só sua mas outros também acertaram, **5** se alguém escreveu a mesma coisa.
- As respostas ficam em segredo: no fim da rodada aparece só o total de cada um.

## 🕵️ Quem sou eu?
- Cada rodada um jogador adivinha: todo mundo vê o craque, menos ele.
- Ele faz até 12 perguntas de sim ou não, os outros respondem com os botões, e ele tem 3 chutes.
- Craques do mundo, do Brasileirão, brasileiros, **Heróis das Copas** ou **Anos 2000**.
- Quanto menos perguntas, mais pontos. Quem respondeu ganha +1 quando ele acerta.

## 🥷 Espião no Estádio
- De 3 a 12 jogadores. Todo mundo recebe o mesmo lugar (por exemplo "Final da Libertadores no Maracanã" ou "Vestiário depois de tomar de 7") e um papel nele. O espião não sabe onde está.
- Quem está na vez escolhe alguém e faz uma pergunta. Quem responde passa a perguntar. Responda sem entregar o lugar, mas sem parecer perdido.
- Qualquer um pode **acusar** uma vez por rodada: se todos os outros concordarem, o acusado é revelado.
- O espião pode **chutar o lugar** a qualquer momento, na lista de lugares (28 no padrão, 12 em cada pacote). Errou, os agentes ganham.
- Quando o tempo acaba (5, 8 ou 10 minutos), todo mundo vota. Empate salva o espião.
- Pontos: espião que escapa ganha 2 (4 se acertar o lugar). Se o espião for pego, cada agente ganha 1 e quem acusou ganha mais 1.
- Cada um vira espião uma vez antes de alguém repetir.
- **Dois espiões** (opcional, 7 jogadores ou mais): eles não se conhecem. Se um for pego, o outro ganha 2 pontos por ter escapado.
- **Locais da galera** (opcional): o anfitrião cria lugares próprios (o bar de sempre, a pelada de quinta) e joga com eles misturados aos do jogo, ou só com eles (pelo menos 6).
- A carta secreta é uma credencial de estádio; o espião recebe a credencial preta.

## ✨ Em todos os jogos
- **Dicas** na primeira partida, para quem nunca jogou.
- **Revanche** no fim da partida, sem precisar montar a sala de novo.
- **Cenas de tela cheia** para o título e para o gol contra do Olheiro. Um toque pula.
- **Imagem do resultado** para mandar no WhatsApp, com o campeão, a classificação e os prêmios da partida.

## Logo
Uma placa de hotel antigo em verde e dourado, com as cartas em leque e o ás de bola. O desenho fica em `src/app.js` (`MARCA` e `LOGO`) e os ícones em `src/icons/` e `docs/`.
