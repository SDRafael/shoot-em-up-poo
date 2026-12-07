/**
 * Coordena os estados, atualizações e desenhos do jogo usando o loop do p5.js.
 * Os estados possíveis são inicio, instrucoes, jogando, pausado e gameover.
 * `tempoJogo` avança apenas durante a partida, pausando também os temporizadores.
 * As entidades ativas ficam nos arrays de inimigos, balas e power-ups.
 */
let jogador;
let inimigos = [];
let balas = [];
let powerUps = [];
let estado = 'inicio';
let estadoAnteriorInstrucoes = 'inicio';
let botoesAtivos = [];
let pontuacao = 0;
let tempoJogo = 0;
let ultimoTiro = 0;
let ultimoInimigo = 0;
let ultimoPowerUp = 0;
let ultimoEscudoDuranteChefe = 0;
let proximoInimigoEspecial = 0;
let ultimaColisaoJogador = -Infinity;
let tiroDuploAte = 0;
let escudoAte = 0;
let proximoChefe = 600;

/**
 * Cria o canvas em tela cheia, carrega os controles e prepara a nave do jogador.
 */
async function setup() {
  createCanvas(windowWidth, windowHeight).parent('game');
  textFont('monospace');

  const dadosControles = await loadJSON('controles.json');
  Controles.carregar(dadosControles);
  jogador = new Nave(width / 2 - 22, height - 90, 44, 38, 5, null, 100);
}

/**
 * Desenha o quadro atual e só atualiza a simulação quando o jogo está ativo.
 */
function draw() {
  botoesAtivos = [];
  desenharFundoArcade();
  if (!jogador) return;

  if (estado === 'inicio') {
    desenharMenuInicial();
  } else if (estado === 'instrucoes') {
    desenharInstrucoes();
  } else if (estado === 'gameover') {
    desenharJogo();
    desenharGameOver();
  } else {
    if (estado === 'jogando') atualizarJogo();
    desenharJogo();
    if (estado === 'pausado') desenharMenuPausa();
  }
}

/**
 * Ajusta o canvas à janela e mantém a nave dentro dos novos limites.
 */
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  if (jogador) jogador.limitarMovimento(width, height);
}

function desenharFundoArcade() {
  background(5, 7, 22);
  noStroke();
  for (let i = 0; i < 72; i++) {
    const x = (i * 137 + 19) % width;
    const velocidade = (i % 3) + 1;
    const y = (i * 83 + tempoJogo * velocidade * 0.35) % height;
    fill(i % 5 === 0 ? color(70, 220, 255, 190) : color(110, 135, 190, 130));
    rect(x, y, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1);
  }

  stroke(20, 42, 75, 110);
  strokeWeight(1);
  for (let x = 0; x < width; x += 48) line(x, 0, x, height);
  for (let y = 0; y < height; y += 48) line(0, y, width, y);
  noStroke();
}

/**
 * Avança a simulação, controla disparos e ondas, inicia chefes e processa colisões.
 * Enquanto há um chefe ativo, só surgem inimigos especiais e escudos extras.
 */
function atualizarJogo() {
  tempoJogo++;
  const comando = Controles.lerJogador('jogador1');
  jogador.mover(comando);
  jogador.limitarMovimento(width, height);

  if (comando.tiro && tempoJogo - ultimoTiro >= 12) {
    if (tempoJogo < tiroDuploAte) {
      for (const deslocamento of [-12, 12]) {
        const bala = jogador.atirar();
        bala.setPosX(jogador.getPosX() + jogador.getLargura() / 2 + deslocamento - bala.getLargura() / 2);
        balas.push(bala);
      }
    } else {
      balas.push(jogador.atirar());
    }
    ultimoTiro = tempoJogo;
  }

  let chefeAtivo = inimigos.some(inimigo => inimigo instanceof Chefe);
  if (pontuacao >= proximoChefe && !chefeAtivo) {
    inimigos = inimigos.filter(inimigo => inimigo instanceof InimigoEspecial);
    inimigos.push(new Chefe(width / 2 - 70, -100, 140, 88, 2.5, 36));
    ultimoEscudoDuranteChefe = tempoJogo;
    chefeAtivo = true;
  }

  if (chefeAtivo) {
    if (tempoJogo >= proximoInimigoEspecial) {
      inimigos.push(criarInimigoEspecial());
    }
  } else {
    if (tempoJogo - ultimoInimigo >= 55) {
      inimigos.push(criarInimigo());
      ultimoInimigo = tempoJogo;
    }

    if (tempoJogo % 150 === 0 && inimigos.length < 5) {
      inimigos.push(criarInimigo());
    }
  }

  if (tempoJogo - ultimoPowerUp >= 700) {
    powerUps.push(criarPowerUp());
    ultimoPowerUp = tempoJogo;
  }

  if (chefeAtivo && tempoJogo - ultimoEscudoDuranteChefe >= 240) {
    powerUps.push(new PowerUp(random(35, width - 65), -24, 28, 28, 'escudo'));
    ultimoEscudoDuranteChefe = tempoJogo;
  }

  atualizarInimigos();
  atualizarBalas();
  atualizarPowerUps();

  if (jogador.getEnergia() <= 0) estado = 'gameover';
}

