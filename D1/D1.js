const prompt = require('prompt-sync')();
//Alisson Caio Silva Silveira Firmino
// Crie um programa que:
// - Solicite o nome do aluno.
// - Solicite as notas dos 4 bimestres.
// - Mostre a Nota dos Alunos.
// - Mostre:
// - Aprovado, Reprovado ou em recuperação.
// - Exiba um relatório com todos os dados.
// - Nome, Nota, Média, Situação final.

console.log("========================================");
console.log("       SISTEMA DE GESTÃO ESCOLAR       ");
console.log("========================================\n");

// 1. Solicite o nome do aluno
const nome = prompt("Digite o nome do aluno: ");

// 2. Solicite as notas dos 4 bimestres
const notas = [];
for (let i = 1; i <= 4; i++) {
    let nota;
    do {
        nota = parseFloat(prompt(`Digite a nota do ${i}º bimestre (0-10): `));
        if (isNaN(nota) || nota < 0 || nota > 10) {
            console.log("Nota inválida! Por favor, insira um valor entre 0 e 10.");
        }
    } while (isNaN(nota) || nota < 0 || nota > 10);
    notas.push(nota);
}

// 3. Cálculos
const soma = notas.reduce((acc, curr) => acc + curr, 0);
const media = soma / notas.length;

// 4. Determinar a Situação Final
let situacao;
if (media >= 7) {
    situacao = "Aprovado";
} else if (media >= 5) {
    situacao = "Em recuperação";
} else {
    situacao = "Reprovado";
}

// 5. Exibir Relatório Final
console.log("\n========================================");
console.log("           RELATÓRIO DO ALUNO           ");
console.log("========================================");
console.log(`Nome do Aluno:   ${nome}`);
console.log(`Notas:           ${notas.join(" | ")}`);
console.log(`Média Final:     ${media.toFixed(2)}`);
console.log(`Situação Final:  ${situacao}`);
console.log("========================================\n");
