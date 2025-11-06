/*Adivinhe o Número */
const prompt = require('prompt-sync')({sigint: true});

const numeroSecreto = Math.floor(Math.random() * 100) + 1;
let palpite = 0;

console.log("Tente adivinhar o número secreto entre 1 e 100!");

while (palpite !== numeroSecreto) {
    palpite = parseInt(prompt("Digite seu palpite: "));

    if (isNaN(palpite)) {
        console.log("Por favor, digite um número válido!");
    } else if (palpite < numeroSecreto) {
        console.log("Muito baixo! Tente novamente.");
    } else if (palpite > numeroSecreto) {
        console.log("Muito alto! Tente novamente.");
    } else {
        console.log("Parabéns! Você acertou o número secreto: " + numeroSecreto);
    }
}
