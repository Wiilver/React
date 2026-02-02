function Proyectos(){
    const Juego = "Buscaminas";
    const App = "Xitlali Main App"
    
    return(
        <div>
            <p>Esta es una maravillosa lista de los proyextos que hemos creado</p>        
            <ul>
                <li>{Juego}</li>
                <li>{App}</li>
            </ul>
            <hr size = "3px" color = "black"></hr>
        </div>
    );
}
export default Proyectos