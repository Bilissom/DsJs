const prompt = require('prompt-sync')();
//Alisson Caio Silva Silveira Firmino
// Atividade 4: Mostrar a situação (Aprovado, Reprovado ou Recuperação)
console.log("========================================");
console.log("       ATIVIDADE 4: SITUAÇÃO FINAL     ");
console.log("========================================");

const media = parseFloat(prompt("Digite a média do aluno: "));

let situacao;
if (media >= 7) {
    situacao = "APROVADO";
} else if (media >= 5) {
    situacao = "EM RECUPERAÇÃO";
} else {
    situacao = "REPROVADO";
}

console.log("\n----------------------------------------");
console.log("Situação do aluno: " + situacao);
console.log("----------------------------------------\n");
