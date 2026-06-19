//pedir valor inicial final e incremento.

//usar modulo pronpt
const prompt = require("prompt-sync")();

//solicitando informações usuario
inicial = prompt("Digite o valor inicial: ");
final = prompt("Digite o valor final: ");
incremento = prompt("Digite o incremento: ");

//exibe informações de usuario
console.log(`valor inicial: ${inicial}  valor final: ${final} incremento: ${incremento}`);
console.log("o programa conta de 10 a 1");
for (i = inicial; i >= final; i = i + incremento) {
  console.log("numero: ", i);
}
console.log("fim");