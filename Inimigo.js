class Inimigo extends Entidade {
  #velocidade;
  #energia;
  #ultimoTiro = 0;
  #intervaloTiro = 105;

  constructor(x, y, largura, altura, velocidade = 1.5, energia = 1) {
    super(x, y, largura, altura);
    this.#velocidade = velocidade;
    this.#energia = energia;
  }

  show() {
    noStroke();
    fill(255, 105, 115);
    triangle(
      this.getPosX(), this.getPosY(),
      this.getPosX() + this.getLargura(), this.getPosY(),
      this.getPosX() + this.getLargura() / 2, this.getPosY() + this.getAltura()
    );
    fill(255, 210, 210);
    rect(this.getPosX() + 8, this.getPosY() + 8, this.getLargura() - 16, 5, 2);
  }

  mover() {
    this.setPosY(this.getPosY() + this.#velocidade);
  }

  podeAtirar(frameAtual) {
    if (frameAtual - this.#ultimoTiro < this.#intervaloTiro) return false;
    this.#ultimoTiro = frameAtual;
    return true;
  }

  atirar() {
    const largura = 6;
    return [new Bala(
      this.getPosX() + this.getLargura() / 2 - largura / 2,
      this.getPosY() + this.getAltura(),
      largura,
      13,
      4,
      10,
      1,
      'inimigo'
    )];
  }

  receberDano(dano) {
    this.#energia = Math.max(0, this.#energia - dano);
  }

  getEnergia() {
    return this.#energia;
  }
}
