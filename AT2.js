const prompt = require('prompt-sync')();
//Alisson Caio Silva Silveira Firmino
// Atividade 2: Solicitar as notas dos 4 bimestres
console.log("========================================");
console.log("       ATIVIDADE 2: ENTRADA DE NOTAS   ");
console.log("========================================");

const n1 = parseFloat(prompt("Digite a nota do 1º Bimestre: "));
const n2 = parseFloat(prompt("Digite a nota do 2º Bimestre: "));
const n3 = parseFloat(prompt("Digite a nota do 3º Bimestre: "));
const n4 = parseFloat(prompt("Digite a nota do 4º Bimestre: "));

console.log("\n----------------------------------------");
console.log(`Notas capturadas: [${n1}], [${n2}], [${n3}], [${n4}]`);
console.log("----------------------------------------\n");
