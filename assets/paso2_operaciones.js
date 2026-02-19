// Pedir numero y operación
let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let operation = prompt(
  "Ingresa una operación (suma, resta, multiplicación o división):",
);
if (operation === null) {
  alert("Operación cancelada");
  throw new Error("El usuario canceló la operación");
}

operation = operation
  .toLowerCase()
  .trim()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, ""); // Normalizar y eliminar acentos

// Validar entradas

if (isNaN(num1) || isNaN(num2)) {
  alert("Por favor, ingresa números válidos.");
  throw new Error("Entrada no válida: se esperaba un número.");
}
// Resultado de la operación
let resultado;

switch (operation) {
  case "suma":
    resultado = num1 + num2;
    break;

  case "resta":
    resultado = num1 - num2;
    break;

  case "multiplicacion":
    resultado = num1 * num2;
    break;

  case "division":
    if (num2 === 0) {
      alert("No se puede dividir por cero.");
      throw new Error("Error matemático: división por cero.");
    }
    resultado = num1 / num2;
    break;

  default:
    alert("Operación no válida.");
    throw new Error("Operación desconocida.");
}
// Mostrar resultado
alert("El resultado es: " + resultado);
console.log("Resultado:", resultado);
