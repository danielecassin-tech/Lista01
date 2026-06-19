//contagem regressiva de 30 até 1;
console.log("Este programa conta de 10 até 1");
for (i = 30; i >= 1; i--) {
    //Marca os numeros divisiveis por 4 [numero]
    if( i % 4 == 0){
        console.log(`[${i}]`);
    }
    //Se não for divisivel por 4 exibe sem [
    else {
        console.log("Numero: ", i)
    }
}
console.log("Fim");