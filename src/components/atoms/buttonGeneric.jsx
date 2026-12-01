import './styles/buttonGeneric.css';

function ButtonGeneric({ name, funcion = () => {}, type = 'button', disabled = false, className = ''}) {
    return(
        <button 
            type={type} 
            onClick={funcion} 
            disabled={disabled} 
            className={`btn-generico ${className}`}
        >
            {name}
        </button>
    )
}

export default ButtonGeneric;