function Celda(props){
    return(
        <>
            <td className = {props.clase}key = {props.nom}>{props.cont}</td>
        </>
    );
}
export default Celda;