package e5gestaoimobiliaria;

public class Imovel {
    private String endereco;
    private double areaTotal;
    private double valorBaseAluguel;

    public Imovel(String endereco, double areaTotal, double valorBaseAluguel) {
        this.endereco = endereco;
        this.areaTotal = areaTotal;
        this.valorBaseAluguel = valorBaseAluguel;
    }

    public String getEndereco() {
        return endereco;
    }

    public double getAreaTotal() {
        return areaTotal;
    }

    public double getValorBaseAluguel() {
        return valorBaseAluguel;
    }

    public double calcularValorTotalLocacao() {
        return valorBaseAluguel;
    }

    public void exibirDados() {
        System.out.println("Tipo: Imóvel");
        System.out.println("Endereço: " + getEndereco());
        System.out.printf("Área Total: %.2f m²%n", getAreaTotal());
        System.out.printf("Valor Base do Aluguel: R$ %.2f%n", getValorBaseAluguel());
        System.out.printf("Valor Total da Locação: R$ %.2f%n", calcularValorTotalLocacao());
    }
}