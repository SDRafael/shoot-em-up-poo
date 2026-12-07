class Chefe extends Inimigo {
  #energiaMaxima;
  #velocidadeEntrada;
  #direcaoHorizontal = 1;
  #ultimoTiro = 0;
  #intervaloTiro = 65;

  constructor(x, y, largura, altura, velocidade = 2.5, energia = 36) {
    super(x, y, largura, altura, velocidade, energia);
    this.#energiaMaxima = energia;
    this.#velocidadeEntrada = velocidade;
  }

  show() {
    const x = this.getPosX();
    const y = this.getPosY();
    const largura = this.getLargura();
    const altura = this.getAltura();

    stroke(255, 90, 150);
    strokeWeight(3);
    fill(92, 24, 85);
    beginShape();
    vertex(x + largura * 0.15, y);
    vertex(x + largura * 0.85, y);
    vertex(x + largura, y + altura * 0.42);
    vertex(x + largura * 0.82, y + altura);
    vertex(x + largura * 0.5, y + altura * 0.82);
    vertex(x + largura * 0.18, y + altura);
    vertex(x, y + altura * 0.42);
    endShape(CLOSE);
    noStroke();
    fill(255, 75, 125);
    ellipse(x + largura * 0.5, y + altura * 0.48, largura * 0.25, altura * 0.3);
  }

  mover() {
    if (this.getPosY() < 60) {
      this.setPosY(Math.min(60, this.getPosY() + this.#velocidadeEntrada));
      return;
    }

    const proximaPosicao = this.getPosX() + this.#direcaoHorizontal * 2;
    if (proximaPosicao <= 0 || proximaPosicao + this.getLargura() >= width) {
      this.#direcaoHorizontal *= -1;
    }
    this.setPosX(this.getPosX() + this.#direcaoHorizontal * 2);
  }

  podeAtirar(tempoAtual) {
    if (tempoAtual - this.#ultimoTiro < this.#intervaloTiro) return false;
    this.#ultimoTiro = tempoAtual;
    return true;
  }

  atirar() {
    const largura = 9;
    const x = this.getPosX() + this.getLargura() / 2 - largura / 2;
    const y = this.getPosY() + this.getAltura() - 8;
    const direcoes = [-1, -0.5, 0, 0.5, 1];
    return direcoes.map(direcaoX =>
      new Bala(x, y, largura, 15, 4.5, 12, 1, 'inimigo', direcaoX)
    );
  }

  getEnergiaMaxima() {
    return this.#energiaMaxima;
  }
}
