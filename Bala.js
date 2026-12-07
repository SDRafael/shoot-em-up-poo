/**
 * Definição de um prjétil para o jogo. Como herda de entidade ela tem os atributos de Entidade
 *
 */
class Bala extends Entidade{
    #velocidade;
    #dano;
    #direcao;
    #direcaoX;
    #equipe;

    constructor(x, y, l, a, velocidade, dano = 1, direcao = -1, equipe = 'jogador', direcaoX = 0) {
        super(x, y, l, a);
        this.#velocidade = velocidade;
        this.#dano = dano;
        this.#direcao = direcao;
        this.#direcaoX = direcaoX;
        this.#equipe = equipe;
    }

    show() {
        push();
        translate(this.getPosX() + this.getLargura() / 2, this.getPosY() + this.getAltura() / 2);
        rotate(Math.atan2(this.#direcao, this.#direcaoX) - HALF_PI);
        rectMode(CENTER);
        noStroke();
        fill(this.#equipe === 'jogador' ? color(255, 225, 95) : color(255, 90, 110));
        rect(0, 0, this.getLargura(), this.getAltura(), 3);
        pop();
    }

    automover() {
        this.setPosX(this.getPosX() + this.#direcaoX * this.#velocidade);
        this.setPosY(this.getPosY() + this.#direcao * this.#velocidade);
    }

    foraDaTela() {
        return this.getPosY() < -this.getAltura() || this.getPosY() > height
            || this.getPosX() < -this.getLargura() || this.getPosX() > width;
    }

    setDano(d) {
        this.#dano = d;
    }

    getDano() {
        return this.#dano;
    }

    getDirecao() {
        return this.#direcao;
    }

    getEquipe() {
        return this.#equipe;
    }
}