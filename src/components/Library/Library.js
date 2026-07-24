import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeSong } from "../../redux/slices/librarySlice";
import {
  LibrarySection,
  LibraryTitle,
  EmptyText,
  LibraryList,
  LibraryItem,
  LibraryMeta,
  LibraryName,
  LibraryArtist,
  DeleteButton,
} from "./Library.styles";

export const Librarys = () => {
  const songs = useSelector((state) => state.library.songs);
  const dispatch = useDispatch();
  const isEmpty = songs.length === 0;

  const handleRemove = (songId) => {
    dispatch(removeSong(songId));
  };

  return (
    <LibrarySection $isEmpty={isEmpty}>
      <LibraryTitle>Favoritos</LibraryTitle>

      {songs.length === 0 ? (
        <EmptyText>No hay canciones favoritas todavía.</EmptyText>
      ) : (
        <LibraryList>
          {songs.map((cancion) => (
            <LibraryItem key={cancion.id}>
              <LibraryMeta>
                <LibraryName>{cancion.title}</LibraryName>
                <LibraryArtist>{cancion.artist}</LibraryArtist>
              </LibraryMeta>
              <DeleteButton onClick={() => handleRemove(cancion.id)}>
                Eliminar
              </DeleteButton>
            </LibraryItem>
          ))}
        </LibraryList>
      )}
    </LibrarySection>
  );
};

export default Librarys;
