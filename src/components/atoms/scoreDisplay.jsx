import './styles/scoreDisplay.css';
import trofeoIcon from '../icons/trophy.svg';

const ScoreDisplay = ({ puntuacion, titulo = 'Tu puntuación' }) => {
    return (
        <div className="puntuacion-section">
            <div className="trofeo-icono">
                <img src={trofeoIcon} alt="Trofeo" />
            </div>

            <div className="puntuacion-info">
                <span className="puntuacion-titulo">{titulo}</span>
                <div className="puntuacion-valor">
                    <span className="puntuacion-numero">{puntuacion}</span>
                    <span className="puntuacion-pts">pts</span>
                </div>
            </div>
        </div>
    );
};

export default ScoreDisplay;