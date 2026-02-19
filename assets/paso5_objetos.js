function iniciarCalculadora() {
  function calcular(num1, num2, operation) {
    switch (operation) {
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

  function crearOperation(num1, num2, tipo, resultado) {
    return {
      numero1: num1,
      numero2: num2,
      operation: tipo,
      resultado: resultado,
      description: function () {
        return `${this.numero1} ${this.operation} ${this.numero2} = ${this.resultado}`;
      },
    };
  }

  let historial = [];

  while (true) {
    let operation = prompt(
      "Ingresa una operación (suma, resta, multiplicación, división) o 'salir':",
    );

    if (operation === null) continue;

    operation = operation
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""); // Normalizar y eliminar acentos

    if (operation === "salir") {
      alert("Gracias por usar la calculadora");

      let descripciones = historial.map(function (item) {
        return item.description();
      });

      console.log("Historial completo:");
      console.log(descripciones);

      break;
    }

    let num1 = Number(prompt("Ingresa el primer número:"));
    let num2 = Number(prompt("Ingresa el segundo número:"));

    if (isNaN(num1) || isNaN(num2)) {
      alert("Ingresa números válidos");
      continue;
    }

    let resultado = calcular(num1, num2, operation);

    if (resultado === null) continue;

    let nuevaOperation = crearOperation(num1, num2, operation, resultado);
    historial.push(nuevaOperation);

    alert("Resultado: " + resultado);
  }
}
