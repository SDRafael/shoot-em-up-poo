let n1,n2, b, tiro, municao = [];
async function setup() {
  createCanvas(400, 400);

  const dadosControles = await loadJSON('controles.json');
  Controles.carregar(dadosControles);
  
  n1 = new Nave(200, 200, 50, 50, 3);
  n2 = new Nave(200, 100, 50, 50, 3);
  b = new Bala(n1.getPosX(), n1.getPosY());
  tiro = false;
}

function draw() {
  background(220);
  if (!n1 || !n2) return;
  const cmd1 = Controles.lerJogador('jogador1')
  const cmd2 = Controles.lerJogador('jogador2')
  n1.show();
  n1.mover(cmd1);
  n2.show();
  n2.mover(cmd2);

  if (cmd1.tiro) {
    const novaBala = n1.atirar();
    if (novaBala) municao.push(novaBala);
  }

  if (cmd1.tiro) {
    const novaBala = n1.atirar();
    if (novaBala) municao.push(novaBala);
  }


  for (let i = municao.length - 1; i >= 0; i--) {
    municao[i].automover(1,"x");
    municao[i].show();

    if (municao[i].foraDaTela()) {
      municao.splice(i, 1);
    }
  }
}
