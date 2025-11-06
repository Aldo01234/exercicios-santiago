/*Identificador de Triângulo*/
const prompt = require('prompt-sync')({sigint: true});

let a = parseFloat(prompt("Digite o valor do lado A: "));
let b = parseFloat(prompt("Digite o valor do lado B: "));
let c = parseFloat(prompt("Digite o valor do lado C: "));

if (a < b + c && b < a + c && c < a + b){
    if(a === b && b === c){
     console.log("É um triângulo EQUILÁTERO (todos os lados iguais).");
} else if(a === b || a === c || b === c){
     console.log("É um triângulo ISÓSCELES (dois lados iguais).");
} else{
     console.log("É um triângulo ESCALENO (todos os lados diferentes).");
}
}else{
     console.log("As medidas informadas NÃO formam um triângulo.");
}
