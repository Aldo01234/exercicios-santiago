/* Inverter a ordem  */
const prompt = require('prompt-sync')({sigint: true});

const original = [10, 20, 30, 40, 50];

const invertido = [...original].reverse();

console.log("Array original: " + original.join(", "));
console.log("Array invertido: " + invertido.join(", "));
