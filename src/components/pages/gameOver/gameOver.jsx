import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { useGame } from '../../../hooks/useGame';
import { ESTADOS } from '../../../context/GameContext';
import { RUTAS } from '../../../constants/rutas';
import { agregarAClasificacion } from '../../../services/leaderboard.service';
import WordChain from '../../molecules/wordChain';
import ScoreDisplay from '../../atoms/scoreDisplay';
import ButtonGeneric from '../../atoms/buttonGeneric';
import './gameOver.css';

const LARGO_MAXIMO_NOMBRE = 20;

const GameOver = () => {
    const {
        palabras, puntuacion, estado, partidaAbandonada,
        resultadoGuardado, reiniciarPartida, marcarResultadoGuardado,
    } = useGame();
    const navigate = useNavigate();

    // Todo se decide con lo que había al entrar. Así, al salir (que reinicia
    // la partida) la página no parpadea vacía ni salta la protección por error.
    const [estadoAlEntrar] = useState(estado);
    const [abandonoAlEntrar] = useState(
        partidaAbandonada || estado === ESTADOS.JUGANDO
    );
    const [resultado] = useState({ palabras, puntuacion });
    const [guardado, setGuardado] = useState(resultadoGuardado);

    const accesoValido = estadoAlEntrar === ESTADOS.TERMINADO;

    useEffect(() => {
        if (accesoValido) return;

        // Si se abandonó una partida, el contexto ya muestra su aviso.
        if (!abandonoAlEntrar) {
            toast.error('Necesitás jugar una partida primero.', {
                toastId: 'jugar-primero',
            });
        }

        navigate(RUTAS.INICIO, { replace: true });
    }, [accesoValido, abandonoAlEntrar, navigate]);

    if (!accesoValido) return null;

    const guardarNombre = (formData) => {
        const nombre = String(formData.get('nombre') ?? '').trim();

        if (!nombre) {
            toast.error('Ingresá tu nombre para guardar tu puntaje.');
            return;
        }

        try {
            const { agregado, posicion } = agregarAClasificacion(nombre, resultado.puntuacion);

            if (agregado) {
                toast.success(`¡Entraste a la clasificación en el puesto #${posicion}!`);
            } else {
                toast.info('Esta vez no alcanzó para entrar al top 10. ¡Seguí intentando!');
            }

            setGuardado(true);
            marcarResultadoGuardado();
        } catch {
            toast.error('No se pudo guardar tu puntaje. Intentá nuevamente.');
        }
    };

    const salirA = (ruta) => {
        reiniciarPartida();
        navigate(ruta);
    };

    return (
        <div className="game-over-container">
            <h1 className="game-over-titulo">¡Se acabó el tiempo!</h1>

            <WordChain
                palabras={resultado.palabras}
                titulo="CADENA GENERADA"
                mostrarBadge={false}
            />

            <ScoreDisplay puntuacion={resultado.puntuacion} titulo="Puntuación final" />

            <section className="guardar-section">
                {guardado ? (
                    <p className="guardado-msg">✓ Tu puntaje ya fue registrado.</p>
                ) : (
                    <>
                        <label htmlFor="nombre-input" className="guardar-label">
                            Ingresá tu nombre para guardar tu puntaje
                        </label>

                        <form action={guardarNombre} className="guardar-form">
                            <input
                                id="nombre-input"
                                name="nombre"
                                type="text"
                                placeholder="Tu nombre..."
                                maxLength={LARGO_MAXIMO_NOMBRE}
                                autoComplete="nickname"
                                aria-required="true"
                            />
                            <ButtonGeneric type="submit" name="Guardar" />
                        </form>
                    </>
                )}
            </section>

            <div className="game-over-acciones">
                <ButtonGeneric
                    name="Reiniciar"
                    funcion={() => salirA(RUTAS.JUGAR)}
                    className="btn-terciario"
                    disabled={!guardado}
                />
                <ButtonGeneric
                    name="Ver clasificación"
                    funcion={() => salirA(RUTAS.CLASIFICACION)}
                    disabled={!guardado}
                />
                <ButtonGeneric
                    name="Volver al inicio"
                    funcion={() => salirA(RUTAS.INICIO)}
                    className="btn-secundario"
                    disabled={!guardado}
                />
            </div>

            {!guardado && (
                <p className="acciones-ayuda">Guardá tu nombre para continuar.</p>
            )}
        </div>
    );
};

export default GameOver;