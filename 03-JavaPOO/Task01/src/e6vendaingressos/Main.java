package e6vendaingressos;

import java.util.Scanner;
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        Scanner ler = new Scanner(System.in);

        ArrayList<Ingresso> ingressos = new ArrayList<Ingresso>();

        while(true){
            System.out.println("1 - Ingresso normal | 2 - Ingresso VIP | 3 - Ingresso Meia | 4 - sair");
            int op = ler.nextInt();

            if(op == 4) break;
            if(op > 4 || op < 1){
                System.out.print("Opção inválida, digite novamente.");
                continue;
            }

            ler.nextLine();

            System.out.print("Digite o nome do evento: ");
            String nomeEvento = ler.nextLine();

            System.out.print("Digite o preço base do evento: ");
            double precoBase = ler.nextDouble();

            if(op == 1){
                ingressos.add(new Ingresso(nomeEvento,precoBase ));
            }else if(op == 2){
                System.out.print("Digite o valor do camarote (R$): ");
                double valorCamarote = ler.nextDouble();

                System.out.print("Digite se tem Open Bar (true/false): ");
                boolean temOpenBar = ler.nextBoolean();
                ingressos.add(new IngressoVIP(nomeEvento,precoBase,valorCamarote,temOpenBar));
            }else if(op == 3){
                ler.nextLine();
                System.out.print("Digite o documento comprobatorio: ");
                String documentoComprobatorio = ler.nextLine();

                System.out.print("Digite o percentual de desconto (ex: 0.5 para 50%): ");
                double percentualDesconto = ler.nextDouble();
                ingressos.add(new IngressoMeia(nomeEvento,precoBase,documentoComprobatorio,percentualDesconto));

            }
        }
        for(Ingresso i : ingressos){
            System.out.println(i.toString());
            System.out.printf("Valor do ingresso R$%.2f\n", i.calcularPrecoFinal());
        }

        ler.close();
    }
}
