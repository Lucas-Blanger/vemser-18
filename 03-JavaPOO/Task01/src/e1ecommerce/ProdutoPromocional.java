package e1ecommerce;

public class ProdutoPromocional extends Produto {
    private double descontoPercentual;

    public ProdutoPromocional(String nome, double precoBase, double descontoPercentual) {
        super(nome, precoBase);
        this.descontoPercentual = descontoPercentual;
    }

    public double getDescontoPercentual() {
        return descontoPercentual;
    }

    public void setDescontoPercentual(double descontoPercentual) {
        this.descontoPercentual = descontoPercentual;
    }

    @Override
    public double calcularPrecoFinal() {
        return super.getPrecoBase() - (super.getPrecoBase() * (this.descontoPercentual / 100));
    }

    @Override
    public String toString() {
        return String.format("%s | Desconto: %.1f%%",
                super.toString(), descontoPercentual);
    }
}