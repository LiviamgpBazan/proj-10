let opcao;
let total = 0;

do {

    opcao = prompt("1-Café Expresso 2-Cappuccino 3-Pão de Queijo 0-Finalizar");

    switch (opcao) {

        case "1":
            total = total + 5;
            alert("Café Expresso adicionado!");
            break;

        case "2":
            total = total + 7;
            alert("Cappuccino adicionado!");
            break;

        case "3":
            total = total + 4;
            alert("Pão de Queijo adicionado!");
            break;

        case "0":
            alert("Finalizando pedido...");
            break;

        default:
            alert("Opção inválida!");
    }

} while (opcao != "0");

alert("Pedido finalizado. O total da sua conta é R$ " + total);