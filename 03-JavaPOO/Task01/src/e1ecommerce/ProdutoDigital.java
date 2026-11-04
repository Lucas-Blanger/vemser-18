package e1ecommerce;

public class ProdutoDigital extends Produto {
    private double tamanhoArquivoMB;
    private double taxaDownload;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB, double taxaDownload) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
        this.taxaDownload = taxaDownload;
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    public void setTamanhoArquivoMB(double tamanhoArquivoMB) {
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    public double getTaxaDownload() {
        return taxaDownload;
    }

    public void setTaxaDownload(double taxaDownload) {
        this.taxaDownload = taxaDownload;
    }

    @Override
    public double calcularPrecoFinal() {
        double taxa = tamanhoArquivoMB * taxaDownload;
        return taxa + super.getPrecoBase();
    }

    @Override
    public String toString() {
        return String.format("%s | Tamanho: %.2f MB | Taxa/MB: R$ %.2f",
                super.toString(), tamanhoArquivoMB, taxaDownload);
    }
}