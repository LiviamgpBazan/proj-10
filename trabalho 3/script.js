let numeroSecreto = 7;
let tentativa;
let contador = 0;

do {

    tentativa = prompt("Adivinhe o número entre 1 e 10:");

    contador = contador + 1;

    if (tentativa != numeroSecreto) {
        alert("Errou! Tente novamente.");
    }

} while (tentativa != numeroSecreto);

alert("Parabéns! Você acertou em " + contador + " tentativas.");