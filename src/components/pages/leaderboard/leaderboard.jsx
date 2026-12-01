import { useState } from 'react';
import { useNavigate } from 'react-router';
import ButtonGeneric from '../../atoms/buttonGeneric';
import { RUTAS } from '../../../constants/rutas';
import { obtenerClasificacion } from '../../../services/leaderboard.service';
import podioIcon from '../../icons/podium.svg';
import usuarioIcon from '../../icons/user.svg';
import './leaderboard.css';

const Leaderboard = () => {
    const navigate = useNavigate();
    const [clasificacion] = useState(obtenerClasificacion);

    return (
        <div className="clasificacion-container">
            <header className="clasificacion-header">
                <h1 className="clasificacion-titulo">Tabla de clasificación</h1>
                <div className="clasificacion-icono">
                    <img src={podioIcon} alt="" />
                </div>
            </header>

            <section className="clasificacion-card">
                {clasificacion.length === 0 ? (
                    <div className="clasificacion-vacia">
                        <p className="vacia-titulo">Aún no se jugaron partidas.</p>
                        <p className="vacia-subtitulo">¡Jugá una y sé el primero en la tabla!</p>
                    </div>
                ) : (
                    <ol className="clasificacion-lista">
                        {clasificacion.map((jugador, index) => (
                            <li key={jugador.id} className="clasificacion-fila">
                                <span className="usuario-posicion-puntaje">{index + 1}º</span>

                                <div className="usuario-icono">
                                    <img src={usuarioIcon} alt="" />
                                </div>

                                <span className="usuario-nombre">{jugador.nombre}</span>

                                <span className="usuario-posicion-puntaje">
                                    {jugador.puntaje}
                                    <span className="usuario-pts">pts</span>
                                </span>
                            </li>
                        ))}
                    </ol>
                )}
            </section>

            <div className="clasificacion-acciones">
                <ButtonGeneric name="Jugar" funcion={() => navigate(RUTAS.JUGAR)} />
                <ButtonGeneric
                    name="Volver al inicio"
                    funcion={() => navigate(RUTAS.INICIO)}
                    className="btn-secundario"
                />
            </div>
        </div>
    );
};

export default Leaderboard;