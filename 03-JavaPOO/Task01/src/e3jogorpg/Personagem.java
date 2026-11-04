package e3jogorpg;

public class Personagem {
    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public int getVida() {
        return vida;
    }

    public void setVida(int vida) {
        this.vida = vida;
    }

    public int getNivel() {
        return nivel;
    }

    public void setNivel(int nivel) {
        this.nivel = nivel;
    }

    public boolean estaVivo() {
        return this.vida > 0;
    }

    public void atacar(Personagem alvo) {
        if (!estaVivo()) {
            System.out.println(this.nome + " está derrotado e não pode atacar!");
            return;
        }

        int dano = this.nivel * 10;
        System.out.println(this.nome + " atacou " + alvo.getNome() + "!");
        alvo.receberDano(dano);
    }

    public boolean receberDano(int dano) {
        if (!estaVivo()) {
            System.out.println(this.nome + " já está derrotado!");
            return false;
        }

        this.vida -= dano;

        if (this.vida <= 0) {
            this.vida = 0;
            System.out.println(this.nome + " morreu!");
            return false;
        } else {
            System.out.println(this.nome + " recebeu dano! Vida atual: " + this.vida);
            return true;
        }
    }
}