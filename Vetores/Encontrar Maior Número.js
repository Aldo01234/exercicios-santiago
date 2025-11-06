/*  Encontrar o maior número */
const prompt = require('prompt-sync')({sigint: true});

const numerosM = [15, 42, 7, 89, 23, 56];

let maior = numerosM[0];

for (let i = 1; i < numerosM.length; i++) {
    if (numerosM[i] > maior) {
        maior = numerosM[i];
    }
}

console.log("O maior número do vetor é: " + maior);
