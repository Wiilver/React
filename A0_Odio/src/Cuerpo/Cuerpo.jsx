import Resultados from "./Resultados";
import Pro_Car from "./Pro_Car";
function Cuerpo(){
    return(
        <div className = "Cuerpo">
            <Resultados/>
            <div className="Linea"></div>
            <Pro_Car/>
        </div>
    );
}
export default Cuerpo;