class Bala extends Entidade{
    #velocidade;
    constructor(x, y, l, a,velocidade){
        super(x, y, l, a);
        this.#velocidade = velocidade;
    }

    automover(sentido,eixo){
        if(eixo == "y"){
            this.setPosY(this.getPosY() + sentido*this.#velocidade);
        }
        else{
            this.setPosX(this.getPosX() + sentido*this.#velocidade);
        }
        
    }

    foraDaTela() {
        return this.getPosY() < -this.getAltura() || this.getPosY() > height;
      }
}