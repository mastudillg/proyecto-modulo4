// Funciones para operaciones
// Funciones que retornan valores
// Llamadas entre funciones

function pedirNumero(mensaje) {
  let valor = prompt(mensaje);

  if (valor === null) return null;

  valor = Number(valor);

  if (isNaN(valor)) {
    alert("Debes ingresar un número válido");
    return null;
  }

  return valor;
}

function calcular(num1, num2, operacion) {
  switch (operacion) {
    case "suma":
      return num1 + num2;

    case "resta":
      return num1 - num2;

    case "multiplicacion":
      return num1 * num2;

    case "division":
      if (num2 === 0) {
        alert("No se puede dividir por cero");
        return null;
      }
      return num1 / num2;

    default:
      alert("Operación no válida");
      return null;
  }
}

let historial = [];

function guardarOperacion(tipo, resultado) {
  historial.push({
    tipo: tipo,
    resultado: resultado,
  });
}

function filtrarPorOperacion(tipoOperacion) {
  return historial.filter(function (item) {
    return item.tipo === tipoOperacion;
  });
}

while (true) {
  let operacion = prompt(
    "Ingresa una operación (suma, resta, multiplicacion, division) o 'salir':",
  );

  if (operacion === null) continue;

  operacion = operacion
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (operacion === "salir") {
    alert("Gracias por usar la calculadora");
    console.log("Historial:", historial);
    console.log("Solo sumas:", filtrarPorOperacion("suma"));
    break;
  }

  let num1 = pedirNumero("Ingresa el primer número:");
  if (num1 === null) continue;

  let num2 = pedirNumero("Ingresa el segundo número:");
  if (num2 === null) continue;

  let resultado = calcular(num1, num2, operacion);

  if (resultado === null) continue;

  guardarOperacion(operacion, resultado);

  alert("Resultado: " + resultado);
}
