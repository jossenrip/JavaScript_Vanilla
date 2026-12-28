export function configurarTarjetas(mostrarPantalla) {
    const irTarjetas = document.getElementById("irTarjetas");
    const volverInicio = document.getElementById("volverInicio");
    const formulario = document.getElementById("formularioTarjeta");
    const palabra = document.getElementById("palabra");
    const guardar = document.getElementById("guardarTarjeta");

    irTarjetas.addEventListener("click", () => {
        // Reiniciamos el formulario al entrar de nuevo en la pantalla.
        formulario.reset();
        guardar.disabled = true;

        mostrarPantalla("tarjetas");
        palabra.focus();
    });

    volverInicio.addEventListener("click", () => {
        mostrarPantalla("inicio");
        irTarjetas.focus();
    });
}