/**
 * Cria um inimigo comum ou, quando o intervalo vence, delega ao especial.
 */
function criarInimigo() {
  if (tempoJogo >= proximoInimigoEspecial) {
    return criarInimigoEspecial();
  }
  const x = random(20, width - 60);
  return new Inimigo(x, -32, 38, 30, random(1.2, 2), 1);
}

/**
 * Cria a estrela inimiga e agenda o próximo surgimento de um especial.
 */
function criarInimigoEspecial() {
  proximoInimigoEspecial = tempoJogo + 330;
  return new InimigoEspecial(random(20, width - 60), -42, 48, 42, 1.1, 4);
}

/**
 * Sorteia uma melhoria; o escudo só entra na lista após 500 pontos.
 */
function criarPowerUp() {
  const tipos = pontuacao > 500 ? ['vida', 'tiro', 'escudo'] : ['vida', 'tiro'];
  return new PowerUp(random(35, width - 65), -24, 28, 28, random(tipos));
}

/**
 * Move inimigos, dispara seus projéteis e verifica colisões com o jogador.
 */
function atualizarInimigos() {
  for (let i = inimigos.length - 1; i >= 0; i--) {
    const inimigo = inimigos[i];
    inimigo.mover();

    if (inimigo.podeAtirar(tempoJogo)) {
      balas.push(...inimigo.atirar());
    }

    if (Colisor.verificar(inimigo, jogador)) {
      causarDanoJogador(20);
      if (!(inimigo instanceof Chefe)) {
        inimigos.splice(i, 1);
        continue;
      }
    }

    if (inimigo.getPosY() > height) inimigos.splice(i, 1);
  }
}

/**
 * Move projéteis, aplica dano e pontua inimigos derrotados.
 * Ao derrotar um chefe, define o próximo marco 600 pontos acima da pontuação final.
 */
function atualizarBalas() {
  let chefeDerrotado = false;

  for (let i = balas.length - 1; i >= 0; i--) {
    const bala = balas[i];
    bala.automover();

    if (bala.foraDaTela()) {
      balas.splice(i, 1);
      continue;
    }

    if (bala.getEquipe() === 'jogador') {
      for (let j = inimigos.length - 1; j >= 0; j--) {
        if (Colisor.verificar(bala, inimigos[j])) {
          inimigos[j].receberDano(bala.getDano());
          balas.splice(i, 1);
          if (inimigos[j].getEnergia() <= 0) {
            if (inimigos[j] instanceof Chefe) {
              pontuacao += 500;
              chefeDerrotado = true;
              ultimoInimigo = tempoJogo;
            } else if (inimigos[j] instanceof InimigoEspecial) {
              pontuacao += 50;
            } else {
              pontuacao += 10;
            }
            inimigos.splice(j, 1);
          }
          break;
        }
      }
    } else if (Colisor.verificar(bala, jogador)) {
      causarDanoJogador(bala.getDano());
      balas.splice(i, 1);
    }
  }

  if (chefeDerrotado) proximoChefe = pontuacao + 600;
}

/**
 * Aplica o efeito do power-up coletado e remove itens consumidos ou fora da tela.
 */
