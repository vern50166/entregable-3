var opcion = "";

while (opcion != "Salir") {

    // Pedir números
    let numero1 = parseFloat(prompt("Ingrese un número:"));
    let numero2 = parseFloat(prompt("Ingrese otro número:"));

    // Pedir operación
    let operacion = prompt("¿Qué operación deseas realizar? (suma, resta, multiplicacion, division)");

    // Funciones matemáticas
    const sumar = (a, b) => a + b;
    const restar = (a, b) => a - b;
    const multiplicar = (a, b) => a * b;
    const dividir = (a, b) => {
        if (b === 0) return "Error: No se puede dividir por cero";
        return a / b;
    };

    // Calculadora
    function calculadora(a, b, operacion) {
        switch (operacion) {
            case "suma":
                return sumar(a, b);
            case "resta":
                return restar(a, b);
            case "multiplicacion":
                return multiplicar(a, b);
            case "division":
                return dividir(a, b);
            default:
                return "Operación no válida";
        }
    }

    let resultado = calculadora(numero1, numero2, operacion);
    console.log("Resultado:", resultado);

    // Preguntar si desea salir
    opcion = prompt("Escribe 'Salir' para terminar o presiona Enter para continuar");
}

console.log("Fin de las operaciones");
