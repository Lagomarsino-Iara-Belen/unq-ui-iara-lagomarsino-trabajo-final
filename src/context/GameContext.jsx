import { createContext, useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';

export const GameContext = createContext(null);

export const ESTADOS = {
    INACTIVO: 'inactivo',     // todavía no se jugó (o se reinició)
    JUGANDO: 'jugando',       // ya hay al menos una palabra en la cadena
    TERMINADO: 'terminado',   // se acabó el tiempo
};

// Partida terminada: se guarda completa para que game-over sobreviva a un F5.
const CLAVE_TERMINADA = 'palabras-encadenadas:ultima-partida';
// Partida en curso: solo se guarda una marca, para detectar si se abandonó al recargar.
const CLAVE_EN_CURSO = 'palabras-encadenadas:partida-en-curso';

const leerPartidaGuardada = () => {
    try {
        const guardada = JSON.parse(sessionStorage.getItem(CLAVE_TERMINADA));
        const palabras = guardada?.palabras;

        if (
            Array.isArray(palabras) &&
            palabras.length > 0 &&
            palabras.every(palabra => typeof palabra === 'string')
        ) {
            return palabras;
        }
    } catch {
        // JSON inválido o storage no disponible: arrancamos sin partida
    }
    return null;
};

const huboPartidaEnCurso = () => {
    try {
        return sessionStorage.getItem(CLAVE_EN_CURSO) !== null;
    } catch {
        return false;
    }
};

const avisarAbandono = () => {
    toast.warn('Saliste de la partida en curso y se perdió el progreso.', {
        toastId: 'partida-abandonada', // evita duplicados (StrictMode)
    });
};

export const GameProvider = ({ children }) => {
    const [partidaGuardada] = useState(leerPartidaGuardada);

    const [palabras, setPalabras] = useState(partidaGuardada ?? []);
    const [estado, setEstado] = useState(
        partidaGuardada ? ESTADOS.TERMINADO : ESTADOS.INACTIVO
    );

    // true si al cargar la app había una partida en curso (se recargó o se cambió la URL a mano)
    const [partidaAbandonada, setPartidaAbandonada] = useState(huboPartidaEnCurso);

    // Copia del estado que se actualiza al instante (no espera al re-render).
    const estadoRef = useRef(estado);

    const cambiarEstado = useCallback((nuevoEstado) => {
        estadoRef.current = nuevoEstado;
        setEstado(nuevoEstado);
    }, []);

    const puntuacion = useMemo(
        () => palabras.reduce((total, palabra) => total + palabra.length, 0),
        [palabras]
    );

    // Sincroniza con sessionStorage
    useEffect(() => {
        try {
            if (estado === ESTADOS.TERMINADO) {
                sessionStorage.setItem(CLAVE_TERMINADA, JSON.stringify({ palabras }));
            } else {
                sessionStorage.removeItem(CLAVE_TERMINADA);
            }

            if (estado === ESTADOS.JUGANDO) {
                sessionStorage.setItem(CLAVE_EN_CURSO, '1');
            } else {
                sessionStorage.removeItem(CLAVE_EN_CURSO);
            }
        } catch {
            // Si el storage falla, el juego sigue funcionando en memoria
        }
    }, [estado, palabras]);

    // Abandono detectado al recargar: se avisa una sola vez
    useEffect(() => {
        if (!partidaAbandonada) return;
        avisarAbandono();
        setPartidaAbandonada(false);
    }, [partidaAbandonada]);

    const agregarPalabra = useCallback((palabra) => {
        setPalabras(prev => [...prev, palabra]);
        cambiarEstado(ESTADOS.JUGANDO);
    }, [cambiarEstado]);

    const terminarPartida = useCallback(() => {
        cambiarEstado(ESTADOS.TERMINADO);
    }, [cambiarEstado]);

    const reiniciarPartida = useCallback(() => {
        setPalabras([]);
        cambiarEstado(ESTADOS.INACTIVO);
    }, [cambiarEstado]);

    // Se llama al salir de /jugar dentro de la app (ej: botón "atrás").
    // Si la partida seguía en curso, se pierde y se avisa.
    const abandonarPartida = useCallback(() => {
        if (estadoRef.current === ESTADOS.JUGANDO) {
            reiniciarPartida();
            avisarAbandono();
        }
    }, [reiniciarPartida]);

    const value = useMemo(() => ({
        palabras,
        puntuacion,
        estado,
        partidaAbandonada,
        agregarPalabra,
        terminarPartida,
        reiniciarPartida,
        abandonarPartida,
    }), [palabras, puntuacion, estado, partidaAbandonada, agregarPalabra, terminarPartida, reiniciarPartida, abandonarPartida]);

    return (
        <GameContext.Provider value={value}>
            {children}
        </GameContext.Provider>
    );
};