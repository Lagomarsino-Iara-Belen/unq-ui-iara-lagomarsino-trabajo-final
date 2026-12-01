import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import './styles/wordInput.css';
import { toast } from 'react-toastify';
import ButtonGeneric from '../atoms/buttonGeneric';
import ScoreDisplay from '../atoms/scoreDisplay';
import { validateWord } from '../../services/word.service';
import { useGame } from '../../hooks/useGame';
import { RUTAS } from '../../constants/rutas';


const TIEMPO_MAXIMO = 15;

const WordInput = () => {

    const { palabras, puntuacion, agregarPalabra, terminarPartida } = useGame();
    const navigate = useNavigate();

    const [tiempo, setTiempo] = useState(TIEMPO_MAXIMO);
    const [validando, setValidando] = useState(false);

    //.at(-1) me da la ultima palabra, y luego me da la ultima letra de la palabra
    const ultimaLetra = palabras.at(-1)?.at(-1) ?? '';
    const esPrimeraPalabra = palabras.length === 0;

    // Temporizador
    useEffect(() => {
        if (esPrimeraPalabra || validando || tiempo === 0) return;

        const intervalo = setInterval(() => {
            setTiempo(prev => Math.max(prev - 1, 0));
        }, 1000);

        return () => clearInterval(intervalo);

    }, [esPrimeraPalabra, validando, tiempo]);

    // Fin de partida: se acabó el tiempo
    useEffect(() => {
        if (tiempo === 0 && !esPrimeraPalabra) {
            terminarPartida();
            navigate(RUTAS.FIN_DEL_JUEGO);
        }
    }, [tiempo, esPrimeraPalabra, terminarPartida, navigate]);

    // Validar y encadenar palabra
    const enviarPalabra = (formData) => {
        const { palabra } = Object.fromEntries(formData);
        const nuevaPalabra = palabra.trim().toLowerCase();

        if (!nuevaPalabra) {
            toast.error('La palabra a enviar no puede ser vacia.');
            return;
        }

        if (palabras.includes(nuevaPalabra)) {
            toast.error('Esa palabra ya fue utilizada.');
            return;
        }

        if (!esPrimeraPalabra && !nuevaPalabra.startsWith(ultimaLetra) ) {
            toast.error(`La palabra debe comenzar con "${ultimaLetra}".`);
            return;
        }

        setValidando(true);

        validateWord(nuevaPalabra)
            .then((data) => {
                if(!data.exists){
                    toast.error('La palabra no existe en el diccionario.');
                    return;
                }

                agregarPalabra(nuevaPalabra);
                setTiempo(TIEMPO_MAXIMO);
            })
            .catch((error) => {
                if (error.response?.status === 400){
                    toast.error('Solicitud Invalida. Falta la palabra para comprobar')
                } else {
                    toast.error('No se pudo validar la palabra. Intentá nuevamente.')
                }
            })
            .finally(() => setValidando(false))
    };

    const porcentajeTiempo = (tiempo / TIEMPO_MAXIMO) * 100;

    return (
        <>
            <div className="input-section">
                <label htmlFor="palabra-input" className="input-label">
                        {esPrimeraPalabra   ? '¡Empieza la cadena!'
                                            : '¡Sigue la cadena!'}
                </label>

                <form action={enviarPalabra} className="input-group">

                    <input
                        id="palabra-input"
                        name="palabra"
                        type="text"
                        placeholder={
                            esPrimeraPalabra
                                ? 'Escribí tu primera palabra...'
                                : `Una palabra que empiece por «${ultimaLetra}»...`
                        }
                        disabled={tiempo === 0 || validando}
                        required
                    />

                    <ButtonGeneric
                        type="submit"
                        name={validando ? 'Validando...' : 'Encadenar →'}
                        disabled={tiempo === 0 || validando}
                    />

                </form>

            </div>

            <div className="reloj-section">

                <div className="reloj-barra-fondo">
                    <div className="reloj-barra-progreso"
                        style={{ width: `${porcentajeTiempo}%` }}
                    />
                </div>

                <div className="reloj-numero">
                    {tiempo}s
                </div>

            </div>

            <ScoreDisplay puntuacion={puntuacion} />

        </>
    );
};

export default WordInput;


