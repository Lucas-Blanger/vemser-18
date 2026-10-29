package e2folhapagamento;

public class Caminhao extends Veiculo{
    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    @Override
    public double calcularImposto() {
        // Base de 1.2% do valor + R$ 50 por eixo + R$ 50 por tonelada
        double impostoBase = super.getPrecoBase() * 0.012;
        double taxaEixos = this.getQuantidadeEixos() * 100.00;
        double taxaCarga = this.getCapacidadeCargaToneladas() * 50.00;

        return impostoBase + taxaEixos + taxaCarga;
    }
}
