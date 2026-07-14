import React from "react";
import {
  LibrarySection,
  LibraryTitle,
  EmptyText,
  LibraryList,
  LibraryItem,
  LibraryMeta,
  LibraryName,
  LibraryArtist,
} from "./Library.styles";

export const Librarys = ({ favoritas = [] }) => {
  const isEmpty = favoritas.length === 0;

  return (
    <LibrarySection $isEmpty={isEmpty}>
      <LibraryTitle>Favoritos</LibraryTitle>

      {favoritas.length === 0 ? (
        <EmptyText>No hay canciones favoritas todavía.</EmptyText>
      ) : (
        <LibraryList>
          {favoritas.map((cancion, index) => (
            <LibraryItem key={index}>
              <LibraryMeta>
                <LibraryName>{cancion.strAlbum}</LibraryName>
                <LibraryArtist>{cancion.strArtist}</LibraryArtist>
              </LibraryMeta>
            </LibraryItem>
          ))}
        </LibraryList>
      )}
    </LibrarySection>
  );
};

export default Librarys;
