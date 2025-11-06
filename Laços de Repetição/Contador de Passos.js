/*Contador de Passos:  */
const prompt = require('prompt-sync')({sigint: true});

const totalPassos = 10;

for (let passo = 1; passo <= totalPassos; passo++) {
    console.log(passo + " Passos dados!");
}

console.log("Você completou 10 passos! ");
