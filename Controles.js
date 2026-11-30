class Controles {
  constructor() {}

  static lerJogador1() {
    if (key === 'a') return 'e'; // A
    if (key === 'd') return 'd'; // D
    if (key === 'w') return 'c'; // W
    if (key === 's') return 'b'; // S
    //return null;
  }

  // Jogador 2 (Setas)
  static lerJogador2() {
    if (keyIsDown(LEFT_ARROW)) return 'e';
    if (keyIsDown(RIGHT_ARROW)) return 'd';
    if (keyIsDown(UP_ARROW)) return 'c';
    if (keyIsDown(DOWN_ARROW)) return 'b';
    //return null;
  }
}
