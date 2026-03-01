const prompt = require('prompt-sync')();

function mostrarNumeros() {
    for (let i = 1; i <= 5; i++) {
        console.log(i);
    }
}

function esParOImpar() {
    let numero = parseInt(prompt("Ingresa un número: "));

    if (numero % 2 === 0) {
        console.log("Es par");
    } else {
        console.log("Es impar");
    }
}

function mostrarMenu() {
    console.log("1. Mostrar números del 1 al 5");
    console.log("2. Verificar si un número es par o impar");
    console.log("3. Salir");
}

function principal() {

    mostrarMenu();

    let opcion = prompt("Elige una opción: ");

    switch (opcion) {
        case "1":
            mostrarNumeros();
            break;

        case "2":
            esParOImpar();
            break;

        case "3":
            console.log("Programa finalizado");
            break;

        default:
            console.log("Opción inválida");
    }
}

principal();