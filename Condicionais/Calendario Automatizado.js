/* Calendário Automatizado*/
const prompt = require('prompt-sync')({sigint: true});

let algarismo = parseInt(prompt("Digite um numero de 1 a 7: "))

let diaDaSemana;

switch(algarismo){
    case 1:
    console.log(diaDaSemana = "Domingo");
    break;
    case 2:
    console.log(diaDaSemana = "Segunda");
    break;
    case 3:
    console.log(diaDaSemana = "Terça");
    break;
    case 4:
    console.log(diaDaSemana = "Quarta");
    break;
    case 5:
    console.log(diaDaSemana = "Quinta");
    break;
    case 6:
    console.log(diaDaSemana = "Sexta");
    break;
    case 7:
    console.log(diaDaSemana = "Sabado");
    break;
    default:
    console.log("Número inválido! Digite um valor entre 1 e 7.");
}