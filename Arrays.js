// Ejercicio 1

const prompt = require("prompt-sync")();

function calcularPropina(total, porcentaje) {
    return total + (total * porcentaje / 100);
}

const total = Number(prompt("Ingrese el total de la cuenta: "));
const porcentaje = Number(prompt("Ingrese el porcentaje de propina: "));

const montoFinal = calcularPropina(total, porcentaje);

console.log(`Monto final a pagar: $${montoFinal}`);



// Ejercicio 2

function validarContraseña(contraseña) {
    return contraseña.length >= 8 &&
           /\d/.test(contraseña) &&
           /[A-Z]/.test(contraseña);
}

let contraseña = prompt("Ingrese una contraseña: ");

console.log(validarContraseña(contraseña));



//Ejercicio 3

const inventario = [
    { nombre: "Camisa", precio: 20 },
    { nombre: "Zapatos", precio: 50 },
    { nombre: "Abrigo", precio: 150 },
    { nombre: "Vestido", precio: 80 }
];

function buscarProducto(nombre, inventario) {
    for (let producto of inventario) {
        if (producto.nombre === nombre) {
            return producto;
        }
    }
    return null;
}

let nombreProducto = prompt("Ingrese el nombre del producto: ");

console.log(buscarProducto(nombreProducto, inventario));



//Ejercicio 4

function calcularPromedio(notas) {
    let suma = 0;

    for (let nota of notas) {
        suma += nota;
    }

    return (suma / notas.length).toFixed(2);
}

let entrada = prompt("Ingrese las notas separadas por comas: ");

let notas = entrada.split(",").map(nota => Number(nota));

console.log("Promedio:", calcularPromedio(notas));



//Ejercicio 5

const usuarios = [
    { nombre: "Ana", edad: 25 },
    { nombre: "Juan", edad: 17 },
    { nombre: "María", edad: 30 },
    { nombre: "Pedro", edad: 15 },
    { nombre: "Laura", edad: 22 }
];

function filtrarUsuarios(usuarios, edadMinima) {
    return usuarios.filter(usuario => usuario.edad >= edadMinima);
}

let edadMinima = Number(prompt("Ingrese la edad mínima: "));

let resultado = filtrarUsuarios(usuarios, edadMinima);

console.log("Usuarios que cumplen con la edad mínima:");
console.log(resultado);



//Ejercicio 6

function contarPalabras(texto) {
    return texto.trim().split(" ").length;
}

let texto = prompt("Ingrese un texto: ");

console.log("Número de palabras:", contarPalabras(texto));


// Ejercicio 7

function retirarDinero(saldo, monto) {
    if (monto > saldo) {
        return "Fondos insuficientes";
    } else {
        return "Nuevo saldo: $" + (saldo - monto);
    }
}

let saldo = Number(prompt("Ingrese su saldo actual: "));
let monto = Number(prompt("Ingrese el monto a retirar: "));

console.log(retirarDinero(saldo, monto));



// Ejercicio 8 

function convertirMoneda(monto, monedaDestino) {
    if (monedaDestino.toUpperCase() === "USD") {
        return (monto / 4000).toFixed(2) + " USD";
    } else if (monedaDestino.toUpperCase() === "EUR") {
        return (monto / 4500).toFixed(2) + " EUR";
    } else {
        return "Moneda no válida";
    }
}

let montoCOP = Number(prompt("Ingrese el monto en COP: "));
let monedaDestino = prompt("Ingrese la moneda de destino (USD o EUR): ");

console.log(convertirMoneda(monto, monedaDestino));