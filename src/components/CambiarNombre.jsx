import { useState } from "react";

function IntercambiarNombre() {
  const automoviles = [
    "Toyota Corolla",
    "Honda Civic",
    "Ford Mustang",
    "Chevrolet Camaro",
    "Volkswagen Golf"
  ]
  // variable + funcion que cambia la variable, al final pones el valor inicial 
  const [nombre, setNombre] = useState('Camilo');

  const cambiarNombre = () => {
    if (nombre == 'Camilo') {
      setNombre("Andres")
    } else {
      setNombre("Camilo")
    }
  }
  return (
    <>
      <p>Hola, mi nombre es {nombre}!</p>  
      <button onClick={cambiarNombre}>Cambiar nombre</button>
      <ul>
        {
          automoviles.map((auto), id => (
            <li key={id}>{auto}</li>
          ))
        }
      </ul>
    </>
  )
}

export default IntercambiarNombre;
