import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import '../styles/Dashboard.css';

const Dashboard = ({ user, setCurrentSong }) => {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    try {
      const response = await fetch('http://localhost/backend/api/songs.php?action=get_all');
      const data = await response.json();
      setSongs(data);
    } catch (error) {
      console.error('Error fetching songs:', error);
    }
  };

  const playSong = (song) => {
    setCurrentSong(song);
  };

  return (
    <div className="dashboard">
      <Sidebar user={user} />
      <div className="main-content">
        <div className="header">
          <h1>Bienvenido, {user.nombre}</h1>
        </div>
        <div className="content">
          <h2>Canciones Disponibles</h2>
          <div className="song-list">
            {songs.map(song => (
              <div key={song.id} className="song-item" onClick={() => playSong(song)}>
                <div className="song-info">
                  <h4>{song.titulo}</h4>
                  <p>{song.artista} - {song.album}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;