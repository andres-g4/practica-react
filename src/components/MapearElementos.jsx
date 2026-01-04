export default function MapearElementos() {
  const automoviles = [
    "Toyota Corolla",
    "Honda Civic",
    "Ford Mustang",
    "Chevrolet Camaro",
    "Volkswagen Golf"
  ]
  return (
    <ul>
    {
      automoviles.map((auto, key) => {
        return (
          <li key={key}>{auto}</li>
        )
      })
    }
    </ul>
  )
}
