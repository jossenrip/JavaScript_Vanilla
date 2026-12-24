export function iniciarBienvenida(mostrarPantalla) {
    const formulario = document.getElementById("formularioAcceso");
    const usuario = document.getElementById("usuario");

    mostrarPantalla("bienvenida");

    function mostrarAcceso() {
        clearTimeout(temporizador);
        document.removeEventListener("keydown", manejarTecla);
        mostrarPantalla("acceso");
        usuario.focus();
    }

    function manejarTecla(evento) {
        if (evento.ctrlKey && evento.key === "F10") {
            evento.preventDefault();
            mostrarAcceso();
        }
    }

    const temporizador = setTimeout(mostrarAcceso, 5000);

    document.addEventListener("keydown", manejarTecla);

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
    });
}
