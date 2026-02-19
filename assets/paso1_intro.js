function mostrarMensaje() {
  // 1️⃣ Pedir el nombre PRIMERO
  let nombreUsuario = prompt("¿Cuál es tu nombre?");

  // 2️⃣ Mensaje en consola (ahora sí existe la variable)
  console.log(
    `%c¡Bienvenido/a ${nombreUsuario} a la aplicación de calculadora por consola!`,
    "color: white; background-color: teal; padding: 10px; border-radius: 5px; border: 2px solid black;",
  );

  // 3️⃣ Mensaje en pantalla
  alert("¡Bienvenido!");

  // 4️⃣ Mostrar mensaje en el HTML
  let mensaje = document.getElementById("mensaje");
  mensaje.innerHTML = `
  <p style="
    color: black;
    background-color: lightgreen;
    padding: 10px;
    border: 2px solid green;
    border-radius: 8px;
    width: fit-content;
  ">
    Bienvenido/a ${nombreUsuario} a la aplicación de calculadora
  </p>
`;

  // 5️⃣ Mostrar el dato en consola
  console.log("Nombre del usuario:", nombreUsuario);

  // 6️⃣ Mostrar otro mensaje en pantalla
  document.body.innerHTML += "<p>Hola, " + nombreUsuario + "</p>";
}
