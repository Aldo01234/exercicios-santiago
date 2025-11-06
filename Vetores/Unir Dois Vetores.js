/* Unir dois vetores */
const prompt = require('prompt-sync')({sigint: true});

const array1 = [1, 2, 3, 4];
const array2 = [5, 6, 7, 8];

const arrayUnido = array1.concat(array2);

console.log("Array 1: " + array1.join(", "));
console.log("Array 2: " + array2.join(", "));
console.log("Arrays unidos: " + arrayUnido.join(", "))