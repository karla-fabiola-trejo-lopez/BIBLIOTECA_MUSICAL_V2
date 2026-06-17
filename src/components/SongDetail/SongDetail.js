import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import "./SongDetail.css"; // Asegúrate de enlazar tu hoja de estilos

const SongDetail = ({ canciones = [], error }) => {
  const { idAlbum } = useParams();
  const [cancion, setCancion] = useState({});
  // Si no hay álbum seleccionado o está cargando, podemos mostrar un estado vacío
  console.log("id", idAlbum);
  const obtenerAlbumPorId = () => {
    // console.log(canciones);

    const albumEncontrado = canciones.find(
      (cancion) => cancion.idAlbum === String(idAlbum),
    );
    setCancion(albumEncontrado);
  };
  useEffect(() => {
    obtenerAlbumPorId();
  }, []);
  return (
    <div className="detail-card">
      <div className="detail-header">
        {cancion.strAlbumThumb ? (
          <img
            src={cancion.strAlbumThumb}
            alt={`Portada de ${cancion.strAlbum}`}
            className="detail-image"
          />
        ) : (
          <div className="detail-image-placeholder">Sin imagen</div>
        )}

        <div className="detail-title-section">
          <h2>{cancion.strAlbum}</h2>
          <h3 className="text-muted">
            {cancion.strArtist} &bull; {cancion.intYearReleased}
          </h3>

          <div className="detail-badges">
            {cancion.strGenre && (
              <span className="badge genre">{cancion.strGenre}</span>
            )}
            {cancion.intScore && (
              <span className="badge score">★ {cancion.intScore}</span>
            )}
          </div>
        </div>
      </div>

      <div className="detail-body">
        <h4>Descripción</h4>
        <p className="description-text">
          {cancion.strDescription ||
            "No hay descripción disponible para este álbum."}
        </p>
      </div>
    </div>
  );
};

export default SongDetail;
