let contrasenaAlmacenada = null;

function validacion() {
  const MAX_INTENTOS = 4;
  let intentos = 0;

  while (intentos < MAX_INTENTOS) {
    const entrada = prompt("Ingrese una contraseña numérica de 4 dígitos:");
    const numero = Number(entrada);

    if (entrada.length === 4 && !isNaN(numero)) {
      contrasenaAlmacenada = entrada;
      alert("Contraseña registrada correctamente.");
      return true;
    } else {
      intentos++;
      const restantes = MAX_INTENTOS - intentos;
      if (restantes > 0) {
        alert(`Contraseña inválida. Debe tener exactamente 4 dígitos numéricos.\nIntentos restantes: ${restantes}`);
      }
    }
  }

  alert("Número máximo de intentos alcanzado. El programa finalizará.");
  return false;
}

function login() {
  const MAX_INTENTOS = 4;
  let intentos = 0;

  while (intentos < MAX_INTENTOS) {
    const entrada = prompt("Ingrese su contraseña para iniciar sesión:");

    if (entrada === contrasenaAlmacenada) {
      alert("Acceso exitoso. ¡Bienvenido!");
      return true;
    } else {
      intentos++;
      const restantes = MAX_INTENTOS - intentos;
      if (restantes > 0) {
        alert(`Contraseña incorrecta.\nIntentos restantes: ${restantes}`);
      }
    }
  }

  alert("Número máximo de intentos alcanzado. El programa finalizará.");
  return false;
}

const registroExitoso = validacion();

if (registroExitoso) {
  login();
}