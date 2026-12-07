class Colisor{
    static verificar(objeto, rival){
        const bx = objeto.getPosX();
        const by = objeto.getPosY();
        const lb = objeto.getLargura();
        const ab = objeto.getAltura();
        const rx = rival.getPosX();
        const ry = rival.getPosY();
        const rl = rival.getLargura();
        const ra = rival.getAltura();
        return bx < rx + rl && bx + lb > rx && by < ry + ra && by + ab > ry;
    }
}