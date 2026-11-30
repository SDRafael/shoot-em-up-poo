class Nave extends Entidade {
  #velocidade;

  constructor(x, y, l, a, vel) {
    super(x, y, l, a);
    this.#velocidade = vel;
  }

  mover(sentido) {
    if (sentido == 'e') {
      this.setPosX(this.getPosX() - this.#velocidade);
    }
    if (sentido == 'd') {
      this.setPosX(this.getPosX() + this.#velocidade);
    }
    if (sentido == 'c') {
      this.setPosY(this.getPosY() - this.#velocidade);
    }
    if (sentido == 'b') {
      this.setPosY(this.getPosY() + this.#velocidade);
    }
  }

  setVelocidade(v) {
    this.#velocidade = v;
  }

  getVelocidade() {
    return this.#velocidade;
  }
}
