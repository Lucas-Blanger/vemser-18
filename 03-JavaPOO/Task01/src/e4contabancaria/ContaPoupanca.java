package e4contabancaria;

public class ContaPoupanca extends  ContaBancaria{
    public ContaPoupanca(String titular, String numeroConta, double saldoInicial) {
        super(titular, numeroConta, saldoInicial);
    }
    public void renderRendimento(double taxaPercentual) {
        if (taxaPercentual > 0) {
            double rendimento = getSaldo() * (taxaPercentual / 100.0);
            depositar(rendimento);
            System.out.printf("Rendimento de %.2f%% aplicado (+R$ %.2f). Saldo atual: R$ %.2f\n", taxaPercentual, rendimento, getSaldo());
        }
    }
}
