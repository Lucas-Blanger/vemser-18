package e5gestaoimobiliaria;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner ler = new Scanner(System.in);
        Imovel[] portfolio = new Imovel[2];

        for (int i = 0; i < portfolio.length; i++) {
            System.out.println("Cadastro do Imóvel " + (i + 1) + ":");
            System.out.print("Digite o tipo do imóvel (1 - Casa | 2 - Apartamento): ");
            int tipo = ler.nextInt();
            ler.nextLine();

            System.out.print("Endereço: ");
            String endereco = ler.nextLine();

            System.out.print("Área Total: ");
            double areaTotal = ler.nextDouble();

            System.out.print("Valor Base do Aluguel (R$): ");
            double valorBaseAluguel = ler.nextDouble();

            if (tipo == 1) {
                System.out.print("Tamanho do Quintal : ");
                double tamanhoQuintal = ler.nextDouble();

                System.out.print("Possui Piscina? (true/false): ");
                boolean possuiPiscina = ler.nextBoolean();

                portfolio[i] = new Casa(endereco, areaTotal, valorBaseAluguel, tamanhoQuintal, possuiPiscina);
            } else if (tipo == 2) {
                System.out.print("Número do Andar: ");
                int numeroAndar = ler.nextInt();

                System.out.print("Valor do Condomínio (R$): ");
                double valorCondominio = ler.nextDouble();

                portfolio[i] = new Apartamento(endereco, areaTotal, valorBaseAluguel, numeroAndar, valorCondominio);
            } else {
                System.out.println("Tipo inválido. Cadastrando como imóvel padrão.");
                portfolio[i] = new Imovel(endereco, areaTotal, valorBaseAluguel);
            }
        }

        for (int i = 0; i < portfolio.length; i++) {
            System.out.printf("Imóvel %d: %s | Área: %.2f m | Valor Total Locação: R$ %.2f\n",
                    (i + 1),
                    portfolio[i].getEndereco(),
                    portfolio[i].getAreaTotal(),
                    portfolio[i].calcularValorTotalLocacao());
        }

        ler.close();
    }
}
