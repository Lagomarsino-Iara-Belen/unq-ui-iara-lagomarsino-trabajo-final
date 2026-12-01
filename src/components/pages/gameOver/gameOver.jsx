import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { useGame } from '../../../hooks/useGame';
import { ESTADOS } from '../../../context/GameContext';
import WordChain from '../../molecules/wordChain';
import ScoreDisplay from '../../atoms/scoreDisplay';
import ButtonGeneric from '../../atoms/buttonGeneric';
import './gameOver.css';

const GameOver = () => {
    const { palabras, puntuacion, estado, partidaAbandonada, reiniciarPartida } = useGame();
    const navigate = useNavigate();

    // Todo se decide con lo que había al entrar, así al tocar "Reiniciar"
    // (que cambia el estado) no salta la protección por error.
    const [estadoAlEntrar] = useState(estado);
    const [abandonoAlEntrar] = useState(
        partidaAbandonada || estado === ESTADOS.JUGANDO
    );
    const accesoValido = estadoAlEntrar === ESTADOS.TERMINADO;

    useEffect(() => {
        if (accesoValido) return;

        // Si se abandonó una partida, el contexto ya muestra su aviso
        // (y ya reinició la partida). Si no, nunca se jugó.
        if (!abandonoAlEntrar) {
            toast.error('Necesitás jugar una partida primero.', {
                toastId: 'jugar-primero',
            });
        }

        navigate('/', { replace: true });
    }, [accesoValido, abandonoAlEntrar, navigate]);

    if (!accesoValido) return null;

    const jugarDeNuevo = () => {
        reiniciarPartida();
        navigate('/jugar');
    };

    const volverAlInicio = () => {
        reiniciarPartida();
        navigate('/');
    };

    return (
        <div className="game-over-container">
            <h1 className="game-over-titulo">¡Se acabó el tiempo!</h1>

            <WordChain
                palabras={palabras}
                titulo="CADENA GENERADA"
                mostrarBadge={false}
            />

            <ScoreDisplay puntuacion={puntuacion} titulo="Puntuación final" />

            <div className="game-over-acciones">
                <ButtonGeneric name="Reiniciar" funcion={jugarDeNuevo} />
                <ButtonGeneric
                    name="Volver al inicio"
                    funcion={volverAlInicio}
                    className="btn-secundario"
                />
            </div>
        </div>
    );
};

export default GameOver;