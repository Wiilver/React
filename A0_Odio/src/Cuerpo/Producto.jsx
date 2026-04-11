function Producto(props){
    return(
        <tr>
            <td tabIndex={props.num+1} className={props.clase}>{props.pro_num}&nbsp;-&nbsp;{props.pro_nom}</td>
        </tr>
    );
}
export default Producto;