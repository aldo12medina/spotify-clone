import React from 'react';

const Sidebar = ({ user }) => {
  const logout = async () => {
    try {
      await fetch('http://localhost/backend/api/auth.php?action=logout', {
        credentials: 'include'
      });
      window.location.href = '/login';
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Spotify Clone</h2>
        <p>Hola, {user.nombre}</p>
      </div>
      <div className="sidebar-menu">
        <div className="menu-item active">Inicio</div>
        <div className="menu-item">Buscar</div>
        <div className="menu-item">Tu Biblioteca</div>
        <div className="menu-item">Crear Playlist</div>
        <div className="menu-item">Canciones que te gustan</div>
      </div>
      <div className="sidebar-footer">
        <button onClick={logout} className="logout-btn">Cerrar Sesión</button>
      </div>
    </div>
  );
};

export default Sidebar;