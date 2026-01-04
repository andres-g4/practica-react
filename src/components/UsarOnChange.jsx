import { useState } from "react"

function usarOnChange() {
  const [nombre, setNombre] = useState("Camilo");

  const cambioEnVivo = (nuevoNombre) => {
    setNombre(nuevoNombre)
  }
  return (
    <>
      <p>Mi nombre es: {nombre}</p> 
      <input type="text" placeholder="Ingresa tu nombre" onChange={e => cambioEnVivo(e.target.value)} />
    </>
  )
}

export default usarOnChange;
