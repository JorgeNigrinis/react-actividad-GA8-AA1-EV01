import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../Home.css'

function Home() {
  const navigate = useNavigate()
  const [seccion, setSeccion] = useState('inicio')
  const [usuarioActivo, setUsuarioActivo] = useState('')
  
  // El estado de vinos ahora inicia vacío, ya que vendrá de la base de datos
  const [vinos, setVinos] = useState([])

  const [nombre, setNombre] = useState('')
  const [tipo, setTipo] = useState('')
  const [precio, setPrecio] = useState('')
  const [idEditar, setIdEditar] = useState(null)

  // 1. VALIDAR SESIÓN AL ENTRAR
  useEffect(() => {
    const verificarSesion = async () => {
      try {
        const respuesta = await fetch('http://localhost:3000/validar', {
          method: 'GET',
          credentials: 'include'
        });
        const datos = await respuesta.json();

        if (respuesta.ok) {
          setUsuarioActivo(datos.usuario);
        } else {
          navigate('/');
        }
      } catch (err) {
        console.error(err);
        navigate('/');
      }
    };

    verificarSesion();
  }, [navigate]);

  // 2. OBTENER LOS VINOS DE LA BASE DE DATOS
  const obtenerVinos = async () => {
    try {
      const respuesta = await fetch('http://localhost:3000/vinos');
      if (respuesta.ok) {
        const datos = await respuesta.json();
        setVinos(datos);
      } else {
        console.error('Error al traer los vinos del servidor');
      }
    } catch (err) {
      console.error('Error de conexión:', err);
    }
  };

  // Cargar los vinos automáticamente al cargar el componente
  useEffect(() => {
    obtenerVinos();
  }, []);


  const cerrarSesion = () => {
    navigate('/')
  }

  // 3. ACCIÓN: AGREGAR O ACTUALIZAR VINO EN SQL
  const guardarVino = async () => {
    if (nombre === '' || tipo === '' || precio === '') {
      alert('Complete todos los campos')
      return
    }

    try {
      if (idEditar !== null) {
        
        const respuesta = await fetch(`http://localhost:3000/vinos/${idEditar}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombre, tipo, precio })
        });

        if (respuesta.ok) {
          
          setVinos(vinos.map((vino) => 
            vino.id === idEditar ? { ...vino, nombre, tipo, precio } : vino
          ));
          setIdEditar(null);
        } else {
          alert('No se pudo actualizar el vino en la BD');
        }

      } else {
                const respuesta = await fetch('http://localhost:3000/vinos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombre, tipo, precio })
        });

        if (respuesta.ok) {
          const nuevoVinoBD = await respuesta.json();
                    setVinos([...vinos, nuevoVinoBD]);
        } else {
          alert('No se pudo guardar el vino en la BD');
        }
      }

      setNombre('')
      setTipo('')
      setPrecio('')

    } catch (err) {
      console.error('Error al procesar la solicitud:', err);
    }
  }

    const eliminarVino = async (id) => {
    if (!window.confirm('¿Está seguro de eliminar este vino?')) return;

    try {
      const respuesta = await fetch(`http://localhost:3000/vinos/${id}`, {
        method: 'DELETE'
      });

      if (respuesta.ok) {
                setVinos(vinos.filter(vino => vino.id !== id));
      } else {
        alert('Error al intentar eliminar el vino de la base de datos');
      }
    } catch (err) {
      console.error('Error de conexión:', err);
    }
  }

  const prepararEditarVino = (vino) => {
    setNombre(vino.nombre)
    setTipo(vino.tipo)
    setPrecio(vino.precio)
    setIdEditar(vino.id)
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Santana</h2>
        <p style={{ color: 'white', paddingLeft: '20px' }}>Hola, {usuarioActivo}!</p>
        <ul>
          <li onClick={() => setSeccion('inicio')}> Inicio</li>
          <li onClick={() => setSeccion('vinos')}> Vinos</li>
          <li> Usuarios</li>
          <li> Ventas</li>
        </ul>
        <button className="logout-btn" onClick={cerrarSesion}>Cerrar Sesión</button>
      </aside>

      <main className="content">
        {seccion === 'inicio' && (
          <>
            <h1>Panel Principal</h1>
            <div className="cards">
              <div className="card">
                <h3>Vinos</h3>
                <p>{vinos.length} productos registrados</p>
              </div>
              <div className="card">
                <h3>Usuarios</h3>
                <p>45 usuarios activos</p>
              </div>
              <div className="card">
                <h3>Ventas</h3>
                <p>$12.500.000 este mes</p>
              </div>
            </div>
          </>
        )}

        {seccion === 'vinos' && (
          <>
            <h1>Catálogo de Vinos (Base de Datos)</h1>
            <div className="formulario-vino">
              <input
                type="text"
                placeholder="Nombre del vino"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
              <input
                type="text"
                placeholder="Tipo"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
              />
              <input
                type="number"
                placeholder="Precio"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
              />
              <button onClick={guardarVino}> 
                {idEditar !== null ? 'Actualizar Vino' : 'Agregar Vino'}
              </button>
            </div>

            <table className="tabla-vinos">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Tipo</th>
                  <th>Precio</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {vinos.map((vino) => (
                  <tr key={vino.id}>
                    <td>{vino.id}</td>
                    <td>{vino.nombre}</td>
                    <td>{vino.tipo}</td>
                    <td>${vino.precio}</td>
                    <td>
                      <button className="btn-editar" onClick={() => prepararEditarVino(vino)}>Editar</button>
                      <button className="btn-eliminar" onClick={() => eliminarVino(vino.id)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </main>
    </div>
  )
}

export default Home