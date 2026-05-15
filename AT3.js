const prompt = require('prompt-sync')();
//Alisson Caio Silva Silveira Firmino
// Atividade 3: Mostrar a média das notas
console.log("========================================");
console.log("       ATIVIDADE 3: CÁLCULO DE MÉDIA   ");
console.log("========================================");

const n1 = parseFloat(prompt("Nota 1: "));
const n2 = parseFloat(prompt("Nota 2: "));
const n3 = parseFloat(prompt("Nota 3: "));
const n4 = parseFloat(prompt("Nota 4: "));

const media = (n1 + n2 + n3 + n4) / 4;

console.log("\n----------------------------------------");
console.log("A média final do aluno é: " + media.toFixed(2));
console.log("----------------------------------------\n");
