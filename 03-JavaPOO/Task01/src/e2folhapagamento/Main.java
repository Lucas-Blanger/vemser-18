package e2folhapagamento;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner ler = new Scanner(System.in);

        Veiculo[] frota = new Veiculo[2];

        for (int i = 0; i < frota.length; i++) {
            System.out.println("Cadastro do Veículo " + (i + 1));
            System.out.println("1 - Carro | 2 - Caminhão");
            System.out.print("Escolha o tipo de veículo: ");

            int op = ler.nextInt();
            ler.nextLine();

            System.out.print("Marca: ");
            String marca = ler.nextLine();

            System.out.print("Modelo: ");
            String modelo = ler.nextLine();

            System.out.print("Ano de Fabricação: ");
            int ano = ler.nextInt();

            System.out.print("Preço Base: R$ ");
            double precoBase = ler.nextDouble();

            if (op == 1) {
                System.out.print("Quantidade de Portas: ");
                int portas = ler.nextInt();

                System.out.print("Possui Ar-Condicionado? (true/false): ");
                boolean ar = ler.nextBoolean();

                frota[i] = new Carro(marca, modelo, ano, precoBase, portas, ar);
            } else if (op == 2) {
                System.out.print("Capacidade de Carga (Toneladas): ");
                double carga = ler.nextDouble();

                System.out.print("Quantidade de Eixos: ");
                int eixos = ler.nextInt();

                frota[i] = new Caminhao(marca, modelo, ano, precoBase, carga, eixos);
            } else {
                frota[i] = new Veiculo(marca, modelo, ano, precoBase);
            }
        }

        for (int i = 0; i < frota.length; i++) {
            System.out.println("\nDados do veículo " + (i + 1));
            frota[i].exibirDados();
            System.out.println("-----------------------------");
        }

        ler.close();
    }
}