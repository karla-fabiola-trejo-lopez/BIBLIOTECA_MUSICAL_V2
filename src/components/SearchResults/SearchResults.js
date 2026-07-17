import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addSong } from "../../redux/libraryActions";

const SearchResults = ({
  canciones = [],
  onActualizaFavoritas,
  favoritas = [],
}) => {
  const dispatch = useDispatch();
  const [buscar, setBuscar] = useState("");
  const [estatusFiltro, setEstatusFiltro] = useState(false);
  const [filtroCanciones, setFiltroCanciones] = useState([]);
  // const [favoritas, setFavoritas] = useState([]);

  const filtrarCanciones = () => {
    const terminoBusqueda = (buscar || "").toUpperCase();

    const nuevaLista = canciones.filter((cancion) => {
      const label = (cancion.strAlbum || "").toUpperCase();
      const artist = (cancion.strArtist || "").toUpperCase();

      return (
        label.includes(terminoBusqueda) || artist.includes(terminoBusqueda)
      );
    });
    console.log(buscar);
    console.log(nuevaLista);

    setFiltroCanciones(nuevaLista);
  };

  const agregarLista = (cancion) => {
    const songData = {
      id: cancion.idAlbum,
      title: cancion.strAlbum,
      artist: cancion.strArtist,
      album: cancion.strAlbum,
    };
    dispatch(addSong(songData));
  };
  useEffect(() => {
    if (buscar !== "") {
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
          placeholder="Buscar favoritos..."
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
        />
        <button className="music-search__button">Buscar</button>
      </div>

      <div className="music-search__results">
        {estatusFiltro === true &&
          filtroCanciones.map((cancion, index) => (
            <div className="music-search__result-item" key={index}>
              <div className="music-search__result-meta">
                <span className="music-search__result-name">
                  {cancion.strAlbum}
                </span>
                <span className="music-search__result-artist">
                  {cancion.strArtist}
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
