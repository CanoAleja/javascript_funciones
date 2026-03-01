function imprimirNombre() {
 	const nombre = "Alejandra"; 
	console.log ("Hola, me llamo " +nombre);

	if (nombre === "Alejandra" ){
		console.log ("¡Hola, Alejandra!");
		}
}

function sumarnumeros(numero_1, numero_2) {
    let resultado = numero_1+numero_2;
    console.log ("La suma es: " +resultado);
    
}

function multiplicarnumero (numero1, numero2, numero3){
    let resultado =numero1*numero2*numero3;
    console.log ("El producto es " +resultado);

}

function restarnum (num1, num2){
    return num1 - num2; 

}
const resultado= restarnum (5,3);
console.log ("la resta es " +resultado)