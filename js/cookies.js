export function guardarCookie(nombre, valor, dias = 365) {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + dias);

    // Serializamos los datos y codificamos los caracteres especiales.
    const contenido = encodeURIComponent(JSON.stringify(valor));

    document.cookie = `${nombre}=${contenido}; expires=${fecha.toUTCString()}; path=/`;
}

export function leerCookie(nombre) {
    const cookies = document.cookie.split(";");

    for (const cookie of cookies) {
        const contenido = cookie.trim();
        const prefijo = nombre + "=";

        if (contenido.startsWith(prefijo)) {
            const valor = contenido.substring(prefijo.length);

            try {
                return JSON.parse(decodeURIComponent(valor));
            } catch (error) {
                return null;
            }
        }
    }

    return null;
}

export function eliminarCookie(nombre) {
    document.cookie = `${nombre}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}
