import Celda from "./Celda";
import {useEffect, useState} from "react"

function Tablero(props){
    const fila = ["t", "c", "a", "q", "k", "a", "c", "t"];

    function checarTorre(matriz, movimientos, x, y){
        let i = y;
        let j = x;
        while(true){
            if(y == 0) break;
            y--;
            if(matriz[y][x]!=" ") break;
            movimientos[y][x] = "o";
        }
        while(true){
            if(x == 0) break;
            x--;
            if(matriz[y][x]!=" ") break;
            movimientos[y][x] = "o";
        }
        x = j;
        y =  i;
        while(true){
            if(y == 7) break;
            y++;
            if(matriz[y][x]!=" ") break;
            movimientos[y][x] = "o";
        }
        while(true){
            if(x == 7) break;
            x++;
            if(matriz[y][x]!=" ") break;
            movimientos[y][x] = "o";
        }
        return movimientos;
    }

    function checarAlfil(matriz, movimientos, x, y){
        let i = y;
        let j = x;
        while(true){
            if((x==7)||(y==0)) break;
            x++;
            y--;
            if(matriz[y][x]!=" ") break;
            movimientos[y][x] = "o";
        }
        while(true){
            if((x==7)||(y==7)) break;
            x++;
            y++;
            if(matriz[y][x]!=" ") break;
            movimientos[y][x] = "o";
        }
        while(true){
            if((x==0)||(y==7)) break;
            x--;
            y++;
            if(matriz[y][x]!=" ") break;
            movimientos[y][x] = "o";
        }
        while(true){
            if((x==0)||(y==0)) break;
            x--;
            y--;
            if(matriz[y][x]!=" ") break;
            movimientos[y][x] = "o";
        }
        return movimientos;
    }

    function checarCaballo(movimientos, x, y){
        if(x<7){
            if(i>1) movimientos[y-2][x+1]="o";
            if((i>0)&&(x<6)) movimientos[y-1][x+2]="o";
            if((i<7)&&(x<6)) movimientos[y+1][x+2]="o";
            if(i<6) movimientos[y+2][x+1]="o";
        }
        if(x > 0){
            if(i<6) movimientos[y+2][x-1]="o";
            if((i<7)&&(x>1)) movimientos[y+1][x-2]="o";
            if((i>0)&&(x>1)) movimientos[y-1][x-2]="o";
            if(i>1) movimientos[y-2][x-1]="o";
        }
        return movimientos;
    }

    function checarPeligro(matriz, turno){
        peligros = matriz();
        for(let i = 0; i < 8; i++){
            for(let j = 0; j < 8; j++){
                switch(matriz[i][j]){
                    case " ":
                        break;
                    case "i":
                        if(turno){
                            if(i>0){
                                if(j<7){
                                    if(matriz[i-1][j+1]==" ") peligros[i-1][j+1]="o";
                                }
                                if(j>0){
                                    if(matriz[i-1][j-1]==" ") peligros[i-1][j-1]="o";
                                }
                            }
                        }
                        else{
                            if(i<7){
                                if(j<7){
                                    if(matriz[i+1][j+1]==" ") peligros[i+1][j+1]="o";
                                }
                                if(j>0){
                                    if(matriz[i+1][j-1]==" ") peligros[i+1][j-1]="o";
                                }
                            }
                        }
                        break;
                    case "t":
                        peligros = checarTorre(matriz, peligros, j, i);
                        break;
                    case "c":
                        peligros = checarCaballo(peligros, j, i);
                        break;
                    case "a":
                        peligros = checarAlfil(matriz, peligros, j, i);
                        break;
                    case "q":
                        peligros = checarAlfil(matriz, peligros, j, i);
                        peligros = checarTorre(matriz, peligros, j, i);
                        break;
                    case "k":
                        if(i>0){
                            if(j>0) peligros[i-1][j-1] = "o";
                            if(j<7) peligros[i-1][j+1] = "o";
                            peligros[i-1][j]="o";
                        }
                        if(i<7){
                            if(j>0) peligros[i+1][j-1] = "o";
                            if(j<7) peligros[i+1][j+1] = "o";
                            peligros[i+1][j]="o";
                        }
                        if(j<7) peligros[i][j+1]="o";
                        if(j>0) peligros[i][j-1]="o";
                        break;
                }
            }
        }
        return peligros;
    }

    function checarRey(matriz, peligros, turno){
        for(let i = 0; i < 8; i++){
            for(let j = 0; j < 8; j++) if(matriz[i][j]=="k") return peligros[i][j]=="o";
        }
    }

    function checarMovimientos(matriz, turno){
        movimientos = matriz();
        peligros = checarPeligro(matriz, turno);
        for(let i = 0; i < 8; i++){
            for(let j = 0; j < 8; j++){
                switch(matriz[i][j]){
                    case " ":
                        break;
                    case "i":
                        if(turno){
                            if(i==6){
                                if(matriz[i-1][j]==" ") movimientos[i-1][j] = "o";
                                if(matriz[i-2][j]==" ") movimientos[i-2][j] = "o";
                            }
                            else if(i > 0){
                                if(matriz[i-1][j]==" ") movimientos[i-1][j] = "o";
                            }
                            
                        }
                        else{
                            if(i==1){
                                if(matriz[i+1][j]==" ") movimientos[i+1][j] = "o";
                                if(matriz[i+2][j]==" ") movimientos[i+2][j] = "o";
                            }
                            else if(i < 7){
                                if(matriz[i+1][j]==" ") movimientos[i+1][j] = " o";
                            }
                        }
                        break;
                    case "t":
                        movimientos = checarTorre(matriz, movimientos, i, j);
                        break;
                    case "c":
                        movimientos = checarCaballo(movimientos, j, i);
                        break;
                    case "a":
                        movimientos = checarAlfil(matriz, movimientos, j, i);
                        break;
                    case "q":
                        movimientos = checarTorre(matriz, movimientos, j, i);
                        movimientos = checarAlfil(matriz, movimientos, j, i);
                        break;
                    case "k":
                        break;
                }
            }
        }
    }

    function matriz(){
        let matriz = [];
        for(let i = 0; i < 8; i++){
            let arr = [];
            for(let j = 0; j < 8; j++) arr.push(" ");
            matriz.push(arr);
        }
        return matriz;
    }

    const [turno, setTurno] = useState(true);

    const [tab, setTab] = useState(()=>{
        let matriz = [];
        for(let i = 0; i < 8; i++){
            let arr = [];
            let car = " ";
            if((i==1)||(i==6)) car = "i"; 
            else if((i==0)||(i==7)){
                arr = fila;
                matriz.push(arr);
                continue;
            }
            for(let j = 0; j < 8; j++) arr.push(car);
            matriz.push(arr);
        }
        return matriz;
    });

    const [bln, setBln] = useState(()=>{
        let mat = matriz();
        mat[7] = fila;
        for(let i = 0; i < 8; i++) mat[6][i]="i";
        return mat;
    });

    const [ver, setVer] = useState(()=>{
        let mat = matriz();
        mat[0] = fila;
        for(let i = 0; i < 8; i++) mat[1][i]="i";
        return mat;
    });

    const [blnMov, blnMovSet] = useState(()=>matriz);
    const [verMov, verMovSet] = useState(()=>matriz);

    return(
        <>
            <table key = "tabla">
                <tbody key="cuerpo">
                    {tab.map((arr, i)=>{
                        let color = true;
                        console.log(i);
                        return(
                            <tr key = {i}>
                                {arr.map((e, j)=>{
                                    return(
                                        <Celda 
                                            nom   = {`${i},${j}`}
                                            cont  = {e}
                                            clase =  
                                                {i%2==0 ? 
                                                (j%2==0 ? "verde" : "blanco") : 
                                                (j%2==0?"blanco" : "verde")}
                                        />
                                    );
                                })}
                            </tr>
                        );                
                    })} 
                </tbody>
            </table>
        </>
    );
}
export default Tablero