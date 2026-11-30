
import './styles/wordChain.css';

const WordChain = ({ palabras }) => {
    if (palabras.length === 0) return null;

    return (
        <div className="cadena-section">

            <div className="cadena-header">
                <span>ASÍ VA TU CADENA</span>
                <span className="ultima-badge">
                    ● ÚLTIMA PALABRA
                </span>
            </div>

            <ul className="cadena-lista">
                {palabras.map((palabra, index) => {
                    const esUltima = index === palabras.length - 1;

                    return (
                        <li key={`${palabra}-${index}`}>
                            <div className={`palabra-card ${esUltima ? 'ultima' : ''}`}>
                                {esUltima ? (
                                    <>
                                        {palabra.slice(0, -1)}
                                        <span className="letra-subrayada">
                                            {palabra.at(-1)}
                                        </span>
                                    </>
                                ) : (
                                    palabra
                                )}
                            </div>

                            {!esUltima && (
                                <span className="flecha">&rarr;</span>
                            )}
                        </li>
                    );
                })}
            </ul>

        </div>
    );
};

export default WordChain;
