class Nave extends Entidade {
  #velocidade;
  #mira;

  constructor(x, y, l, a, vel,mira) {
    super(x, y, l, a);
    this.#velocidade = vel;
    this.#mira = mira;
  }

  mover(sentido) {
    
    this.setPosX(this.getPosX() + sentido.dx * this.#velocidade);
    this.setPosY(this.getPosY() + sentido.dy * this.#velocidade);
  }

  atirar(){
    let larguraBala = 6;
    let alturaBala = 15;
    let centroX = this.getPosX() + this.getLargura() / 2 - larguraBala / 2;
    let topoY = this.getPosY() - alturaBala;

      return new Bala(centroX, topoY, larguraBala, alturaBala, 7);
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
}
