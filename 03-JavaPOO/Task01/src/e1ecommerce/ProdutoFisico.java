package e1ecommerce;

public class ProdutoFisico extends Produto {
    private double peso;
    private double taxaFrete;

    public ProdutoFisico(String nome, double precoBase, double peso, double taxaFrete) {
        super(nome, precoBase);
        this.peso = peso;
        this.taxaFrete = taxaFrete;
    }

    public double getPeso() {
        return peso;
    }

    public void setPeso(double peso) {
        this.peso = peso;
    }

    public double getTaxaFrete() {
        return taxaFrete;
    }

    public void setTaxaFrete(double taxaFrete) {
        this.taxaFrete = taxaFrete;
    }

    @Override
    public double calcularPrecoFinal() {
        double frete = taxaFrete * peso;
        return frete + super.getPrecoBase();
    }

    @Override
    public String toString() {
        return String.format("%s | Peso: %.2f kg | Taxa Frete/kg: R$ %.2f",
                super.toString(), peso, taxaFrete);
    }
}