import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addSong } from "../../redux/slices/librarySlice";
import { fetchSongs } from "../../redux/slices/searchSlice";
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
  LoadingContainer,
  Spinner,
  ErrorContainer,
  RetryButton,
} from "./SearchBar.styles";

const SearchBar = () => {
  const dispatch = useDispatch();
  const songs = useSelector((state) => state.library.songs);
  const results = useSelector((state) => state.search.results);
  const loading = useSelector((state) => state.search.loading);
  const error = useSelector((state) => state.search.error);
  const [buscar, setBuscar] = useState("");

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

  const handleSearch = () => {
    if (buscar.trim() !== "") {
      dispatch(fetchSongs(buscar));
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <SearchSection>
      <SearchContainer>
        <SearchInput
          type="text"
          placeholder="Buscar album..."
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <SearchButton onClick={handleSearch}>Buscar</SearchButton>
      </SearchContainer>

      {loading && (
        <LoadingContainer>
          <Spinner />
          Buscando canciones...
        </LoadingContainer>
      )}

      {error && (
        <ErrorContainer>
          <span>Hubo un error al buscar. Intenta de nuevo.</span>
          <RetryButton onClick={handleSearch}>Reintentar</RetryButton>
        </ErrorContainer>
      )}

      {!loading && !error && results.length > 0 && (
        <ResultsContainer>
          {results.map((cancion, index) => (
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
      )}
    </SearchSection>
  );
};

export default SearchBar;
