import { leerCookie, guardarCookie } from "./cookies.js";
import { formatearFechaHora } from "./utilidades.js";

export function registrarVisita(usuario) {
    const clave = "vocabapp_visita_" + usuario.id;
    // Recuperamos la visita anterior antes de actualizar la cookie.
    const anterior = leerCookie(clave);

    const saludo = document.getElementById("saludo");
    const visita = document.getElementById("ultimaVisita");

    saludo.textContent = "Hola " + usuario.nombre;

    if (typeof anterior === "number" && Number.isFinite(new Date(anterior).getTime())) {
        visita.textContent = "Última visita: " + formatearFechaHora(new Date(anterior));
    } else {
        visita.textContent = "Es tu primera visita";
    }

    guardarCookie(clave, Date.now());
}
