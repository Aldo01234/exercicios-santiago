/*Classificação Etária */
const prompt = require('prompt-sync')({sigint: true});

let faixaEtaria = parseInt(prompt("Digite sua idade: "))

if(faixaEtaria <= 12){
    console.log("Você é uma criança")
}else if(faixaEtaria > 12 && faixaEtaria <= 17){
    console.log("Você é um adolescente")
}else if(faixaEtaria >= 18 && faixaEtaria <= 59){
    console.log("Você é uma adulto")
}else if(faixaEtaria >= 60 && faixaEtaria <= 100){
    console.log("Você é um idoso")
}else if(faixaEtaria >= 100 ){
    console.log("Você é um fóssil")
}