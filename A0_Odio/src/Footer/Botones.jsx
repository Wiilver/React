import Boton from "./Boton";

function Botones(){
    return(
        <div className="Botones">
            <Boton id ="pagar" nombre = "Pagar"/>
            <Boton id ="cancelar" nombre = "Cancelar"/>
            <Boton id ="eliminar" nombre = "Eliminar Elementos"/>
        </div>
    );
}

export default Botones