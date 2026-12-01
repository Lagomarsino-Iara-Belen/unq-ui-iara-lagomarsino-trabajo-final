import { useNavigate } from "react-router";
import ButtonGeneric from "../../atoms/buttonGeneric";
import { RUTAS } from "../../../constants/rutas";
import "./home.css";

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="home-container">
            <header className="home-header">
                <h1 className="home-titulo">Palabras Encadenadas</h1>
                <p className="home-subtitulo"> Conecta la última letra con un nuevo comienzo. </p>
                <p className="home-subtitulo"> ¿Hasta dónde llegarás? </p>
            </header>

            <section className="reglas-card">
                <h2 className="reglas-titulo">REGLAS DEL JUEGO</h2>
                <ul className="reglas-lista">
                    <li>
                        Comenzá la partida con una palabra. Cuando escribas la siguiente debe comenzar
                        con la última letra de la palabra anterior. Ej: <strong>manzana → anana</strong>
                    </li>
                    <li>
                        Tenés <strong>15 segundos</strong> para ingresar una palabra válida. Cuando esta se confirma el temporizador
                        vuelve a 15 otra vez.
                    </li>
                    <li>
                        Las palabras válidas son aquellas que existen en el diccionario español, cumplen con las normas
                        del juego y no hayan sido utilizadas anteriormente en la partida.
                    </li>
                </ul>
            </section>

            <div className="home-acciones">
                <ButtonGeneric name="Jugar" funcion={() => navigate(RUTAS.JUGAR)} />
                <ButtonGeneric
                    name="Clasificación"
                    funcion={() => navigate(RUTAS.CLASIFICACION)}
                    className="btn-secundario"
                />
            </div>
        </div>
    );
};

export default Home;