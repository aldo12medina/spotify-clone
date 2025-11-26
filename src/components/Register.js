import React, { useState } from 'react';
import '../styles/Login.css';

const Register = ({ setUser }) => {
  // Aquí guardo lo que el usuario va escribiendo para crear su cuenta
  const [formData, setFormData] = useState({
    username: '', // Nombre que usará dentro del sistema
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

  // Cuando el usuario intenta registrarse
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evito que el formulario se envíe de golpe

    try {
      // Aquí mando al servidor los datos que el usuario escribió
      const response = await fetch('http://localhost:8000/api/auth.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'register',
          username: formData.username,
          email: formData.email,
          password: formData.password
        })
      });

      // Espero la respuesta del servidor
      const data = await response.json();
      
      // Si el registro fue exitoso, aviso y lo mando al login
      if (data.success) {
        alert('Registro exitoso. Ahora puedes iniciar sesión.');
        window.location.href = '/login';
      } else {
        // Si hubo algún detalle, lo muestro
        alert(data.message);
      }
    } catch (error) {
      // En caso de cualquier error inesperado
      console.error('Error:', error);
      alert('Error al registrar usuario');
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Registrarse</h2>

        {/* Formulario donde el usuario escribe sus datos para crear su cuenta */}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="username"
              placeholder="Nombre de usuario"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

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

          {/* Botón para intentar registrar al usuario */}
          <button type="submit" className="login-btn">Registrarse</button>
        </form>

        {/* Enlace para los que ya tienen cuenta */}
        <p>
          ¿Ya tienes cuenta? <a href="/login">Inicia sesión aquí</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
