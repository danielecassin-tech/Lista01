const prompt = require("prompt-sync")();
numero = parseFloat(prompt("Digite um numero inteiro positivo: "));
console.log("Vamos contar até", numero);
for (i = 1; i <= numero; i++){ 
    console.log("Numero:", i);
}
console.log("Fim")