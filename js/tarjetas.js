const categorias = [
    "Sustantivo",
    "Verbo",
    "Adjetivo",
    "Expresión"
];

export function validarTexto(texto) {
    return texto.trim().length > 0;
}

// Validamos las categorías, de esta forma no podrán añadir categorías desde las herramientas de desarrollo del navegador.
export function validarCategoria(categoria) {
    return categorias.includes(categoria);
}

export function validarDificultad(valor) {
    return /^[1-5]$/.test(valor);
}

export function configurarTarjetas(mostrarPantalla) {
    const irTarjetas = document.getElementById("irTarjetas");
    const volverInicio = document.getElementById("volverInicio");
    const formulario = document.getElementById("formularioTarjeta");
    const palabra = document.getElementById("palabra");
    const dificultad = document.getElementById("dificultad");
    const guardar = document.getElementById("guardarTarjeta");

    dificultad.addEventListener("beforeinput", (evento) => {
        if (evento.data !== null && !validarDificultad(evento.data)) {
            evento.preventDefault();
        }
    });

    // Controlar el pegado de los usuarios
    dificultad.addEventListener("paste", (evento) => {
        const texto = evento.clipboardData.getData("text");

        if (!validarDificultad(texto)) {
            evento.preventDefault();
        }
    });

    dificultad.addEventListener("input", () => {
        if (dificultad.value !== "" && !validarDificultad(dificultad.value)) {
            dificultad.value = "";
        }
    });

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
