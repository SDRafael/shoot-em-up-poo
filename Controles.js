class Controles {
  
  static config = null;
  
  constructor() {

  }

  static carregar(dadosJson) {
    this.config = dadosJson;
  }

  static lerJogador(nomeJogador) {
    if (!this.config || !this.config[nomeJogador]) {
      return { dx: 0, dy: 0, tiro: false };
    }

    const teclas = this.config[nomeJogador];
    let dx = 0;
    let dy = 0;

    if (this.estaPressionada(teclas.esquerda)) dx -= 1;
    if (this.estaPressionada(teclas.direita)) dx += 1;
    if (this.estaPressionada(teclas.cima)) dy -= 1;
    if (this.estaPressionada(teclas.baixo)) dy += 1;

    const tiro = this.estaPressionada(teclas.tiro);

    return { dx, dy, tiro };
  }

  static estaPressionada(tecla) {
    if (typeof tecla !== 'string' || tecla.length === 0) return false;

    const teclasDeNavegacao = {
      ArrowLeft: LEFT_ARROW,
      ArrowUp: UP_ARROW,
      ArrowRight: RIGHT_ARROW,
      ArrowDown: DOWN_ARROW
    };
    const codigo = teclasDeNavegacao[tecla]
      || (tecla.length === 1 ? tecla.toUpperCase().charCodeAt(0) : null);
    return codigo !== null && keyIsDown(codigo);
  }
}
