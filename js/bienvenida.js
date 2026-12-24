export function iniciarBienvenida(mostrarPantalla) {
    mostrarPantalla("bienvenida");

    function mostrarAcceso() {
        clearTimeout(temporizador);
        document.removeEventListener("keydown", manejarTecla);
        mostrarPantalla("acceso");
    }

    function manejarTecla(evento) {
        if (evento.ctrlKey && evento.key === "F10") {
            evento.preventDefault();
            mostrarAcceso();
        }
    }

    const temporizador = setTimeout(mostrarAcceso, 5000);

    document.addEventListener("keydown", manejarTecla);
}
