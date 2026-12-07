class InimigoEspecial extends Inimigo {
  show() {
    const centroX = this.getPosX() + this.getLargura() / 2;
    const centroY = this.getPosY() + this.getAltura() / 2;
    const raioExterno = Math.min(this.getLargura(), this.getAltura()) / 2;

    stroke(235, 190, 255);
    strokeWeight(2);
    fill(155, 70, 255);
    beginShape();
    for (let i = 0; i < 10; i++) {
      const angulo = HALF_PI + i * PI / 5;
      const raio = i % 2 === 0 ? raioExterno : raioExterno * 0.45;
      vertex(centroX + Math.cos(angulo) * raio, centroY + Math.sin(angulo) * raio);
    }
    endShape(CLOSE);
    noStroke();

    fill(255, 220, 100);
    textAlign(CENTER, CENTER);
    textSize(11);
    text(`${this.getEnergia()}`, centroX, centroY + 1);
  }

  atirar() {
    const largura = 7;
    const x = this.getPosX() + this.getLargura() / 2 - largura / 2;
    const y = this.getPosY() + this.getAltura() / 2;
    return [-0.65, 0, 0.65].map(direcaoX =>
      new Bala(x, y, largura, 13, 4, 10, 1, 'inimigo', direcaoX)
    );
  }
}
