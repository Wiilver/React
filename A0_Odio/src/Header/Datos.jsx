import Input from "./Input";
import Opciones from "./Opciones";
import Reloj from "./Reloj";

function Datos(){
    return(
        <div className="Datos">
            <div className="Controles">
                <Input/>
                {<Opciones/> && 1==2}
            </div>
            <Reloj/>
        </div>
    );
}
export default Datos;