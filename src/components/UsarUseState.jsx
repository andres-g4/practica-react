import { useState } from "react";

function usarUseState() {
  // variable + funcion que cambia la variable, al final pones el valor inicial 
  const [nombre, setNombre] = useState('Camilo');

  const intercambiarNombre = () => {
    if (nombre == 'Camilo') {
      setNombre("Andres")
    } else {
      setNombre("Camilo")
    }
  }
  return (
    <>
      <p>Hola, mi nombre es {nombre}!</p>  
      <button onClick={intercambiarNombre}>Intercambiar nombre</button>
    </>
  )
}

export default usarUseState;
