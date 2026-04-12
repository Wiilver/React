function Productos(){
    return(
        <table className="Tabla">
            <thead className="Encabezados">
                <tr>
                    <td>Codigo</td>
                    <td>Nombre</td>
                    <td>Unidad</td>
                    <td>Subtotal</td>
                </tr>
            </thead>
            <tbody className="Unidades"></tbody>
        </table>
    );
}
export default Productos;