import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addSong } from "../../redux/libraryActions";
import {
  SearchSection,
  SearchContainer,
  SearchInput,
  SearchButton,
  ResultsContainer,
  ResultItem,
  ResultMeta,
  ResultName,
  ResultArtist,
  ResultActions,
  AddButton,
} from "./SearchBar.styles";

const SearchBar = ({ canciones = [] }) => {
  const dispatch = useDispatch();
  const songs = useSelector((state) => state);
  const [buscar, setBuscar] = useState("");
  const [estatusFiltro, setEstatusFiltro] = useState(false);
  const [filtroCanciones, setFiltroCanciones] = useState([]);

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

  const yaExisteEnFavoritos = (idAlbum) =>
    songs.some((fav) => fav.id === idAlbum);

  const agregarLista = (cancion) => {
    if (yaExisteEnFavoritos(cancion.idAlbum)) return;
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
    <SearchSection>
      <SearchContainer>
        <SearchInput
          type="text"
          placeholder="Buscar album..."
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
        />
        <SearchButton $hasResults={estatusFiltro}>Buscar</SearchButton>
      </SearchContainer>

      <ResultsContainer>
        {estatusFiltro === true &&
          filtroCanciones.map((cancion, index) => (
            <ResultItem key={index}>
              <ResultMeta>
                <ResultName>{cancion.strAlbum}</ResultName>
                <ResultArtist>{cancion.strArtist}</ResultArtist>
              </ResultMeta>
              <ResultActions>
                <AddButton
                  title={
                    yaExisteEnFavoritos(cancion.idAlbum)
                      ? "Ya está en tu lista"
                      : "Agregar a mi lista"
                  }
                  $isAlreadyAdded={yaExisteEnFavoritos(cancion.idAlbum)}
                  onClick={() => agregarLista(cancion)}
                >
                  {yaExisteEnFavoritos(cancion.idAlbum) ? "✓" : "+"}
                </AddButton>
              </ResultActions>
            </ResultItem>
          ))}
      </ResultsContainer>
    </SearchSection>
  );
};

export default SearchBar;
