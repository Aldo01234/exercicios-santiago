/* Contagem regressiva de 10 até 1:  */
const prompt = require('prompt-sync')({sigint: true});

for (let i = 10; i >= 0; i--) {
    console.log(i);
}

console.log("Lançar foguete!!!")
