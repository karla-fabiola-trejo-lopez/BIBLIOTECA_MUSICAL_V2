import React from "react";
import {
  SongsSection,
  SongsTitle,
  SongsList,
  SongsItem,
  SongMeta,
  SongName,
  SongArtist,
  SongActions,
  SongDuration,
  DetailsLink,
  FavoriteBadge,
} from "./Song.styles";

const Song = ({ canciones = [], error, favoritas = [] }) => {
  const esFavorita = (idAlbum) =>
    favoritas.some((fav) => fav.idAlbum === idAlbum);

  return (
    <SongsSection>
      <SongsTitle>Canciones</SongsTitle>
      <SongsList>
        {!error &&
          canciones.map((cancion, index) => (
            <SongsItem key={index} $isFavorite={esFavorita(cancion.idAlbum)}>
              <SongMeta>
                <SongName>{cancion.strAlbum}</SongName>
                <SongArtist>
                  {cancion.strArtist} • {cancion.strLabel}
                </SongArtist>
              </SongMeta>
              <SongActions>
                {esFavorita(cancion.idAlbum) && <FavoriteBadge>♥</FavoriteBadge>}
                <SongDuration>{cancion.intScore}</SongDuration>
              </SongActions>
              <div>
                <DetailsLink to={`/song/${cancion.idAlbum}`}>
                  Ver detalles
                </DetailsLink>
              </div>
            </SongsItem>
          ))}
        {error && (
          <h2>Hubo un problema al cargar los datos. Intenta nuevamente</h2>
        )}
      </SongsList>
    </SongsSection>
  );
};

export default Song;
