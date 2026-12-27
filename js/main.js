import { iniciarBienvenida } from "./bienvenida.js";

const pantallas = document.querySelectorAll(".pantalla");

export let usuarioActual = null;

export function mostrarPantalla(id) {
    const destino = document.getElementById(id);

    if (!destino || !destino.classList.contains("pantalla")) {
        return false;
    }

    for (const pantalla of pantallas) {
        pantalla.hidden = pantalla !== destino;
    }

    return true;
}

function acceder(nombre) {
    usuarioActual = {
        nombre: nombre,
        id: nombre.toLowerCase()
    };

    document.getElementById("saludo").textContent = "Hola " + usuarioActual.nombre;

    mostrarPantalla("inicio");
}

iniciarBienvenida(mostrarPantalla, acceder);
