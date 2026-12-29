import { guardarCookie, leerCookie } from "./cookies.js";

const categorias = [
    "Sustantivo",
    "Verbo",
    "Adjetivo",
    "Expresión"
];

// Límite preventivo para la cookie de tarjetas de cada usuario.
const LIMITE_COOKIE = 3800;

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

// Crea una tarjeta con los datos introducidos en el formulario.
export function crearTarjeta(palabra, traduccion, categoria, dificultad) {
  return {
    palabra: palabra.trim(),
    traduccion: traduccion.trim(),
    categoria: categoria,
    dificultad: Number(dificultad),
  };
}

// Genera el nombre de la cookie correspondiente al usuario.
function obtenerNombreCookieTarjetas(usuario) {
  return "vocabapp_tarjetas_" + usuario.id;
}

// Comprueba que una tarjeta almacenada tenga el formato esperado.
function tarjetaValida(tarjeta) {
  return (
    tarjeta !== null &&
    typeof tarjeta === "object" &&
    typeof tarjeta.palabra === "string" &&
    typeof tarjeta.traduccion === "string" &&
    validarTexto(tarjeta.palabra) &&
    validarTexto(tarjeta.traduccion) &&
    validarCategoria(tarjeta.categoria) &&
    Number.isInteger(tarjeta.dificultad) &&
    tarjeta.dificultad >= 1 &&
    tarjeta.dificultad <= 5
  );
}

// Recupera las tarjetas almacenadas del usuario.
export function obtenerTarjetas(usuario) {
  const nombre = obtenerNombreCookieTarjetas(usuario);
  const tarjetas = leerCookie(nombre, []);

  // Detectamos posibles errores en los datos almacenados.
  if (!Array.isArray(tarjetas) || !tarjetas.every(tarjetaValida)) {
    throw new Error("Los datos de las tarjetas no son válidos.");
  }

  return tarjetas;
}

// Almacena el array de tarjetas del usuario.
export function guardarTarjetas(usuario, tarjetas) {
  const nombre = obtenerNombreCookieTarjetas(usuario);

  if (!Array.isArray(tarjetas) || !tarjetas.every(tarjetaValida)) {
    return false;
  }

  return guardarCookie(nombre, tarjetas, 365, LIMITE_COOKIE);
}

export function configurarTarjetas(mostrarPantalla) {
    const irTarjetas = document.getElementById("irTarjetas");
    const volverInicio = document.getElementById("volverInicio");
    const formulario = document.getElementById("formularioTarjeta");
    const palabra = document.getElementById("palabra");
    const traduccion = document.getElementById("traduccion");
    const categoria = document.getElementById("categoria");
    const dificultad = document.getElementById("dificultad");
    const guardar = document.getElementById("guardarTarjeta");

    function formularioValido() {
    return (
            validarTexto(palabra.value) &&
            validarTexto(traduccion.value) &&
            validarCategoria(categoria.value) &&
            validarDificultad(dificultad.value)
        );
    }

    function actualizarBotonGuardar() {
        guardar.disabled = !formularioValido();
    }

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

    formulario.addEventListener("input", actualizarBotonGuardar);
    categoria.addEventListener("change", actualizarBotonGuardar);

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
    });

    irTarjetas.addEventListener("click", () => {
        // Reiniciamos el formulario al entrar de nuevo en la pantalla.
        formulario.reset();
        actualizarBotonGuardar();

        mostrarPantalla("tarjetas");
        palabra.focus();
    });

    volverInicio.addEventListener("click", () => {
        mostrarPantalla("inicio");
        irTarjetas.focus();
    });
}
