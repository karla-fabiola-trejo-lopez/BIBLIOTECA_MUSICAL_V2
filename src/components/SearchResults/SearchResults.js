import "./SearchResults.css";

import { useState, useEffect } from "react";

const SearchResults = ({
  canciones = [],
  onActualizaFavoritas,
  favoritas = [],
}) => {
  const [buscar, setBuscar] = useState("");
  const [estatusFiltro, setEstatusFiltro] = useState(false);
  const [filtroCanciones, setFiltroCanciones] = useState([]);
  // const [favoritas, setFavoritas] = useState([]);

  const filtrarCanciones = () => {
    // console.log("Canción " + buscar);
    const nuevaLista = canciones.filter(
      (cancion) =>
        cancion.titulo.toUpperCase().match(buscar.toUpperCase()) ||
        cancion.artista.toUpperCase().match(buscar.toUpperCase()),
    );
    setFiltroCanciones(nuevaLista);
  };

  const agregarLista = (cancion) => {
    const nuevaListaFavoritas = [...favoritas, cancion];
    // setFavoritas(nuevaFavoritas);
    if (onActualizaFavoritas) {
      onActualizaFavoritas(nuevaListaFavoritas);
    }
  };
  useEffect(() => {
    if (buscar != "") {
      filtrarCanciones();
      setEstatusFiltro(true);
    } else {
      setEstatusFiltro(false);
    }
  }, [buscar]);
  return (
    <section className="music-search">
      <div className="music-search__container">
        <input
          type="text"
          className="music-search__input"
          placeholder="Buscar..."
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
        />
        <button className="music-search__button">Buscar</button>
      </div>

      <div className="music-search__results">
        {estatusFiltro == true &&
          filtroCanciones.map((cancion) => (
            <div className="music-search__result-item" key={cancion.id}>
              <div className="music-search__result-meta">
                <span className="music-search__result-name">
                  {cancion.titulo}
                </span>
                <span className="music-search__result-artist">
                  {cancion.artista}
                </span>
              </div>
              <div className="music-search__result-actions">
                <button
                  className="music-search__add-button"
                  title="Agregar a mi lista"
                  /* ✨ Cambiado onChange por onClick */
                  onClick={() => agregarLista(cancion)}
                >
                  +
                </button>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};

export default SearchResults;
