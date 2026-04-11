function Resultado(props){
    //Evento de clases
    return(
        <tr>
            <td>{props.pro_num}</td>
            <td>{props.pro_nom}</td>
            <td>{props.pro_pre}</td>
            <td>{props.pro_pre * props.uni}</td>
        </tr>
    );
}
export default Resultado;