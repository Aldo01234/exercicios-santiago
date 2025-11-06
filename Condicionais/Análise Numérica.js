/*  Análise Numérica*/
const prompt = require('prompt-sync')({sigint: true});

let numero = prompt("Digite um numero: ")

if(numero > 0){
    console.log("Seu número é positivo");
} else if(numero < 0){
    console.log("Seu numero é negativo");
} else {
    console.log("Seu numero é igual a zero");
}