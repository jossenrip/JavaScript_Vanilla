import { iniciarBienvenida } from "./bienvenida.js";

const pantallas = document.querySelectorAll(".pantalla");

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

iniciarBienvenida(mostrarPantalla);
