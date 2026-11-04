package e3jogorpg;

public class Main {
    public static void main(String[] args) {
        Guerreiro guerreiro = new Guerreiro("Lucas", 150, 5, 40);
        Mago mago = new Mago("Pedro", 80, 5, 30);
        Arqueiro arqueiro = new Arqueiro("Marco", 90, 5, 0.25);

        System.out.println("Guerreiro: " + guerreiro.getNome() + " | Vida: " + guerreiro.getVida());
        System.out.println("Mago: " + mago.getNome() + " | Mana: " + mago.getMana());
        System.out.println("Arqueiro: " + arqueiro.getNome() + " | Chance Crítico: " + arqueiro.getChanceCritico());

        System.out.println("--- TURNO 1 ---");
        mago.atacar(guerreiro);

        System.out.println();

        System.out.println("TURNO 2");
        if (guerreiro.estaVivo()) {
            mago.atacar(guerreiro); //sem mana
        }

        System.out.println();

        System.out.println("TURNO 3 (Sequência do Arqueiro)");
        for (int i = 1; i <= 4; i++) {
            if (mago.estaVivo()) {
                System.out.print("Ataque " + i + ": ");
                arqueiro.atacar(mago);
            } else {
                System.out.println("O Mago " + mago.getNome() + " já foi derrotado! " + arqueiro.getNome() + " parou de atacar.");
                break;
            }
        }

        System.out.println();

        System.out.println("TURNO 4 (Golpe Fatal)");
        if (mago.estaVivo()) {
            guerreiro.atacar(mago);
        } else {
            System.out.println("O Mago " + mago.getNome() + " já está fora de combate!");
        }
    }
}