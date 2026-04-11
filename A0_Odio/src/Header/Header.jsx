import "./Header.css";
import Encabezado from "./Encabezado";
import Datos from "./Datos";
import Resultados from "./Resultados";

function Header(){
    return(
        <div className="Header">
            <Encabezado/>
            <Datos/>
            <Resultados/>
        </div>
    );
}
export default Header;