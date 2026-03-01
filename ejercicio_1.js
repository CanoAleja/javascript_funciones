const prompt = require('prompt-sync')();

// -------- FUNCION SUMAR --------
function sumar() {
    let a = parseFloat(prompt("Ingresa el primer número: "));
    let b = parseFloat(prompt("Ingresa el segundo número: "));
    console.log("Resultado:", a + b);
}

// -------- FUNCION RESTAR --------
function restar() {
    let a = parseFloat(prompt("Ingresa el primer número: "));
    let b = parseFloat(prompt("Ingresa el segundo número: "));
    console.log("Resultado:", a - b);
}

// -------- FUNCION MULTIPLICAR --------
function multiplicar() {
    let a = parseFloat(prompt("Ingresa el primer número: "));
    let b = parseFloat(prompt("Ingresa el segundo número: "));
    console.log("Resultado:", a * b);
}

// -------- FUNCION DIVIDIR --------
function dividir() {
    let a = parseFloat(prompt("Ingresa el primer número: "));
    let b = parseFloat(prompt("Ingresa el segundo número: "));
    console.log("Resultado:", a / b);
}

// -------- FUNCION PRINCIPAL --------
function main() {

    console.log("1. Sumar");
    console.log("2. Restar");
    console.log("3. Multiplicar");
    console.log("4. Dividir");

    let opcion = prompt("Elige una opción: ");

    switch (opcion) {
        case "1":
            sumar();
            break;

        case "2":
            restar();
            break;

        case "3":
            multiplicar();
            break;

        case "4":
            dividir();
            break;

        default:
            console.log("Opción no válida");
    }
}

// Ejecutamos el programa
main();