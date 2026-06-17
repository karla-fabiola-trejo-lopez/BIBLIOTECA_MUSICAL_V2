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
          {favoritas.map((cancion, index) => (
            <li key={index} className="music-library__item">
              <div className="music-library__meta">
                <span className="music-library__name">{cancion.strAlbum}</span>
                <span className="music-library__artist">
                  {cancion.strArtist}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
export default Librarys;
