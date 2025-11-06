/* Contagem de ímpares de 1 a 15:  */
const prompt = require('prompt-sync')({sigint: true});

let i = 1; 

while (i <= 15) { 
    if (i % 2 !== 0) { 
        console.log(i); 
    }
    i++; 
}
