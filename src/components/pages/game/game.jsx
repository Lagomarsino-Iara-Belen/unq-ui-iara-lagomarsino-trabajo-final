import { useEffect, useState } from 'react';
import WordChain from '../../molecules/wordChain';
import WordInput from '../../molecules/wordInput';
import { useGame } from '../../../hooks/useGame';
import { ESTADOS } from '../../../context/GameContext';
import './game.css';

const Game = () => {
    const { palabras, estado, reiniciarPartida, abandonarPartida } = useGame();

    // Solo miramos el estado con el que se entró a la página.
    const [estadoAlEntrar] = useState(estado);

    useEffect(() => {
        // Si venís de una partida terminada (ej: "atrás" desde game-over), arranca de cero
        if (estadoAlEntrar === ESTADOS.TERMINADO) {
            reiniciarPartida();
        }

        // Al salir de /jugar con la partida en curso, se pierde el progreso
        return () => abandonarPartida();
    }, [estadoAlEntrar, reiniciarPartida, abandonarPartida]);

    return (
        <div className="game-container">
            <WordChain palabras={palabras} />
            <WordInput />
        </div>
    );
};

export default Game;