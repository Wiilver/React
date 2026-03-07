import Btn from "./Btn";
import Tablero from "./Tablero";
import {useState} from "react"

function App() {
  const [juego, setJuego] = useState(false);
  return (
    <>
      {!juego && <Btn setJuego = {setJuego}/>}
      {juego && <Tablero/>}
    </>
  );
}

export default App