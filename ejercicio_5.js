const prompt = require('prompt-sync')();

function login() {

    let usuario = prompt("Usuario: ");
    let password = prompt("Password: ");

    let usuarioCorrecto = "admin";
    let passwordCorrecto = "1234";

    if (usuario === usuarioCorrecto && password === passwordCorrecto) {
        console.log("Acceso concedido");
    } else {
        console.log("Usuario o contraseña incorrectos");
    }
}

login();