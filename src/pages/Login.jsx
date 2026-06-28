import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../App.css'
import videoFondo from '../assets/santanavinos.mp4'

function Login() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')

  function cambiarUsuario(evento) {
    setUsuario(evento.target.value)
  }

  function cambiarClave(evento) {
    setClave(evento.target.value)
  }

  // CONEXIÓN CON EXPRESS
  async function ingresar() {
    if (usuario === '' || clave === '') {
      setError('Por favor ingrese usuario y contraseña')
      return;
    }

    try {
      const respuesta = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ usuario, clave }),
        credentials: 'include' 
      });

      const datos = await respuesta.json();

      if (respuesta.ok) {
        setError('')
        navigate('/home') 
      } else {
        setError(datos.error || 'Usuario o contraseña incorrectos')
      }
    } catch (err) {
      console.error(err);
      setError('No se pudo conectar con el servidor')
    }
  }

  function irARegistro() {
    navigate('/register')
  }

  return (
    <>
      <div className="video-background">
        <video autoPlay muted loop playsInline id="bg-video">
          <source src={videoFondo} type="video/mp4" />
          Tu navegador no soporta videos.
        </video>
        <div className="overlay">
          <p>Descubre los mejores vinos desde la comodidad de tu hogar.</p>
        </div>
      </div>

      <h1 className="titulo-principal">Santana</h1>

      <div className="container">
        <div className="login-box">
          <h2>Bienvenido</h2>
          <p>Tu tienda de vinos en línea</p>
          
          <label>Usuario</label>
          <input
            type="text"
            placeholder="Ingrese su usuario"
            value={usuario}
            onChange={cambiarUsuario}
          />

          <label>Contraseña</label>
          <input
            type="password"
            placeholder="Ingrese su contraseña"
            value={clave}
            onChange={cambiarClave}
          />

          {error && <p className="error">{error}</p>}

          <button onClick={ingresar}>Iniciar Sesión</button>
          <button className="btn-crear" onClick={irARegistro}>Crear Usuario</button>
        </div>
      </div>
    </>
  )
}

export default Login