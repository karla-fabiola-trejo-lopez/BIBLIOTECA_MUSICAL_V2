import React from "react";
import "./Song.css";
import { Link } from "react-router-dom";
const Song = ({ canciones = [], error }) => {
  // console.log(error);

  return (
    <section className="music-songs">
      <h2 className="music-songs__title">Canciones</h2>
      <ul className="music-songs__list">
        {!error &&
          canciones.map((cancion, index) => (
            <li key={index} className="music-songs__item">
              <div className="music-songs__meta">
                <span className="music-songs__name">{cancion.strAlbum}</span>
                <span className="music-songs__artist">
                  {cancion.strArtist} • {cancion.strLabel}
                </span>
              </div>
              <div className="music-songs__actions">
                <span className="music-songs__duration">
                  {cancion.intScore}
                </span>
              </div>
              <div>
                <Link to={`/song/${cancion.idAlbum}`} className="btn-detalles">
                  Ver detalles
                </Link>
              </div>
            </li>
          ))}
        {error && (
          <h2>Hubo un problema al cargar los datos. Intenta nuevamente</h2>
        )}
      </ul>
    </section>
  );
};

export default Song;
