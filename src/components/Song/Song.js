import React from "react";
import "./Song.css";
const Song = ({ canciones = [] }) => {
  return (
    <section className="music-songs">
      <h2 className="music-songs__title">Canciones</h2>
      <ul className="music-songs__list">
        {canciones.map((cancion) => (
          <li key={cancion.id} className="music-songs__item">
            <div className="music-songs__meta">
              <span className="music-songs__name">{cancion.titulo}</span>
              <span className="music-songs__artist">
                {cancion.artista} • {cancion.album}
              </span>
            </div>
            <div className="music-songs__actions">
              <span className="music-songs__duration">{cancion.duracion}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Song;
