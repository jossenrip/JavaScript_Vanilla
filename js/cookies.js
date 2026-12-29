// Guarda un valor en una cookie durante los días indicados.
export function guardarCookie(
  nombre,
  valor,
  dias = 365,
  limite = Infinity
) {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + dias);

  // Convertimos el valor a JSON y codificamos su contenido.
  const contenido = encodeURIComponent(JSON.stringify(valor));

  const cookie = `${nombre}=${contenido}`;

  // Evitamos superar el límite de almacenamiento establecido.
  if (cookie.length > limite) {
    return false;
  }

  document.cookie = `${cookie}; expires=${fecha.toUTCString()}; path=/`;

  // Comprobamos si el navegador ha almacenado el contenido.
  return obtenerContenidoCookie(nombre) === contenido;
}

// Obtiene el contenido de una cookie sin decodificarlo.
function obtenerContenidoCookie(nombre) {
  const cookies = document.cookie.split(";");
  const prefijo = nombre + "=";

  for (const cookie of cookies) {
    const contenido = cookie.trim();

    if (contenido.startsWith(prefijo)) {
      return contenido.substring(prefijo.length);
    }
  }

  return null;
}

// Recupera el valor original almacenado en una cookie.
export function leerCookie(nombre, valorInicial = null) {
  const contenido = obtenerContenidoCookie(nombre);

  if (contenido === null) {
    return valorInicial;
  }

  try {
    return JSON.parse(decodeURIComponent(contenido));
  } catch (error) {
    return null;
  }
}

// Elimina una cookie estableciendo una fecha de expiración pasada.
export function eliminarCookie(nombre) {
  document.cookie = `${nombre}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}
