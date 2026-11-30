
function ButtonGeneric({ name, funcion = () => {}}) {
    return(
        <button onClick={funcion} >
        {name}
        </button>
    )
}

export default ButtonGeneric;