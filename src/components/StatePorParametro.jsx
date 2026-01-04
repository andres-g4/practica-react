export default function statePorParametro({variable, funcion}) {
  return (
    <button onClick={funcion}>Hola x{variable}</button>
  )
}
