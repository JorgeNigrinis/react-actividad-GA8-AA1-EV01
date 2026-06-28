import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../App.css'
import videoFondo from '../assets/santanavinos.mp4'

function Register() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState('')
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // CONEXIÓN CON EXPRESS
  const registrarUsuario = async (e) => {
    e.preventDefault()

    if (usuario === '' || nombre === '' || correo === '' || password === '') {
      setError('Complete todos los campos')
      return
    }

    try {
      const respuesta = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          usuario,
          clave: password, 
          nombre,
          correo
        })
      });

      const datos = await respuesta.json();

      if (respuesta.ok) {
        setError('')
        alert('Usuario registrado correctamente en la Base de Datos')
        navigate('/')
      } else {
        setError(datos.error || 'Error al registrar el usuario')
      }
    } catch (err) {
      console.error(err);
      setError('Error de conexión con el servidor')
    }
  }

  return (
    <>
      <div className="video-background">
        <video autoPlay muted loop playsInline id="bg-video">
          <source src={videoFondo} type="video/mp4" />
          Tu navegador no soporta videos.
        </video>
        <div className="overlay">
          <p>Únete a Santana y descubre nuestra colección de vinos.</p>
        </div>
      </div>

      <h1 className="titulo-principal">Santana</h1>

      <div className="container">
        <div className="login-box">
          <h2>Crear Usuario</h2>
          <p>Registro de nuevos clientes</p>

          <label>Usuario</label>
          <input
            type="text"
            placeholder="Ingrese su usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />

          <label>Nombre Completo</label>
          <input
            type="text"
            placeholder="Ingrese su nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <label>Correo Electrónico</label>
          <input
            type="email"
            placeholder="Ingrese su correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />

          <label>Contraseña</label>
          <input
            type="password"
            placeholder="Ingrese su contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button onClick={registrarUsuario}>Registrarse</button>
          <button className="btn-crear" onClick={() => navigate('/')}>Volver al Login</button>
        </div>
      </div>
    </>
  )
}

export default Register