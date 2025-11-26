import React, { useState, useEffect, useRef } from 'react';
import '../styles/Dashboard.css';

const Dashboard = ({ user }) => {
  // Esto controla si se muestra el formulario para agregar o editar canciones
  const [showForm, setShowForm] = useState(false);

  // Aquí guardo si estamos editando una canción ya existente
  const [editingSong, setEditingSong] = useState(null);

  // El carrusel usa este número para saber qué tarjeta debe mostrarse al frente
  const [currentIndex, setCurrentIndex] = useState(0);

  // Referencia para mover el contenedor del carrusel
  const carouselRef = useRef(null);

  // Lista de canciones guardadas en el sistema
  const [songs, setSongs] = useState([
    {
      id: 1,
      title: "Under Pressure",
      artist: "Queen",
      album: "Hot Space",
      duration: "4:05",
      genre: "Rock",
      imageUrl: ""
    },
    {
      id: 2,
      title: "Heroes",
      artist: "David Bowie",
      album: "Heroes",
      duration: "3:34",
      genre: "Rock",
      imageUrl: ""
    },
    {
      id: 3,
      title: "Bohemian Rhapsody",
      artist: "Queen",
      album: "A Night at the Opera",
      duration: "5:55",
      genre: "Rock",
      imageUrl: ""
    }
  ]);

  // Aquí se guarda lo que el usuario escribe en el formulario
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    album: '',
    duration: '',
    genre: '',
    albumImage: null,
    imagePreview: ''
  });

  // Este efecto hace que el carrusel se mueva solo cada 3 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      if (songs.length > 0) {
        setCurrentIndex(prev =>
          prev === songs.length - 1 ? 0 : prev + 1
        );
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [songs.length]);

  // Cada vez que cambia currentIndex, el carrusel se desplaza
  useEffect(() => {
    if (carouselRef.current && songs.length > 0) {
      const scrollAmount = currentIndex * 220;
      carouselRef.current.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  }, [currentIndex, songs.length]);

  // Esto lee la imagen que sube el usuario y genera una vista previa
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          albumImage: file,
          imagePreview: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Aquí se maneja cuando el usuario agrega o edita una canción
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingSong) {
      // Si ya existe, la actualiza
      setSongs(songs.map(song =>
        song.id === editingSong.id
          ? {
              ...formData,
              id: editingSong.id,
              imageUrl: formData.imagePreview || song.imageUrl
            }
          : song
      ));
      setEditingSong(null);
    } else {
      // Si no existe, crea una nueva canción
      const newSong = {
        id: Date.now(),
        ...formData,
        imageUrl: formData.imagePreview || ''
      };
      setSongs([...songs, newSong]);
    }

    // Limpia el formulario
    setFormData({
      title: '',
      artist: '',
      album: '',
      duration: '',
      genre: '',
      albumImage: null,
      imagePreview: ''
    });

    setShowForm(false);
  };

  // Elimina una canción de la lista
  const handleDelete = (id) => {
    setSongs(songs.filter(song => song.id !== id));
  };

  // Este carga los datos de una canción en el formulario para poder editarla
  const handleEdit = (song) => {
    setEditingSong(song);
    setFormData({
      title: song.title,
      artist: song.artist,
      album: song.album,
      duration: song.duration,
      genre: song.genre,
      albumImage: null,
      imagePreview: song.imageUrl || ''
    });
    setShowForm(true);
  };

  // Mueve el carrusel a la siguiente tarjeta
  const nextSlide = () => {
    setCurrentIndex(prev =>
      prev === songs.length - 1 ? 0 : prev + 1
    );
  };

  // Mueve el carrusel hacia atrás
  const prevSlide = () => {
    setCurrentIndex(prev =>
      prev === 0 ? songs.length - 1 : prev - 1
    );
  };

  // Limpia el formulario para agregar una nueva canción
  const resetForm = () => {
    setShowForm(true);
    setEditingSong(null);
    setFormData({
      title: '',
      artist: '',
      album: '',
      duration: '',
      genre: '',
      albumImage: null,
      imagePreview: ''
    });
  };

  return (
    <div className="dashboard-container">
      {/* Barra lateral donde están las opciones de navegación */}
      <div className="sidebar">
        <h2>Spotify Clone</h2>
        <p>Hola, {user?.username}</p>
        <ul>
          <li>Inicio</li>
          <li>Buscar</li>
          <li>Tu Biblioteca</li>
          <li onClick={resetForm}>Crear Playlist</li>
          <li>Canciones que te gustan</li>
        </ul>
      </div>

      {/* Zona principal donde se ve el contenido */}
      <div className="main-content">
        <header className="dashboard-header">
          <h1>Bienvenido, {user?.username}</h1>
          <button className="add-song-btn" onClick={resetForm}>
            + Agregar Canción
          </button>
        </header>

        {/* Carrusel de álbumes del usuario */}
        <section className="carousel-section">
          <div className="carousel-header">
            <h2>Tus Álbumes</h2>
            <div className="carousel-controls">
              <button className="carousel-btn" onClick={prevSlide}>‹</button>
              <button className="carousel-btn" onClick={nextSlide}>›</button>
            </div>
          </div>

          <div className="carousel-container">
            <div className="songs-carousel" ref={carouselRef}>
              {songs.map((song, index) => (
                <div
                  key={song.id}
                  className={`song-card ${index === currentIndex ? 'active' : ''}`}
                >
                  <div className="song-cover">
                    {song.imageUrl ? (
                      <img
                        src={song.imageUrl}
                        alt={song.album}
                        className="album-image"
                      />
                    ) : (
                      <span>🎵</span>
                    )}
                  </div>
                  <h4>{song.title}</h4>
                  <p>{song.artist}</p>
                  <p className="album-name">{song.album}</p>

                  {/* Botones para editar o borrar la canción */}
                  <div className="song-actions">
                    <button onClick={() => handleEdit(song)}>✏️</button>
                    <button onClick={() => handleDelete(song.id)}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Puntitos que indican en qué posición del carrusel estamos */}
          <div className="carousel-indicators">
            {songs.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </section>

        {/* Tabla donde se listan todas las canciones del usuario */}
        <section className="songs-list">
          <h2>Todas tus Canciones</h2>
          <table className="songs-table">
            <thead>
              <tr>
                <th>Portada</th>
                <th>Título</th>
                <th>Artista</th>
                <th>Álbum</th>
                <th>Duración</th>
                <th>Género</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {songs.map(song => (
                <tr key={song.id}>
                  <td>
                    {song.imageUrl ? (
                      <img
                        src={song.imageUrl}
                        alt={song.album}
                        className="table-album-image"
                      />
                    ) : (
                      <span className="default-icon">🎵</span>
                    )}
                  </td>
                  <td>{song.title}</td>
                  <td>{song.artist}</td>
                  <td>{song.album}</td>
                  <td>{song.duration}</td>
                  <td>{song.genre}</td>

                  <td>
                    <button onClick={() => handleEdit(song)}>Editar</button>
                    <button onClick={() => handleDelete(song.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </section>
      </div>

      {/* Ventana donde se agrega o edita una canción */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingSong ? 'Editar Canción' : 'Agregar Nueva Canción'}</h3>
            <form onSubmit={handleSubmit}>

              {/* Sección para subir imagen */}
              <div className="image-upload-section">
                <label className="image-upload-label">
                  {formData.imagePreview ? (
                    <img
                      src={formData.imagePreview}
                      alt="Vista previa"
                      className="image-preview"
                    />
                  ) : (
                    <div className="upload-placeholder">
                      <span>+</span>
                      <p>Agregar portada del álbum</p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="image-input"
                  />
                </label>
              </div>

              {/* Campos del formulario */}
              <input
                type="text"
                placeholder="Título"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Artista"
                value={formData.artist}
                onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Álbum"
                value={formData.album}
                onChange={(e) => setFormData({ ...formData, album: e.target.value })}
              />
              <input
                type="text"
                placeholder="Duración (ej: 3:45)"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              />
              <input
                type="text"
                placeholder="Género"
                value={formData.genre}
                onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
              />

              {/* Botones del formulario */}
              <div className="modal-actions">
                <button type="submit">
                  {editingSong ? 'Actualizar' : 'Agregar'}
                </button>
                <button type="button" onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
