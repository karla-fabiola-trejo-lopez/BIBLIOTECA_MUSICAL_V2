import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { ThemeProvider } from "styled-components";
import Library from "../components/Library/Library";
import libraryReducer from "../redux/slices/librarySlice";
import { theme } from "../theme";

const canciones = [
  {
    id: 2111111,
    title: "Definitely Maybe",
    artist: "Oasis",
    album: "Definitely Maybe",
  },
  {
    id: 2111112,
    title: "Be Here Now",
    artist: "Oasis",
    album: "Be Here Now",
  },
];

const createTestStore = (songs) =>
  configureStore({
    reducer: { library: libraryReducer },
    preloadedState: { library: { songs } },
  });

const renderLibrary = (songs = []) => {
  const store = createTestStore(songs);
  const utils = render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <Library />
      </ThemeProvider>
    </Provider>
  );
  return { ...utils, store };
};

describe("Library", () => {
  it("muestra la lista de canciones de la biblioteca", () => {
    renderLibrary(canciones);
    expect(screen.getByText(/favoritos/i)).toBeInTheDocument();
    expect(screen.getByText("Definitely Maybe")).toBeInTheDocument();
    expect(screen.getByText("Be Here Now")).toBeInTheDocument();
    expect(screen.getAllByText("Oasis")).toHaveLength(2);
  });

  it('cada canción tiene un botón "Eliminar" que la quita de la biblioteca', () => {
    const { store } = renderLibrary(canciones);
    const botones = screen.getAllByRole("button", { name: /eliminar/i });
    expect(botones).toHaveLength(2);

    fireEvent.click(botones[0]);

    expect(store.getState().library.songs).toEqual([
      {
        id: 2111112,
        title: "Be Here Now",
        artist: "Oasis",
        album: "Be Here Now",
      },
    ]);
  });

  it("la biblioteca vacía muestra un mensaje", () => {
    renderLibrary([]);
    expect(
      screen.getByText(/no hay canciones favoritas todavía/i)
    ).toBeInTheDocument();
  });
});
