package e3jogorpg;

public class Guerreiro extends Personagem {
    private int armadura;

    public Guerreiro(String nome, int vida, int nivel, int armadura) {
        super(nome, vida, nivel);
        this.armadura = armadura;
    }

    @Override
    public void atacar(Personagem alvo) {
        super.atacar(alvo);
    }

    @Override
    public boolean receberDano(int dano) {
        if (!estaVivo()) {
            return super.receberDano(dano);
        }

        int danoRestante = dano;

        if (this.armadura > 0) {
            int danoNaArmadura = dano / 2;

            if (this.armadura >= danoNaArmadura) {
                this.armadura -= danoNaArmadura;
                danoRestante -= danoNaArmadura;
            } else {
                danoRestante -= this.armadura;
                this.armadura = 0;
            }
            System.out.println(getNome() + " absorveu dano na armadura! Armadura restante: " + this.armadura);
        }

        return super.receberDano(danoRestante);
    }
}