import { useState } from 'react';
import WordChain from '../../molecules/wordChain';
import WordInput from '../../molecules/wordInput';
import './game.css';

const Game = () => {
    const [palabras, setPalabras] = useState([]);

    const agregarPalabra = (palabra) => {
        setPalabras(prev => [...prev, palabra]);
    };

    const reiniciarPartida = () => {
        setPalabras([]);
    };

    return (
        <div className="game-container">

            <WordChain palabras={palabras} />

            <WordInput
                palabras={palabras}
                agregarPalabra={agregarPalabra}
                reiniciarPartida={reiniciarPartida}
            />

        </div>
    );
};

export default Game;