package e4contabancaria;

public class Main {
    public static void main(String[] args) {
        ContaCorrente cc = new ContaCorrente("Lucas Blanger", "1001", 500.00, 300.00);
        ContaPoupanca cp = new ContaPoupanca("Pedro", "2001", 500.00);

        System.out.println("CC - " + cc.getTitular() + " | Saldo: R$ " + cc.getSaldo() + " | Limite: R$ " + cc.getLimiteChequeEspecial());
        System.out.println("CP - " + cp.getTitular() + " | Saldo: R$ " + cp.getSaldo());

        System.out.println("Saque Normal");
        cc.sacar(200.00);
        cp.sacar(200.00);

        System.out.println();

        System.out.println("Utilizando Cheque Especial");
        cc.sacar(400.00);
        cp.sacar(400.00); // Recusado

        System.out.println();


        System.out.println("Operações Específicas");
        cp.renderRendimento(2.5);
        cc.sacar(300.00);

        System.out.println();


        System.out.println("Depósito");
        cc.depositar(200.00);
    }
}
