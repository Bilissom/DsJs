const prompt = require('prompt-sync')();
//Alisson Caio Silva Silveira Firmino
// Atividade 3: Solicitar valor do Saque e validar limites
console.log("========================================");
console.log("       ATIVIDADE 3: OPERAÇÃO SAQUE     ");
console.log("========================================");

let saldo = 5000;
let limiteDiario = 2000;

console.log(`Saldo disponível: R$ ${saldo}`);
console.log(`Limite diário: R$ ${limiteDiario}`);

const valorSaque = parseFloat(prompt("Digite o valor que deseja sacar: "));

if (isNaN(valorSaque) || valorSaque <= 0) {
    console.log("\n[ERRO] Valor inválido ou negativo!");
} else if (valorSaque > saldo) {
    console.log("\n[ERRO] Saldo insuficiente!");
} else if (valorSaque > limiteDiario) {
    console.log("\n[ERRO] O valor excede o seu limite diário!");
} else {
    saldo -= valorSaque;
    console.log("\n----------------------------------------");
    console.log(`Saque de R$ ${valorSaque} realizado com sucesso!`);
    console.log(`Saldo atual: R$ ${saldo}`);
    console.log("----------------------------------------\n");
}
