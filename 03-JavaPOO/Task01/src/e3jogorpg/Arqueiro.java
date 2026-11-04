package e3jogorpg;

public class Arqueiro extends Personagem {
    private double chanceCritico; // Ex: 0.25 para 25% (a cada 4 ataques, 1 é crítico)
    private int contadorAtaques;

    public Arqueiro(String nome, int vida, int nivel, double chanceCritico) {
        super(nome, vida, nivel);
        this.chanceCritico = chanceCritico;
        this.contadorAtaques = 0;
    }

    public double getChanceCritico() {
        return chanceCritico;
    }

    @Override
    public void atacar(Personagem alvo) {
        if (!estaVivo()) {
            System.out.println(getNome() + " está derrotado e não pode atacar!");
            return;
        }

        int danoBase = getNivel() * 12;
        this.contadorAtaques++;

        // Calcula o intervalo de acerto crítico (Ex: 1 / 0.25 = a cada 4º ataque)
        int intervaloCritico = (int) (1.0 / getChanceCritico());

        if (intervaloCritico > 0 && this.contadorAtaques % intervaloCritico == 0) {
            int danoCritico = danoBase * 2;
            System.out.println("ATAQUE CRÍTICO! " + getNome());
            alvo.receberDano(danoCritico);
        } else {
            System.out.println(getNome() + " disparou uma flecha.");
            alvo.receberDano(danoBase);
        }
    }
}