/*Promoção Inteligente */
const prompt = require('prompt-sync')({sigint: true});

let valorCompra = parseFloat(prompt("Digite o valor da compra (em R$): "))
let valorFinal;

if (valorCompra >= 100){
    valorFinal = valorCompra * 0.9
    console.log("Você ganhou 10% de desconto!", valorFinal)
} else{
    valorFinal = valorCompra
    console.log("Sem desconto.", valorFinal)
}