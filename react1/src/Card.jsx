import logo from "./assets/logo.png"
function Card(){
    return(
        <div className="card">
            <img alt = "Xitlali Logo" src = {logo} type = "image/png" className = "fotocard"></img>
            <h3 className = "titulo-card">Xitlali</h3>
            <p className = "texto-card">
                Xitlali es una desarrolladora de software, orientado a la expocision de 
                nuestros logros academicos a a lo largo de los años
            </p>
        </div>
    );
}
export default Card