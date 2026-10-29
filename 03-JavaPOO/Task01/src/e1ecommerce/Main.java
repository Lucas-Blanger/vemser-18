package e1ecommerce;


import java.util.ArrayList;
import java.util.Scanner;


public class Main {
    public static void main(String[] args) {
        Scanner ler = new Scanner(System.in);
        ArrayList<Produto> carrinho = new ArrayList<>();

        System.out.print("Quantos produtos deseja cadastrar no carrinho? ");
        int quantidade = ler.nextInt();
        ler.nextLine();

        for (int i = 0; i < quantidade; i++) {
            System.out.println("Cadastrando Produto " + (i + 1));
            System.out.println("1 - Produto Físico | 2 - Produto Digital | 3 - Produto Promocional");
            System.out.print("Escolha o tipo: ");
            int opcao = ler.nextInt();
            ler.nextLine();

            System.out.print("Nome do produto: ");
            String nome = ler.nextLine();

            System.out.print("Preço base: R$ ");
            double precoBase = ler.nextDouble();

            if (opcao == 1) {
                System.out.print("Peso (kg): ");
                double peso = ler.nextDouble();
                System.out.print("Taxa de frete por kg: R$ ");
                double taxaFrete = ler.nextDouble();
                carrinho.add(new ProdutoFisico(nome, precoBase, peso, taxaFrete));
            } else if (opcao == 2) {
                System.out.print("Tamanho do arquivo (MB): ");
                double tamanhoMB = ler.nextDouble();
                System.out.print("Taxa por MB: R$ ");
                double taxaMB = ler.nextDouble();
                carrinho.add(new ProdutoDigital(nome, precoBase, tamanhoMB, taxaMB));
            } else if (opcao == 3) {
                System.out.print("Desconto percentual (%): ");
                double desconto = ler.nextDouble();
                carrinho.add(new ProdutoPromocional(nome, precoBase, desconto));
            } else {
                carrinho.add(new Produto(nome, precoBase));
            }
        }


        double totalCarrinho = 0.0;
        System.out.println("RESUMO DO CARRINHO");

        for (int i = 0; i < carrinho.size(); i++) {
            Produto p = carrinho.get(i);
            double precoFinal = p.calcularPrecoFinal();
            totalCarrinho += precoFinal;

            System.out.println("Item " + (i + 1) + ": " + p.getNome() + " | Preço Final: R$ " + String.format("%.2f", precoFinal));
        }

        System.out.println("---------------------------------------------------");
        System.out.println("Valor total do carrinho: R$ " + String.format("%.2f", totalCarrinho));

        ler.close();
    }
}
