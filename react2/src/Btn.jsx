function Btn(props){
    function iniciar(){
        props.setJuego(true);
    }
    return(
        <>
            <button onClick={iniciar}>Iniciar</button>
        </>
    );
}
export default Btn