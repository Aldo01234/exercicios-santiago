/**Somar todos os elementos */
const prompt = require('prompt-sync')({sigint: true});

const numeros = [10, 20, 30, 40, 50];

let soma = 0;

for (let i = 0; i < numeros.length; i++) {
    soma += numeros[i];
}

console.log("A soma dos números é: " + soma);




