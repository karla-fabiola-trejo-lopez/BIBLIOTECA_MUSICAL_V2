import React from "react";
import "./Librery.css";

export const Librarys = ({ favoritas = [] }) => {
  return (
    <section className="music-library">
      <h2 className="music-library__title">Favoritos</h2>

      {favoritas.length === 0 ? (
        <p className="music-library__empty">
          No hay canciones favoritas todavía.
        </p>
      ) : (
        <ul className="music-library__list">
          {favoritas.map((cancion) => (
            <li key={cancion.id} className="music-library__item">
              <div className="music-library__meta">
                <span className="music-library__name">{cancion.titulo}</span>
                <span className="music-library__artist">{cancion.artista}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
export default Librarys;
