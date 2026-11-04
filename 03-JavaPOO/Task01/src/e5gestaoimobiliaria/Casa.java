package e5gestaoimobiliaria;

public class Casa extends Imovel {
    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(String endereco, double areaTotal, double valorBaseAluguel, double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao() {
        if (possuiPiscina) {
            return super.getValorBaseAluguel() * 1.20;
        } else {
            return super.getValorBaseAluguel();
        }
    }

    @Override
    public void exibirDados() {
        System.out.println("Tipo: Casa");
        System.out.println("Endereço: " + getEndereco());
        System.out.printf("Área Total: %.2f m²%n", getAreaTotal());
        System.out.printf("Valor Base do Aluguel: R$ %.2f%n", getValorBaseAluguel());
        System.out.printf("Tamanho do Quintal: %.2f m²%n", getTamanhoQuintal());
        System.out.println("Possui Piscina: " + (isPossuiPiscina() ? "Sim" : "Não"));
        System.out.printf("Valor Total da Locação: R$ %.2f%n", calcularValorTotalLocacao());
    }
}