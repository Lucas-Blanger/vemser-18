
package e4contabancaria;

public class ContaBancaria {
    private String titular;
    private String numeroConta;
    private double saldo;

    public ContaBancaria(String titular, String numeroConta, double saldo) {
        this.titular = titular;
        this.numeroConta = numeroConta;
        this.saldo = Math.max(0, saldo);
    }

    public String getTitular() {
        return titular;
    }

    public String getNumeroConta() {
        return numeroConta;
    }

    public double getSaldo() {
        return saldo;
    }

    public void depositar(double valor) {
        if (valor <= 0) {
            System.out.println("Valor de depósito inválido.");
            return;
        }

        saldo += valor;
        System.out.printf(
                "Depósito de R$ %.2f realizado. Saldo atual: R$ %.2f%n",
                valor, saldo
        );
    }

    public void sacar(double valor) {
        if (valor <= 0) {
            System.out.println("Valor de saque inválido.");
            return;
        }

        if (saldo >= valor) {
            saldo -= valor;
            System.out.printf(
                    "Saque de R$ %.2f realizado. Saldo atual: R$ %.2f%n",
                    valor, saldo
            );
        } else {
            System.out.printf(
                    "Saque recusado. Saldo disponível: R$ %.2f%n",
                    saldo
            );
        }
    }
    protected void setSaldo(double novoSaldo) {
        this.saldo = novoSaldo;
    }
}
