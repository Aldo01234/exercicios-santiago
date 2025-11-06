/* Classificador de Números*/
const prompt = require('prompt-sync')({sigint: true});

let onumero = parseInt(prompt("Digite um número: "))

if(onumero % 2 === 0){
    console.log("O número " + onumero + " é par")
} else{
    console.log("O número " + onumero + " é impar")
}