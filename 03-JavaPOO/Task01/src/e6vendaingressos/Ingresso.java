package e6vendaingressos;

public class Ingresso {
    private String nomeEvento;
    private double precoBase;

    public Ingresso(String nomeEvento, double precoBase) {
        this.nomeEvento = nomeEvento;
        this.precoBase = precoBase;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public String getNomeEvento() {
        return nomeEvento;
    }

    public double calcularPrecoFinal(){
        return precoBase;
    }

    @Override
    public String toString() {
        return "Ingresso{" +
                "nomeEvento='" + nomeEvento + '\'' +
                ", precoBase=" + precoBase +
                '}';
    }
}