function atualizarPowerUps() {
  for (let i = powerUps.length - 1; i >= 0; i--) {
    const powerUp = powerUps[i];
    powerUp.mover();

    if (Colisor.verificar(powerUp, jogador)) {
      if (powerUp.getTipoPowerUp() === 'vida') {
        jogador.recuperarEnergia(25);
      } else if (powerUp.getTipoPowerUp() === 'tiro') {
        tiroDuploAte = tempoJogo + 400;
      } else if (powerUp.getTipoPowerUp() === 'escudo') {
        escudoAte = tempoJogo + 300;
      }
      powerUps.splice(i, 1);
    } else if (powerUp.getPosY() > height) {
      powerUps.splice(i, 1);
    }
  }
}

/**
 * Aplica dano respeitando o escudo temporário e a janela de invulnerabilidade.
 */
function causarDanoJogador(dano) {
  if (tempoJogo < escudoAte || tempoJogo - ultimaColisaoJogador < 45) return;
  jogador.receberDano(dano);
  ultimaColisaoJogador = tempoJogo;
}

/**
 * Desenha entidades, efeitos ativos, pontuação, vida e a barra do chefe.
 */
function desenharJogo() {
  for (const powerUp of powerUps) powerUp.show();
  for (const inimigo of inimigos) inimigo.show();
  for (const bala of balas) bala.show();
  jogador.show();
  if (tempoJogo < escudoAte) {
    noFill();
    stroke(75, 190, 255);
    strokeWeight(3);
    ellipse(
      jogador.getPosX() + jogador.getLargura() / 2,
      jogador.getPosY() + jogador.getAltura() / 2,
      jogador.getLargura() + 22,
      jogador.getAltura() + 22
    );
    noStroke();
  }

  const margem = 24;
  const larguraBarra = Math.min(230, width * 0.28);
  noStroke();
  fill(88, 225, 255);
  textSize(13);
  textAlign(LEFT, TOP);
  text('PLAYER 1  /  VIDA', margem, margem);
  noFill();
  stroke(88, 225, 255);
  rect(margem, margem + 22, larguraBarra, 15, 3);
  noStroke();
  fill(jogador.getEnergia() > 30 ? color(80, 255, 170) : color(255, 75, 100));
  rect(margem + 2, margem + 24, (larguraBarra - 4) * jogador.getEnergia() / 100, 11, 2);

  textAlign(RIGHT, TOP);
  fill(255, 220, 95);
  textSize(18);
  text(`SCORE  ${String(pontuacao).padStart(6, '0')}`, width - margem, margem);

  const chefe = inimigos.find(inimigo => inimigo instanceof Chefe);
  if (chefe) {
    const larguraBarraChefe = Math.min(220, width * 0.32);
    textAlign(CENTER, TOP);
    fill(255, 95, 155);
    textSize(11);
    text('BOSS', width / 2, margem);
    noStroke();
    fill(45, 20, 45);
    rect(width / 2 - larguraBarraChefe / 2, margem + 16, larguraBarraChefe, 10, 3);
    fill(255, 65, 125);
    rect(width / 2 - larguraBarraChefe / 2 + 1, margem + 17,
      (larguraBarraChefe - 2) * chefe.getEnergia() / chefe.getEnergiaMaxima(), 8, 2);
  }

  let statusY = margem + 42;
  textAlign(LEFT, BOTTOM);
  fill(130, 170, 210);
  textSize(12);
  text('SETAS: MOVER   Z: DISPARAR', margem, height - margem);
  textAlign(RIGHT, BOTTOM);
  text('ESC: PAUSAR', width - margem, height - margem);
  if (tempoJogo < escudoAte) {
    textAlign(LEFT, TOP);
    fill(75, 190, 255);
    text('ESCUDO ATIVO', margem, statusY);
    statusY += 16;
  }
  if (tempoJogo < tiroDuploAte) {
    textAlign(LEFT, TOP);
    fill(255, 220, 95);
    text('TIRO DUPLO ATIVO', margem, statusY);
  }
}

/**
 * Desenha as telas de navegação; os botões registram ações para clique.
 */
