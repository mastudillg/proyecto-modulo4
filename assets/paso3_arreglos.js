// Crear un arreglo con una lista de elementos
let historial = [];

function guardarOperation(operation, resultado) {
  historial.push({
    tipo: operation,
    resultado: resultado,
  });
}

// Filtrar
function filtrarPorOperation(tipoOperation) {
  return historial.filter(function (item) {
    return item.tipo === tipoOperation;
  });
}

// for, while
while (true) {
  let operation = prompt(
    "Ingresa una operación (suma, resta, multiplicación, división) o 'salir':",
  );

  if (operation === null) continue;

  operation = operation
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (operation === "salir") {
    alert("Gracias por usar la calculadora");
    console.log("Historial completo:", historial);
    console.log("Solo sumas:", filtrarPorOperation("suma"));
    break;
  }

  let num1 = prompt("Ingresa el primer número:");
  if (num1 === null) continue;
  num1 = Number(num1);

  let num2 = prompt("Ingresa el segundo número:");
  if (num2 === null) continue;
  num2 = Number(num2);

  if (isNaN(num1) || isNaN(num2)) {
    alert("Ingresa números válidos");
    continue;
  }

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
        alert("No se puede dividir por cero");
        continue;
      }
      resultado = num1 / num2;
      break;

    default:
      alert("Operación no válida");
      continue;
  }

  guardarOperation(operation, resultado);

  alert("Resultado: " + resultado);
}
