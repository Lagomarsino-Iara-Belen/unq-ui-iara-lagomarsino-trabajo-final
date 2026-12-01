const CLAVE_STORAGE = 'palabras-encadenadas:clasificacion';
export const MAX_JUGADORES = 10;

const esJugadorValido = (jugador) =>
    typeof jugador?.id === 'string' &&
    typeof jugador?.nombre === 'string' &&
    Number.isFinite(jugador?.puntaje);

// Devuelve la clasificación ordenada de mayor a menor puntaje (máximo 10)
export const obtenerClasificacion = () => {
    try {
        const guardada = JSON.parse(localStorage.getItem(CLAVE_STORAGE));
        if (!Array.isArray(guardada)) return [];

        return guardada
            .filter(esJugadorValido)
            .sort((a, b) => b.puntaje - a.puntaje)
            .slice(0, MAX_JUGADORES);
    } catch {
        return [];
    }
};

/**
 * Intenta agregar un jugador a la clasificación.
 * - Si hay menos de 10, se agrega siempre.
 * - Si hay 10, solo entra si supera al último (la lista está ordenada,
 *   así que el último es el de menor puntaje).
 * - Se inserta en su posición y, si sobra uno, se elimina el último.
 * - En caso de empate, queda por debajo de quien ya tenía ese puntaje.
 *
 * Devuelve { agregado, posicion } (posicion empieza en 1).
 * Si no se puede escribir en localStorage, lanza el error.
 */
export const agregarAClasificacion = (nombre, puntaje) => {
    const clasificacion = obtenerClasificacion();
    const ultimo = clasificacion.at(-1);

    const listaLlena = clasificacion.length >= MAX_JUGADORES;
    if (listaLlena && puntaje <= ultimo.puntaje) {
        return { agregado: false, posicion: null };
    }

    const nuevoJugador = {
        id: crypto.randomUUID(),
        nombre,
        puntaje,
        fecha: new Date().toISOString(),
    };

    // Primer jugador con menos puntaje que el nuevo; si no hay, va al final
    const indice = clasificacion.findIndex(jugador => puntaje > jugador.puntaje);
    const posicion = indice === -1 ? clasificacion.length : indice;

    const nuevaClasificacion = [...clasificacion];
    nuevaClasificacion.splice(posicion, 0, nuevoJugador);

    localStorage.setItem(
        CLAVE_STORAGE,
        JSON.stringify(nuevaClasificacion.slice(0, MAX_JUGADORES))
    );

    return { agregado: true, posicion: posicion + 1 };
};