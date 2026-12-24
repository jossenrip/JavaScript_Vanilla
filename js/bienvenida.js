export function iniciarBienvenida(mostrarPantalla) {
    mostrarPantalla("bienvenida");

    setTimeout(() => {
        mostrarPantalla("acceso");
    }, 5000);
}
