import Titulo from "./Titulo";
import Opciones from "./Opciones";
import Input from "./Input";
import Reloj from "./Reloj";

function Header(){
    return(
    <div className="Principal">
        <Titulo/>
        <Opciones/>
        <Input/>
        <Reloj/>
    </div>
    );
}
export default Header;