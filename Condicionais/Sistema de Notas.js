/*Sistema de Notas*/ 
const prompt = require('prompt-sync')({sigint: true});

let notas = parseInt(prompt("Digite um numero de 0 a 100: "))

if(notas >= 90){
    console.log("Sua nota é A")
} else if(notas >= 80){
    console.log("Sua nota é B")
} else if(notas >= 70){
    console.log("Sua nota é C")
} else if(notas >= 60){
    console.log("Sua nota é D")
} else{
    console.log("Sua nota é F")
}