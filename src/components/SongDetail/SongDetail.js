import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import {
  DetailCard,
  DetailHeader,
  DetailImage,
  ImagePlaceholder,
  TitleSection,
  AlbumTitle,
  ArtistText,
  Badges,
  GenreBadge,
  ScoreBadge,
  DetailBody,
  DescriptionText,
} from "./SongDetail.styles";

const SongDetail = ({ canciones = [], error }) => {
  const { idAlbum } = useParams();
  const [cancion, setCancion] = useState({});
  console.log("id", idAlbum);

  const obtenerAlbumPorId = () => {
    const albumEncontrado = canciones.find(
      (cancion) => cancion.idAlbum === String(idAlbum),
    );
    setCancion(albumEncontrado);
  };

  useEffect(() => {
    obtenerAlbumPorId();
  }, []);

  const getScoreLevel = (score) => {
    if (!score) return "medium";
    if (score >= 8) return "high";
    if (score < 5) return "low";
    return "medium";
  };

  return (
    <DetailCard>
      <DetailHeader>
        {cancion.strAlbumThumb ? (
          <DetailImage
            src={cancion.strAlbumThumb}
            alt={`Portada de ${cancion.strAlbum}`}
          />
        ) : (
          <ImagePlaceholder>Sin imagen</ImagePlaceholder>
        )}

        <TitleSection>
          <AlbumTitle>{cancion.strAlbum}</AlbumTitle>
          <ArtistText>
            {cancion.strArtist} &bull; {cancion.intYearReleased}
          </ArtistText>

          <Badges>
            {cancion.strGenre && <GenreBadge>{cancion.strGenre}</GenreBadge>}
            {cancion.intScore && (
              <ScoreBadge $level={getScoreLevel(cancion.intScore)}>
                ★ {cancion.intScore}
              </ScoreBadge>
            )}
          </Badges>
        </TitleSection>
      </DetailHeader>

      <DetailBody>
        <h4>Descripción</h4>
        <DescriptionText>
          {cancion.strDescription ||
            "No hay descripción disponible para este álbum."}
        </DescriptionText>
      </DetailBody>
    </DetailCard>
  );
};

export default SongDetail;
