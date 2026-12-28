export function validarUsuario(nombre) {
    const patron = /^[a-zA-Z](?=.*[0-9])[a-zA-Z0-9._]{4,14}$/;

    return patron.test(nombre);
}

export function iniciarBienvenida(mostrarPantalla, acceder) {
    const formulario = document.getElementById("formularioAcceso");
    const usuario = document.getElementById("usuario");
    const errorUsuario = document.getElementById("errorUsuario");

    mostrarPantalla("bienvenida");

    function mostrarAcceso() {
        // Evitamos que el acceso se ejecute dos veces.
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

    function limpiarError() {
        errorUsuario.textContent = "";
        usuario.removeAttribute("aria-invalid");
    }

    function comprobarUsuario() {
        if (!validarUsuario(usuario.value)) {
            errorUsuario.textContent =
                "El usuario debe tener entre 5 y 15 caracteres, empezar por una letra, contener al menos un número y utilizar solo letras sin acentos, números, puntos o guiones bajos.";

            usuario.setAttribute("aria-invalid", "true");
            usuario.select();

            return false;
        }

        limpiarError();

        return true;
    }

    function intentarAcceso() {
        if (!comprobarUsuario()) {
            return;
        }

        // Evitamos un segundo acceso al perder el foco durante la navegación.
        usuario.removeEventListener("blur", intentarAcceso);
        formulario.removeEventListener("submit", enviarFormulario);

        acceder(usuario.value);
    }

    function enviarFormulario(evento) {
        evento.preventDefault();
        intentarAcceso();
    }

    const temporizador = setTimeout(mostrarAcceso, 5000);

    document.addEventListener("keydown", manejarTecla);

    usuario.addEventListener("blur", intentarAcceso);

    formulario.addEventListener("submit", enviarFormulario);

    usuario.addEventListener("input", () => {
        if (validarUsuario(usuario.value)) {
            limpiarError();
        }
    });
}
