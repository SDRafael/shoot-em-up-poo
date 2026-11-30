let n1;
function setup() {
  createCanvas(400, 400);
  // Help blind or low-vision users understand your sketch
  describe('A 400 by 400 pixel gray canvas.');
  n1 = new Nave(200, 200, 50, 50, 3);
}

function draw() {
  background(220);
  n1.show();
  let sentido;
  /*if (key === 'a') {
    //tecla A
    sentido = 'e';
  }
  if (key === 'd') {
    //tecla D
    sentido = 'd';
  }
  /*if(key ==='ArrowLeft'){//tecla esqueda
    sentido2 = "e";
  }
  if(key ==='ArrowRight'){//tecla direita
    sentido2 = "d";
  }*/
  n1.mover(Controles.lerJogador1());
}
