class Nave extends Entidade {
  #velocidade;
  #mira;
  #energia;

  constructor(x, y, l, a, vel, mira = null, energia = 100) {
    super(x, y, l, a);
    this.#velocidade = vel;
    this.#mira = mira;
    this.#energia = energia;
  }

  show() {
    noStroke();
    fill(90, 215, 255);
    triangle(
      this.getPosX() + this.getLargura() / 2, this.getPosY(),
      this.getPosX(), this.getPosY() + this.getAltura(),
      this.getPosX() + this.getLargura(), this.getPosY() + this.getAltura()
    );
    fill(225, 250, 255);
    rect(this.getPosX() + this.getLargura() / 2 - 4, this.getPosY() + 12, 8, 15, 3);
  }

  mover(sentido) {
    this.setPosX(this.getPosX() + sentido.dx * this.#velocidade);
    this.setPosY(this.getPosY() + sentido.dy * this.#velocidade);
  }

  limitarMovimento(larguraTela, alturaTela) {
    this.setPosX(constrain(this.getPosX(), 0, larguraTela - this.getLargura()));
    this.setPosY(constrain(this.getPosY(), 0, alturaTela - this.getAltura()));
  }

  atirar() {
    const larguraBala = 6;
    const alturaBala = 15;
    const centroX = this.getPosX() + this.getLargura() / 2 - larguraBala / 2;
    const topoY = this.getPosY() - alturaBala;
    return new Bala(centroX, topoY, larguraBala, alturaBala, 7, 1, -1, 'jogador');
  }

  setVelocidade(v) {
    this.#velocidade = v;
  }

  getVelocidade() {
    return this.#velocidade;
  }

  setMira(m){
    this.#mira = m;
  }
  
  getMira(){
    return this.#mira;
  }

  receberDano(dano) {
    this.#energia = Math.max(0, this.#energia - dano);
  }

  recuperarEnergia(valor) {
    this.#energia = Math.min(100, this.#energia + valor);
  }

  getEnergia() {
    return this.#energia;
  }
}
