import { useNavigate } from "react-router";
import ButtonGeneric from "../../atoms/buttonGeneric";

const Home = () => {
    const navigate = useNavigate();

    return(
        <>
            <p> Palabras Encadenadas </p>
            <p> Conecta la última letra con un nuevo comienzo. ¿Hasta dónde llegarás? </p>
            <p> Reglas del juego: </p>
            <ul>
                <li> Comenza la partida con una palabra. Cuando escribas la siguiente debe comenzar 
                    con la ultima letra de la palabra anterior. Ej: manzana → anana </li>
                <li> Tenes 15 segundos para ingresar una palabra valida. Cuando esta se confirma el temporizador 
                    vuelve a 15 otra vez.
                </li>
                <li> Las palabras validas son aquella que existen en el diccionario español, cumpla con las normas 
                    del juego y no haya sido utilizada anteriormente en la partida. </li>
            </ul>
            <ButtonGeneric name="Jugar" funcion={() => navigate('/jugar')} />
        </>
    )
}

export default Home;