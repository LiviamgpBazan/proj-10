let soma = 0;
let numero;
let resposta;

do {

    numero = prompt("Digite um número:");

    soma = soma + Number(numero);

    resposta = prompt("Deseja inserir outro número? s/n");

} while (resposta == "s");

alert("A soma total é: " + soma);