class PowerUp extends Entidade {
  #tipo;

  constructor(x, y, largura, altura, tipo) {
    super(x, y, largura, altura);
    this.#tipo = tipo;
  }

  show() {
    noStroke();
    const cores = {
      vida: color(70, 235, 145),
      tiro: color(255, 205, 75),
      escudo: color(75, 190, 255)
    };
    const simbolos = { vida: '+', tiro: 'D', escudo: 'S' };
    fill(cores[this.#tipo]);
    ellipse(
      this.getPosX() + this.getLargura() / 2,
      this.getPosY() + this.getAltura() / 2,
      this.getLargura(),
      this.getAltura()
    );
    fill(15, 25, 40);
    textAlign(CENTER, CENTER);
    textSize(18);
    text(
      simbolos[this.#tipo],
      this.getPosX() + this.getLargura() / 2,
      this.getPosY() + this.getAltura() / 2
    );
  }

  mover() {
    this.setPosY(this.getPosY() + 2);
  }

  getTipoPowerUp() {
    return this.#tipo;
  }
}
