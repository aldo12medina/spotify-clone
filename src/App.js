import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Player from './components/Player';
import './styles/App.css';

function App() {

  // Aquí guardo la información del usuario cuando inicia sesión
  const [user, setUser] = useState(null);

  // Aquí guardo la canción que se está reproduciendo
  const [currentSong, setCurrentSong] = useState(null);

  // Cuando el sistema arranca, reviso si el usuario ya había iniciado sesión antes
  useEffect(() => {
    checkSession();
  }, []);

  // Esta función revisa si hay una sesión activa en el backend
  // Básicamente pregunta: "¿Este usuario ya estaba adentro?"
  const checkSession = async () => {
    try {
      const response = await fetch('http://localhost/backend/api/auth.php?action=check_session', {
        credentials: 'include' // Esto permite que se envíen las cookies
      });

      const data = await response.json();

      // Si el servidor dice que sí hay un usuario logeado, lo guardo
      if (data.loggedIn) {
        setUser(data.user);
      }

    } catch (error) {
      console.error('Error checking session:', error);
      // Si algo falla, no pasa nada, simplemente no hay sesión activa
    }
  };

  return (
    <Router>
      <div className="app">

        {/* Aquí están todas las rutas del programa */}
        <Routes>

          {/* Pantalla de login:
              - Si el usuario NO está logeado, se muestra.
              - Si ya está logeado, lo mando al inicio para que no regrese a login. */}
          <Route 
            path="/login" 
            element={!user ? <Login setUser={setUser} /> : <Navigate to="/" />} 
          />

          {/* Pantalla de registro:
              Funciona igual que el login, si ya está logeado no tiene sentido estar aquí. */}
          <Route 
            path="/register" 
            element={!user ? <Register setUser={setUser} /> : <Navigate to="/" />} 
          />

          {/* Pantalla principal:
              - Solo aparece si el usuario está logeado.
              - Si no, lo mando directo al login. */}
          <Route 
            path="/" 
            element={user ? <Dashboard user={user} setCurrentSong={setCurrentSong} /> : <Navigate to="/login" />} 
          />

        </Routes>

        {/* Si hay una canción seleccionada, aparece el reproductor abajo */}
        {currentSong && <Player song={currentSong} />}
      </div>
    </Router>
  );
}

export default App;
