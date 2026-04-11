import Input from "./Input";
import Opciones from "./Opciones";
import Reloj from "./Reloj";

function Datos(){
    return(
        <div className="Datos">
            <Input/>
            <Opciones/>
            <Reloj/>
        </div>
    );
}
export default Datos;