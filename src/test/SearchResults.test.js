import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { ThemeProvider } from "styled-components";
import SearchResults from "../components/SearchResults/SearchResults";
import libraryReducer from "../redux/slices/librarySlice";
import searchReducer from "../redux/slices/searchSlice";
import { theme } from "../theme";

const resultados = [
  { idAlbum: 2111111, strAlbum: "Definitely Maybe", strArtist: "Oasis" },
  { idAlbum: 2111112, strAlbum: "Be Here Now", strArtist: "Oasis" },
];

const createTestStore = (preloadedState) =>
  configureStore({
    reducer: { library: libraryReducer, search: searchReducer },
    preloadedState,
  });

const renderSearchResults = ({ results = [], songs = [] } = {}) => {
  const store = createTestStore({
    search: { results, loading: false, error: null },
    library: { songs },
  });
  const utils = render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <SearchResults />
      </ThemeProvider>
    </Provider>
  );
  return { ...utils, store };
};

describe("SearchResults", () => {
  it("renderiza la lista de resultados con datos simulados", () => {
    renderSearchResults({ results: resultados });
    expect(
      screen.getByText(/resultados de la búsqueda/i)
    ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("cada resultado muestra título, artista y álbum", () => {
    renderSearchResults({ results: resultados });
    expect(screen.getAllByText("Definitely Maybe")).toHaveLength(2);
    expect(screen.getAllByText("Be Here Now")).toHaveLength(2);
    expect(screen.getAllByText("Oasis")).toHaveLength(2);
  });

  it('el botón "Agregar a mi biblioteca" agrega la canción al hacer clic', () => {
    const { store } = renderSearchResults({ results: resultados });
    const boton = screen.getAllByTitle(/agregar a mi biblioteca/i)[0];

    fireEvent.click(boton);

    expect(store.getState().library.songs).toEqual([
      {
        id: 2111111,
        title: "Definitely Maybe",
        artist: "Oasis",
        album: "Definitely Maybe",
      },
    ]);
  });

  it("no duplica una canción que ya está en la biblioteca", () => {
    const { store } = renderSearchResults({
      results: resultados,
      songs: [
        {
          id: 2111111,
          title: "Definitely Maybe",
          artist: "Oasis",
          album: "Definitely Maybe",
        },
      ],
    });
    const boton = screen.getAllByRole("button")[0];

    expect(boton).toBeDisabled();
    fireEvent.click(boton);

    expect(store.getState().library.songs).toHaveLength(1);
  });

  it("muestra el estado de carga", () => {
    const store = createTestStore({
      search: { results: [], loading: true, error: null },
      library: { songs: [] },
    });
    render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <SearchResults />
        </ThemeProvider>
      </Provider>
    );
    expect(screen.getByText(/cargando resultados/i)).toBeInTheDocument();
  });

  it("no renderiza nada si no hay resultados ni carga", () => {
    const { container } = renderSearchResults({ results: [] });
    expect(container).toBeEmptyDOMElement();
  });
});
