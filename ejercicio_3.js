const prompt = require('prompt-sync')();

function tablaMultiplicar() {

    let numero = parseInt(prompt("Ingresa un número: "));

    for (let i = 1; i <= 10; i++) {
        console.log(numero + " x " + i + " = " + (numero * i));
    }
}

tablaMultiplicar();