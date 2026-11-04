package e2folhapagamento;

public class Carro extends Veiculo {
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
    public double calcularImposto() {
        double imposto = super.getPrecoBase() * 0.03; // Imposto base do carro (3%)
        if (this.isTemArCondicionado()) {
            imposto += 50.00; // Taxa adicional para veículos com ar-condicionado
        }
        return imposto;
    }

    @Override
    public void exibirDados() {
        System.out.println("Tipo: Carro");
        System.out.println("Marca: " + getMarca());
        System.out.println("Modelo: " + getModelo());
        System.out.println("Ano de Fabricação: " + getAnoFabricacao());
        System.out.printf("Preço Base: R$ %.2f%n", getPrecoBase());
        System.out.println("Quantidade de Portas: " + getQuantidadePortas());
        System.out.println("Ar-Condicionado: " + (isTemArCondicionado() ? "Sim" : "Não"));
        System.out.printf("Imposto: R$ %.2f%n", calcularImposto());
    }
}