/*Acesso Restrito*/
const prompt = require('prompt-sync')({sigint: true});

let nomeCorreto = "Larissa Monteiro"
let senhaCorreta = "12345678910"

let nome = prompt("Digite seu nome: ")
let senha = prompt("Digite sua senha: ")

if (nome === nomeCorreto && senha === senhaCorreta){
    console.log("Login realizado com sucesso");
} else{
    console.log("Usuario ou senha incorretos, tente novamente");
}