import Encabezado from "./Encabezado";
function Pro_Car(){
    //Creo que esta mal el tbody
    return(
        <table className="Pro_Tabla">
            <thead>
                <tr className="Pro_Encabezado">
                    <Encabezado id = "codigo" nombre = "Codigo ▼"/>
                    <Encabezado id = "nombre" nombre = "Nombre ▲"/>
                    <Encabezado id = "unidad" nombre = "Unidad -"/>
                    <Encabezado id = "subtotal" nombre = "Subtotal -"/>
                </tr>
            </thead>
            <tbody id ="productos"></tbody>
        </table>
    );
}

export default Pro_Car;