function desenharMenuInicial() {
  desenharPainel(width / 2, height / 2, Math.min(540, width - 32), Math.min(460, height - 32));
  textAlign(CENTER, CENTER);
  noStroke();
  fill(75, 235, 255);
  textSize(constrain(width / 18, 24, 46));
  text('GUARDIÕES DO ESPAÇO', width / 2, height / 2 - 125);
  fill(255, 100, 220);
  textSize(13);
  text('ARCADE  //  DEFENDA A GALÁXIA', width / 2, height / 2 - 83);
  fill(205, 220, 245);
  textSize(14);
  text('Destrua as naves. Sobreviva às ondas.', width / 2, height / 2 - 48);

  const largura = Math.min(330, width - 64);
  desenharBotao('INICIAR JOGO', width / 2 - largura / 2, height / 2 + 2, largura, 52, 'iniciar');
  desenharBotao('COMO JOGAR', width / 2 - largura / 2, height / 2 + 68, largura, 52, 'instrucoes');
  fill(105, 130, 175);
  textSize(11);
  text('ENTER PARA INICIAR', width / 2, height / 2 + 150);
}

function desenharMenuPausa() {
  noStroke();
  fill(3, 5, 18, 205);
  rect(0, 0, width, height);
  desenharPainel(width / 2, height / 2, Math.min(490, width - 32), Math.min(520, height - 32));

  textAlign(CENTER, CENTER);
  fill(75, 235, 255);
  textSize(32);
  text('PAUSADO', width / 2, height / 2 - 190);
  fill(135, 155, 195);
  textSize(11);
  text('ESC PARA RETOMAR', width / 2, height / 2 - 160);

  const largura = Math.min(320, width - 64);
  const inicioY = height / 2 - 125;
  desenharBotao('CONTINUAR', width / 2 - largura / 2, inicioY, largura, 48, 'retomar');
  desenharBotao('REINICIAR PARTIDA', width / 2 - largura / 2, inicioY + 60, largura, 48, 'reiniciar');
  desenharBotao('COMO JOGAR', width / 2 - largura / 2, inicioY + 120, largura, 48, 'instrucoes');
  desenharBotao('SAIR PARA O MENU', width / 2 - largura / 2, inicioY + 180, largura, 48, 'menu');
}

function desenharInstrucoes() {
  desenharPainel(width / 2, height / 2, Math.min(650, width - 32), Math.min(510, height - 32));
  textAlign(CENTER, CENTER);
  noStroke();
  fill(75, 235, 255);
  textSize(30);
  text('COMO JOGAR', width / 2, height / 2 - 205);

  const margem = Math.min(52, width * 0.1);
  const texto = [
    'SETAS   Mover a nave',
    'Z       Disparar',
    'ESC     Pausar e abrir o menu',
    '',
    'Desvie das naves e dos projéteis inimigos.',
    'A estrela roxa tem mais vida e dispara em',
    'três direções. Destrua-a para ganhar pontos.',
    '',
    'Colete o power-up verde para recuperar vida',
    'e o amarelo para ativar o tiro duplo.',
    'Acima de 500 pontos, pode surgir um escudo.',
    'O primeiro chefe surge aos 600 pontos; os',
    'próximos, 600 pontos após derrotar o anterior.',
    'Durante a luta, só surgem inimigos especiais',
    'e escudos extras aparecem com mais frequência.'
  ].join('\n');
  textAlign(LEFT, TOP);
  fill(210, 225, 250);
  textSize(constrain(width / 68, 12, 16));
  text(texto, width / 2 - Math.min(245, width / 2 - margem), height / 2 - 150,
    Math.min(490, width - margem * 2));

  const largura = Math.min(300, width - 64);
  desenharBotao('VOLTAR', width / 2 - largura / 2, height / 2 + 155, largura, 50, 'voltar');
}

function desenharGameOver() {
  noStroke();
  fill(3, 5, 18, 215);
  rect(0, 0, width, height);
  desenharPainel(width / 2, height / 2, Math.min(520, width - 32), Math.min(400, height - 32));
  textAlign(CENTER, CENTER);
  fill(255, 85, 115);
  textSize(40);
  text('FIM DE JOGO', width / 2, height / 2 - 105);
  fill(255, 220, 95);
  textSize(18);
  text(`SCORE  ${String(pontuacao).padStart(6, '0')}`, width / 2, height / 2 - 60);
  const largura = Math.min(320, width - 64);
  desenharBotao('JOGAR NOVAMENTE', width / 2 - largura / 2, height / 2 - 20, largura, 50, 'reiniciar');
  desenharBotao('VOLTAR AO MENU', width / 2 - largura / 2, height / 2 + 45, largura, 50, 'menu');
}

