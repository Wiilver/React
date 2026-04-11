import { useState } from "react";

function Celda(props){
    const [clase, setClase] = useState(props.clase);
    function movimientoPeon(turno, x, y){
        if(turno){
            if(y==6){
                if(matriz[y-1][x]==" ") document.getElementById(`${y-1},${x}`).classList.add = "amarillo";
                if(matriz[y-2][x]==" ") document.getElementById(`${y-2},${x}`).classList.add = "amarillo";
            }
            else if(y > 0){
                if(matriz[y-1][x]==" ") document.getElementById(`${y-1},${x}`).classList.add = "amarillo";
            }
            
        }
        else{
            if(y==1){
                if(matriz[y+1][x]==" ") movimientos[y+1][x] = "o";
                if(matriz[y+2][x]==" ") movimientos[y+2][x] = "o";
            }
            else if(y < 7){
                if(matriz[y+1][x]==" ") movimientos[y+1][x] = " o";
            }
        }
    }

    function movimientoTorre(){

    }

    function movimientoCaballo(){
        
    }

    function movimientoAlfil(){
        
    }

    function movimientoReina(){
        
    }

    function movimientoRey(){
        
    }
    function movimiento(p){
        switch(p){
            case " ":
                break;
            case "i":
                break;
            case "t":
                break;
            case "c":
                break;
            case "a":
                break;
            case "q":
                break;
            case "k":
                break;
        }
    }
    function c(e){
        console.log(e.currentTarget.textContent);

    }
    return(
        <>
            <td 
                className = {props.clase} 
                key = {props.nom} 
                id = {props.nom} 
                onClick={e=>c(e)}
            >{props.cont}</td>
        </>
    );
}
export default Celda;