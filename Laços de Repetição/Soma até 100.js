/* Soma até 100 */
const prompt = require('prompt-sync')({sigint: true});

let soma = 0;
let numerox = 1;

while (soma <= 100) {
    soma += numerox;
    numerox++;
}

console.log("Soma final: " + soma + "\n Último número somado: " + (numerox - 1));
