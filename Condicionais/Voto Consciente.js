/* Voto Consciente*/
const prompt = require('prompt-sync')({sigint: true});

let idade = 15

if (idade >= 16){

    console.log("Pode votar");

} else {

    console.log('Não tem idade suficiente');
}

