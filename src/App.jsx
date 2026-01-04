import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import MapearElementos from './components/MapearElementos.jsx'
import UsarUseState from './components/UsarUseState.jsx'
import UsarOnChange from './components/UsarOnChange.jsx'
import UsarCondicion from './components/UsarCondicion.jsx'
import StatePorParametro from './components/StatePorParametro.jsx'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [numero, setNumero] = useState(1)
  const [joke, setJoke] = useState("")

  const aumentar = () => {
    setNumero(numero + 1)
  }


  useEffect(() => {
    fetch('https://api.chucknorris.io/jokes/random')
      .then(res => res.json())
      .then(data => {setJoke(data.value)})
      .catch(err => {
        alert(err)
      })
  }, [])

  useEffect(() => {
    if (numero == 3 && joke) {
      alert(joke)
    }
  }, [numero, joke])

  // Los elementos que no tienen etiqueta de cierre 
  // deben de cerrarse a ellos mismos con un /
  return (
    <>
      <UsarUseState />
      <hr />
      <UsarOnChange />
      <hr />
      <MapearElementos />
      <hr />
      <UsarCondicion />
      <hr/>
      <StatePorParametro variable={numero} funcion={aumentar}/>
      <StatePorParametro variable={numero} funcion={aumentar}/>
    </>
  )
}

export default App
