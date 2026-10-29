package e4contabancaria;

public class ContaCorrente extends ContaBancaria{
    private double limiteChequeEspecial;

    public ContaCorrente(String titular, String numeroConta, double saldoInicial, double limiteChequeEspecial) {
        super(titular, numeroConta, saldoInicial);
        this.limiteChequeEspecial = limiteChequeEspecial > 0 ? limiteChequeEspecial : 0.0;
    }

    public double getLimiteChequeEspecial() {
        return limiteChequeEspecial;
    }

    @Override
    public void sacar(double valor) {
        if (valor <= 0) {
            System.out.println("Valor de saque inválido.");
            return;
        }

        double saldoDisponivel = getSaldo() + getLimiteChequeEspecial();

        if (saldoDisponivel >= valor) {
            setSaldo(getSaldo() - valor);
            System.out.printf("Saque de R$ %.2f realizado. Saldo atual: R$ %.2f\n", valor, getSaldo());
        } else {
            System.out.printf("Saque recusado. Valor de R$ %.2f excede o limite disponível de R$ %.2f.\n", valor, saldoDisponivel);
        }
    }

}
