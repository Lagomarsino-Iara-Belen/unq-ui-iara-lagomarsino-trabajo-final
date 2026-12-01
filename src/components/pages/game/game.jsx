import { useEffect } from 'react';
import WordChain from '../../molecules/wordChain';
import WordInput from '../../molecules/wordInput';
import { useGame } from '../../../hooks/useGame';
import './game.css';

const Game = () => {
    const { abandonarPartida } = useGame();

    // Al salir de /jugar con la partida en curso, se pierde el progreso.
    // (Si venís de una partida terminada, el contexto ya la reinicia solo.)
    useEffect(() => {
        return () => abandonarPartida();
    }, [abandonarPartida]);

    return (
        <div className="game-container">
            <WordChain />
            <WordInput />
        </div>
    );
};

export default Game;