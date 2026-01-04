import { useState } from "react"
import AdminPanel from "./AdminPanel"
import LoginForm from "./LoginForm"

export default function usarCondicion() {
  const [password, setPassword] = useState("")
  const [verificado, setVerificado] = useState(false)
  const logueado = "Estas logueado"

  const verificacion = () => {
    if (password.length < 8) return
    setVerificado(true)
  }
  return (
    <>
      <span className={password.length < 8 ? "rojo" : "verde"}>La contrasena debe contener al menos 8 caracteres</span>
      <br />
      <label>Contrasena</label>
      <input type="password" onChange={e => setPassword(e.target.value)} /> 
      <button onClick={verificacion}>Ingresar</button>
      {
        !verificado ? <LoginForm/> : <AdminPanel/>
      }
      {
        verificado && <p className="verde">{logueado}</p>
      }
    </>
  )
}
