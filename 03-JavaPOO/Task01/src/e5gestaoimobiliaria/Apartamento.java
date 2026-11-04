package e5gestaoimobiliaria;

public class Apartamento extends Imovel {
    private int numeroAndar;
    private double valorCondominio;

    public Apartamento(String endereco, double areaTotal, double valorBaseAluguel, int numeroAndar, double valorCondominio) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.numeroAndar = numeroAndar;
        this.valorCondominio = valorCondominio;
    }

    public int getNumeroAndar() {
        return numeroAndar;
    }

    public double getValorCondominio() {
        return valorCondominio;
    }

    @Override
    public double calcularValorTotalLocacao() {
        return super.getValorBaseAluguel() + valorCondominio;
    }

    @Override
    public void exibirDados() {
        System.out.println("Tipo: Apartamento");
        System.out.println("Endereço: " + getEndereco());
        System.out.printf("Área Total: %.2f m²%n", getAreaTotal());
        System.out.printf("Valor Base do Aluguel: R$ %.2f%n", getValorBaseAluguel());
        System.out.println("Número do Andar: " + getNumeroAndar());
        System.out.printf("Valor do Condomínio: R$ %.2f%n", getValorCondominio());
        System.out.printf("Valor Total da Locação: R$ %.2f%n", calcularValorTotalLocacao());
    }
}