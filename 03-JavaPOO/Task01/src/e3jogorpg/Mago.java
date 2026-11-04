package e3jogorpg;

public class Mago extends Personagem {
    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    @Override
    public void atacar(Personagem alvo) {
        if (!estaVivo()) {
            System.out.println(getNome() + " está derrotado e não pode atacar!");
            return;
        }

        int custoMana = 20;

        if (getMana() >= custoMana) {
            this.mana -= custoMana;
            int danoMagico = super.getNivel() * 25;
            System.out.println(getNome() + " lançou uma Bola de gelo! (Mana restante: " + getMana() + ")");
            alvo.receberDano(danoMagico);
        } else {
            System.out.println(getNome() + " está sem mana! Realizou um ataque físico fraco.");
            alvo.receberDano(getNivel() * 5);
        }
    }
}