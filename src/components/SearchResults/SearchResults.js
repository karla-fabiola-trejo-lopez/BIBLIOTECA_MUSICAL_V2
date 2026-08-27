import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addSong } from "../../redux/slices/librarySlice";
import {
  ResultsSection,
  ResultsTitle,
  LoadingContainer,
  Spinner,
  SongList,
  SongItem,
  SongMeta,
  SongTitle,
  SongArtist,
  SongAlbum,
  AddButton,
} from "./SearchResults.styles";

const SearchResults = () => {
  const dispatch = useDispatch();
  const results = useSelector((state) => state.search.results);
  const songs = useSelector((state) => state.library.songs);
  const loading = useSelector((state) => state.search.loading);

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

  if (loading) {
    return (
      <ResultsSection>
        <LoadingContainer>
          <Spinner />
          Cargando resultados...
        </LoadingContainer>
      </ResultsSection>
    );
  }

  if (results.length === 0) return null;

  return (
    <ResultsSection>
      <ResultsTitle>Resultados de la búsqueda</ResultsTitle>
      <SongList>
        {results.map((cancion, index) => (
          <SongItem key={index}>
            <SongMeta>
              <SongTitle>{cancion.strAlbum}</SongTitle>
              <SongArtist>{cancion.strArtist}</SongArtist>
              <SongAlbum>{cancion.strAlbum}</SongAlbum>
            </SongMeta>
            <AddButton
              $isAlreadyAdded={yaExisteEnFavoritos(cancion.idAlbum)}
              title={
                yaExisteEnFavoritos(cancion.idAlbum)
                  ? "Ya está en tu biblioteca"
                  : "Agregar a mi biblioteca"
              }
              onClick={() => agregarLista(cancion)}
              disabled={yaExisteEnFavoritos(cancion.idAlbum)}
            >
              {yaExisteEnFavoritos(cancion.idAlbum)
                ? "✓ Agregado"
                : "Agregar a mi biblioteca"}
            </AddButton>
          </SongItem>
        ))}
      </SongList>
    </ResultsSection>
  );
};

export default SearchResults;
