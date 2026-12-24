export function esperar(ms) {
    return new Promise((resolver) => {
        setTimeout(resolver, ms);
    });
}

function dosCifras(numero) {
    return numero < 10 ? "0" + numero : String(numero);
}

export function formatearFechaHora(fecha) {
    const dia = dosCifras(fecha.getDate());
    const mes = dosCifras(fecha.getMonth() + 1);
    const anio = fecha.getFullYear();
    const horas = dosCifras(fecha.getHours());
    const minutos = dosCifras(fecha.getMinutes());
    const segundos = dosCifras(fecha.getSeconds());

    return `${dia}/${mes}/${anio} a las ${horas}:${minutos}:${segundos}`;
}
