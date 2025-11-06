/* Contador de pares de 0 a 20 */
const prompt = require('prompt-sync')({sigint: true});

for (let i = 0; i <= 20; i++) {
    if (i % 2 === 0) { 
        console.log(i);
    }
}
