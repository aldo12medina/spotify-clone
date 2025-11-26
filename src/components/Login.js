import React, { useState } from 'react';
import '../styles/Login.css';

const Login = ({ setUser }) => {
  // Aquí guardo lo que el usuario va escribiendo en el correo y la contraseña
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // Cada vez que el usuario escribe, actualizo lo que tengo guardado
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Cuando el usuario intenta iniciar sesión
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evito que el formulario se envíe solo

    try {
      // Envío al servidor el correo y la contraseña que el usuario escribió
      const response = await fetch('http://localhost:8000/api/auth.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'login',
          email: formData.email,
          password: formData.password
        })
      });

      // Espero la respuesta del servidor
      const data = await response.json();
      
      // Si el servidor dice que todo está bien, dejo entrar al usuario
      if (data.success) {
        setUser(data.user);
        alert('Inicio de sesión exitoso');
      } else {
        // Si algo no coincide, aviso que los datos no son correctos
        alert(data.message || 'Credenciales incorrectas');
      }
    } catch (error) {
      // Si pasó algo raro, informo del error
      console.error('Error:', error);
      alert('Error al iniciar sesión');
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Iniciar Sesión</h2>

        {/* Aquí muestro el formulario donde el usuario escribe sus datos */}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Botón para intentar iniciar sesión */}
          <button type="submit" className="login-btn">Iniciar Sesión</button>
        </form>

        {/* Enlace para quien todavía no tiene cuenta */}
        <p>
          ¿No tienes cuenta? <a href="/register">Regístrate aquí</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