function desenharPainel(centroX, centroY, largura, altura) {
  rectMode(CENTER);
  stroke(255, 65, 210);
  strokeWeight(2);
  fill(8, 12, 34, 245);
  rect(centroX, centroY, largura, altura, 8);
  stroke(65, 220, 255, 160);
  strokeWeight(1);
  noFill();
  rect(centroX, centroY, largura - 12, altura - 12, 5);
  rectMode(CORNER);
  noStroke();
}

function desenharBotao(rotulo, x, y, largura, altura, acao) {
  const hover = mouseX >= x && mouseX <= x + largura && mouseY >= y && mouseY <= y + altura;
  stroke(hover ? 255 : 70, hover ? 90 : 205, hover ? 220 : 255);
  strokeWeight(hover ? 2 : 1);
  fill(hover ? color(50, 40, 100, 240) : color(15, 25, 55, 240));
  rect(x, y, largura, altura, 4);
  noStroke();
  fill(hover ? 255 : color(100, 225, 255));
  textAlign(CENTER, CENTER);
  textSize(14);
  text(rotulo, x + largura / 2, y + altura / 2);
  botoesAtivos.push({ x, y, largura, altura, acao });
}

/**
 * Reinicia os dados da partida e retorna o estado para jogo ativo.
 */
function iniciarJogo() {
  jogador = new Nave(width / 2 - 22, height - 90, 44, 38, 5, null, 100);
  inimigos = [];
  balas = [];
  powerUps = [];
  pontuacao = 0;
  ultimoTiro = tempoJogo;
  ultimoInimigo = tempoJogo;
  ultimoPowerUp = tempoJogo;
  ultimoEscudoDuranteChefe = tempoJogo;
  proximoInimigoEspecial = tempoJogo + 330;
  ultimaColisaoJogador = -Infinity;
  tiroDuploAte = 0;
  escudoAte = 0;
  proximoChefe = 600;
  estado = 'jogando';
}

/**
 * Guarda a tela atual para que as orientações retornem ao menu ou à pausa.
 */
function abrirInstrucoes() {
  estadoAnteriorInstrucoes = estado;
  estado = 'instrucoes';
}

/**
 * Executa a ação associada ao botão selecionado no menu atual.
 */
function executarAcaoBotao(acao) {
  if (acao === 'iniciar' || acao === 'reiniciar') {
    iniciarJogo();
  } else if (acao === 'instrucoes') {
    abrirInstrucoes();
  } else if (acao === 'retomar') {
    estado = 'jogando';
  } else if (acao === 'menu') {
    estado = 'inicio';
  } else if (acao === 'voltar') {
    estado = estadoAnteriorInstrucoes;
  }
}

/**
 * Trata atalhos de início, pausa, reinício, menu e orientações.
 */
function keyPressed() {
  if (keyCode === ESCAPE) {
    if (estado === 'jogando') estado = 'pausado';
    else if (estado === 'pausado') estado = 'jogando';
    else if (estado === 'instrucoes') estado = estadoAnteriorInstrucoes;
    return false;
  }

  if (keyCode === ENTER) {
    if (estado === 'inicio' || estado === 'gameover') iniciarJogo();
    else if (estado === 'pausado') estado = 'jogando';
    else if (estado === 'instrucoes') estado = estadoAnteriorInstrucoes;
  } else if (estado === 'pausado' && key.toLowerCase() === 'r') {
    iniciarJogo();
  } else if (estado === 'pausado' && key.toLowerCase() === 'm') {
    estado = 'inicio';
  } else if (estado === 'pausado' && key.toLowerCase() === 'h') {
    abrirInstrucoes();
  }

  return false;
}

/**
 * Localiza o botão clicado entre os botões desenhados no quadro atual.
 */
function mousePressed() {
  for (const botao of botoesAtivos) {
    if (mouseX >= botao.x && mouseX <= botao.x + botao.largura
      && mouseY >= botao.y && mouseY <= botao.y + botao.altura) {
      executarAcaoBotao(botao.acao);
      return;
    }
  }
}
