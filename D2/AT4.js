const prompt = require('prompt-sync')();
//Alisson Caio Silva Silveira Firmino
// Atividade 4: Simular bloqueio após 3 tentativas
console.log("========================================");
console.log("       ATIVIDADE 4: SEGURANÇA          ");
console.log("========================================");

const usuarioCorreto = "Admin";
const senhaCorreta = "1234";
let tentativas = 0;
let logado = false;

while (tentativas < 3 && !logado) {
    console.log(`Tentativa ${tentativas + 1} de 3:`);
    const user = prompt("Usuário: ");
    const pass = prompt("Senha: ");

    if (user === usuarioCorreto && pass === senhaCorreta) {
        logado = true;
        console.log("\nAcesso permitido!");
    } else {
        tentativas++;
        console.log(`\n[AVISO] Credenciais incorretas! Restam ${3 - tentativas} tentativas.\n`);
    }
}

if (!logado) {
    console.log("========================================");
    console.log("   CONTA BLOQUEADA POR SEGURANÇA       ");
    console.log("========================================");
}
