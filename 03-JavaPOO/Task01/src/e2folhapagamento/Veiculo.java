package e2folhapagamento;

public class Veiculo {
    private String marca;
    private String modelo;
    private int anoFabricacao;
    private double precoBase;

    public Veiculo(String marca, String modelo, int anoFabricacao, double precoBase) {
        this.marca = marca;
        this.modelo = modelo;
        this.anoFabricacao = anoFabricacao;
        this.precoBase = precoBase;
    }

    public String getMarca() {
        return marca;
    }

    public String getModelo() {
        return modelo;
    }

    public int getAnoFabricacao() {
        return anoFabricacao;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    // 4% sobre o preço
    public double calcularImposto() {
        return getPrecoBase() * 0.04;
    }

    public void exibirDados() {
        System.out.println("Tipo: Veículo");
        System.out.println("Marca: " + getMarca());
        System.out.println("Modelo: " + getModelo());
        System.out.println("Ano de Fabricação: " + getAnoFabricacao());
        System.out.printf("Preço Base: R$ %.2f%n", getPrecoBase());
        System.out.printf("Imposto: R$ %.2f%n", calcularImposto());
    }
}