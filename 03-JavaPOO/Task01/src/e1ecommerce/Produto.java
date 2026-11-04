package e1ecommerce;

public class Produto {
    private String nome;
    private double precoBase;

    public Produto(String nome, double precoBase) {
        this.nome = nome;
        this.precoBase = precoBase;
    }

    public String getNome() {
        return nome;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public double calcularPrecoFinal() {
        return precoBase;
    }

    @Override
    public String toString() {
        return String.format("Nome: %s | Preço Base: R$ %.2f | Preço Final: R$ %.2f",
                nome, precoBase, calcularPrecoFinal());
    }
}