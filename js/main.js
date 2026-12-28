import { iniciarBienvenida } from "./bienvenida.js";
import { registrarVisita } from "./inicio.js";
import { configurarTarjetas } from "./tarjetas.js";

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

    registrarVisita(usuarioActual);
    mostrarPantalla("inicio");
}

iniciarBienvenida(mostrarPantalla, acceder);
configurarTarjetas(mostrarPantalla);
