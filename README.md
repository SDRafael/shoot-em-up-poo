# Guardiões do Espaço

**Guardiões do Espaço** é um jogo arcade de tiro em nave, feito em JavaScript com programação orientada a objetos e p5.js. Controle a nave, sobreviva às ondas inimigas, colete melhorias e enfrente chefes que ficam mais frequentes conforme a pontuação avança.

## Como executar

É necessário ter Node.js instalado. Na pasta do projeto, instale as dependências e inicie o servidor local:

```sh
npm install
npm start
```

Abra no navegador o endereço informado pelo servidor. O jogo carrega p5.js por CDN e os controles de `controles.json` localmente.

## Controles

| Tecla | Ação |
| --- | --- |
| Setas | Mover a nave |
| Z | Disparar |
| Enter | Iniciar ou reiniciar |
| Esc | Pausar; na pausa, retomar |
| R | Reiniciar durante a pausa |
| H | Abrir as orientações durante a pausa |
| M | Sair para o menu durante a pausa |

Na pausa também é possível escolher as opções clicando nos botões. O arquivo `controles.json` guarda os mapeamentos; atualmente a partida lê as teclas de `jogador1`.

## Elementos do jogo

- **Nave do jogador (azul):** começa com 100 pontos de vida. Colisões com inimigos causam 20 de dano; projéteis comuns causam 10 e os do chefe causam 12. Há um intervalo de invulnerabilidade após cada dano recebido.
- **Inimigo comum (vermelho):** desce pela tela, dispara projéteis e é destruído com um acerto.
- **Inimigo especial (estrela roxa invertida):** tem 4 pontos de vida e dispara três projéteis em direções diferentes.
- **Chefe (grande, rosa/roxo):** tem 36 pontos de vida, movimenta-se horizontalmente e dispara uma salva de cinco projéteis em leque.
- **Projéteis do jogador (amarelos):** atingem inimigos e aumentam a pontuação quando os destroem.
- **Projéteis inimigos (vermelhos):** atingem a nave do jogador.
- **Power-ups:** os círculos mostram o efeito pelo símbolo e pela cor:
  - Verde `+`: recupera 25 pontos de vida, até o máximo de 100.
  - Amarelo `D`: ativa tiro duplo por 400 frames.
  - Azul `S`: ativa escudo por 300 frames e impede que a nave receba dano. Só pode aparecer com pontuação **acima de 500**.
- **HUD:** mostra a barra de vida, a pontuação, efeitos ativos e, durante a luta, a vida restante do chefe.

## Pontuação e progressão

| Inimigo derrotado | Pontos |
| --- | ---: |
| Inimigo comum | 10 |
| Inimigo especial | 50 |
| Chefe | 500 |

O primeiro chefe surge ao atingir 600 pontos. Depois de derrotá-lo, o próximo aparece quando a pontuação chegar a mais 600 pontos além do total registrado na derrota. Por exemplo, se o jogador tiver 1.100 pontos após derrotar o primeiro chefe, o próximo marco será 1.700.

Enquanto um chefe está na arena, os inimigos comuns deixam de aparecer: os comuns que já estavam na tela são removidos, e somente inimigos especiais podem acompanhá-lo. Após derrotar o chefe, as ondas de inimigos comuns voltam. Durante a luta, um power-up de escudo adicional aparece a cada 240 frames.

A partida termina quando a vida do jogador chega a zero. O menu de pausa permite retomar, reiniciar, consultar as orientações ou voltar ao menu principal.

## Classes do projeto

| Classe | Arquivo | Responsabilidade |
| --- | --- | --- |
| `Entidade` | `Entidade.js` | Classe base com posição, largura, altura e métodos de acesso compartilhados. |
| `Nave` | `Nave.js` | Representa a nave do jogador: movimentação, limites da tela, disparo, vida, dano e recuperação. |
| `Bala` | `Bala.js` | Representa projéteis do jogador ou dos inimigos; controla movimento vertical/diagonal, equipe e dano. |
| `Inimigo` | `Inimigo.js` | Define o inimigo comum, sua movimentação, vida e disparo. |
| `InimigoEspecial` | `Inimigo.js` | Especializa `Inimigo` com a estrela invertida, mais vida e disparo triplo diagonal. |
| `Chefe` | `Chefe.js` | Especializa `Inimigo` com mais vida, movimento horizontal, barra de vida e disparo em leque. |
| `PowerUp` | `PowerUp.js` | Representa e desenha melhorias coletáveis de vida, tiro duplo ou escudo. |
| `Colisor` | `Colisor.js` | Verifica a sobreposição retangular entre duas entidades. |
| `Controles` | `Controles.js` | Lê as teclas configuradas em `controles.json` e produz os comandos do jogador. |
| `Globais` | `Globais.js` | Guarda constantes de direção; é uma classe utilitária não usada pelo fluxo atual do jogo. |

## O papel de `sketch.js`

`sketch.js` é o ponto de coordenação do p5.js. Ele cria o canvas em tela cheia, carrega os controles, mantém o estado da partida e liga as classes ao loop do jogo:

1. `setup()` prepara a tela e cria a nave.
2. `draw()` redesenha o fundo e direciona a execução para o menu, as orientações, a partida, a pausa ou o Game Over.
3. `atualizarJogo()` avança o tempo da partida, lê os controles, cria inimigos e power-ups e atualiza colisões.
4. `atualizarBalas()` move os projéteis, aplica dano e pontua os inimigos derrotados.
5. As funções de desenho mostram a nave, os inimigos, os efeitos ativos e o HUD.
6. `keyPressed()` e `mousePressed()` tratam os comandos e botões dos menus.

O contador `tempoJogo` só avança enquanto a partida está ativa, então os efeitos temporários e os intervalos de surgimento também pausam junto com o jogo.
