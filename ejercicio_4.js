const prompt = require('prompt-sync')();

function sistemaNotas() {

    let nota = parseFloat(prompt("Ingresa tu nota (0 a 100): "));

    if (nota < 60) {
        console.log("Reprobado");
    } 
    else if (nota >= 60 && nota < 90) {
        console.log("Aprobado");
    } 
    else {
        console.log("Excelente");
    }
}

sistemaNotas();