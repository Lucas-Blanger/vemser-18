package e2folhapagamento;

public class Carro extends Veiculo{
    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    @Override
    public double calcularImposto(){
        double imposto = super.getPrecoBase() * 0.03; // Imposto base do carro (3%)
        if (this.isTemArCondicionado()) {
            imposto += 50.00; // Taxa adicional para veículos com ar-condicionado
        }
        return imposto;
    }

}
