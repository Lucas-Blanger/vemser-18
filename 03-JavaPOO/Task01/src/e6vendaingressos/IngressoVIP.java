package e6vendaingressos;

public class IngressoVIP extends Ingresso{
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVIP(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.temOpenBar = temOpenBar;
        this.valorCamarote = valorCamarote;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }

    @Override
    public double calcularPrecoFinal(){
        if (temOpenBar){
            return getPrecoBase() + valorCamarote * 1.30;
        }else{
            return getPrecoBase() + valorCamarote;
        }
    }

    @Override
    public String toString() {
        return "IngressoVIP{" +
                "valorCamarote=" + valorCamarote +
                ", temOpenBar=" + temOpenBar +
                '}';
    }
}
