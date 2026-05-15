const prompt = require('prompt-sync')();
//Alisson Caio Silva Silveira Firmino
/**
 * DESAFIO 2: Sistema de Caixa Eletrônico
 * 
 * 1. Solicite: Nome de usuário, Senha, Valor do Saque.
 * 2. Verifique: Usuário e Senha corretos.
 * 3. Regras:
 *    - Permitir saque apenas se o login estiver correto;
 *    - Não permitir saque maior que o Saldo;
 *    - Não permitir Valores Negativos;
 *    - Não permitir saque acima do limite diário;
 *    - Exibir o saldo restante da conta;
 *    - Bloquear depois de 3 tentativas erradas do login;
 * 
 * Dados iniciais:
 * usuário: Admin, Senha: 1234, Saldo Inicial: 5000, Limite diário: 2000
 */

// Configurações Iniciais
const USUARIO_DB = "Admin";
const SENHA_DB = "1234";
let saldo = 5000;
const LIMITE_DIARIO = 2000;

let tentativas = 0;
let loginSucesso = false;

console.log("========================================");
console.log("       SISTEMA DE CAIXA ELETRÔNICO     ");
console.log("========================================\n");

// Fluxo de Autenticação
while (tentativas < 3 && !loginSucesso) {
    console.log(`Tentativa ${tentativas + 1} de 3:`);
    const usuarioDigitado = prompt("Usuário: ");
    const senhaDigitada = prompt("Senha: ");

    if (usuarioDigitado === USUARIO_DB && senhaDigitada === SENHA_DB) {
        loginSucesso = true;
    } else {
        tentativas++;
        console.log(`\n[!] Erro: Usuário ou senha incorretos. Restam ${3 - tentativas} tentativas.\n`);
    }
}

// Verificação de Bloqueio
if (!loginSucesso) {
    console.log("xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx");
    console.log("   CARTÃO BLOQUEADO - PROCURE SUA AGÊNCIA ");
    console.log("xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\n");
    process.exit(); // Encerra o programa
}

// Fluxo de Saque (Só ocorre se o login estiver correto)
console.log("----------------------------------------");
console.log("       LOGIN REALIZADO COM SUCESSO     ");
console.log("----------------------------------------");
console.log(`Saldo disponível: R$ ${saldo.toFixed(2)}`);
console.log(`Limite para saque hoje: R$ ${LIMITE_DIARIO.toFixed(2)}\n`);

const valorSaque = parseFloat(prompt("Informe o valor que deseja sacar: "));

// Validações do Saque
if (isNaN(valorSaque) || valorSaque <= 0) {
    console.log("\n[ERRO] Operação Cancelada: Valor de saque inválido.");
} else if (valorSaque > saldo) {
    console.log("\n[ERRO] Operação Cancelada: Saldo insuficiente.");
} else if (valorSaque > LIMITE_DIARIO) {
    console.log(`\n[ERRO] Operação Cancelada: O valor máximo para saque diário é R$ ${LIMITE_DIARIO.toFixed(2)}.`);
} else {
    // Processamento do Saque
    saldo -= valorSaque;
    console.log("\n========================================");
    console.log("       COMPROVANTE DE OPERAÇÃO         ");
    console.log("========================================");
    console.log(`Saque realizado:   R$ ${valorSaque.toFixed(2)}`);
    console.log(`Saldo restante:    R$ ${saldo.toFixed(2)}`);
    console.log("========================================\n");
}
