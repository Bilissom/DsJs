const prompt = require('prompt-sync')();
//Alisson Caio Silva Silveira Firmino
// Atividade 2: Verificar Usuário e Senha
console.log("========================================");
console.log("       ATIVIDADE 2: VERIFICAÇÃO        ");
console.log("========================================");

const usuarioCorreto = "Admin";
const senhaCorreta = "1234";

const usuario = prompt("Usuário: ");
const senha = prompt("Senha: ");

if (usuario === usuarioCorreto && senha === senhaCorreta) {
    console.log("\n----------------------------------------");
    console.log("Acesso concedido! Bem-vindo, Admin.");
    console.log("----------------------------------------\n");
} else {
    console.log("\n----------------------------------------");
    console.log("Acesso negado! Usuário ou senha incorretos.");
    console.log("----------------------------------------\n");
}
