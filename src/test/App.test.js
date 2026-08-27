import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { ThemeProvider } from "styled-components";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";
import App from "../App";
import libraryReducer from "../redux/slices/librarySlice";
import searchReducer from "../redux/slices/searchSlice";
import { theme } from "../theme";

jest.mock("axios");

const oasisAlbums = [
  {
    idAlbum: "2111111",
    strAlbum: "Definitely Maybe",
    strArtist: "Oasis",
    strLabel: "Creation",
    intScore: 9,
    intYearReleased: 1994,
    strGenre: "Rock",
    strDescription: "Debut clásico del britpop.",
    strAlbumThumb: "https://example.com/thumb.jpg",
  },
  {
    idAlbum: "2111112",
    strAlbum: "Be Here Now",
    strArtist: "Oasis",
    intScore: 3,
  },
  {
    idAlbum: "2111113",
    strAlbum: "The Masterplan",
    strArtist: "Oasis",
    intScore: 6,
  },
];

const coldplayAlbums = [
  { idAlbum: "2222222", strAlbum: "Parachutes", strArtist: "Coldplay" },
];

const createTestStore = () =>
  configureStore({
    reducer: { library: libraryReducer, search: searchReducer },
  });

const renderApp = (initialEntries = ["/"]) => {
  const store = createTestStore();
  render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <MemoryRouter initialEntries={initialEntries}>
          <App />
        </MemoryRouter>
      </ThemeProvider>
    </Provider>
  );
  return { store };
};

beforeEach(() => {
  jest.clearAllMocks();
  axios.get.mockResolvedValue({ data: { album: oasisAlbums } });
});

describe("App", () => {
  it("renderiza Header, SearchBar, Library y la sección de canciones", async () => {
    renderApp();

    expect(
      screen.getByRole("heading", { name: /biblioteca musical/i })
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/buscar album/i)).toBeInTheDocument();
    expect(screen.getByText(/favoritos/i)).toBeInTheDocument();
    expect(
      screen.getByText(/no hay canciones favoritas todavía/i)
    ).toBeInTheDocument();

    expect(
      await screen.findAllByText("Definitely Maybe")
    ).not.toHaveLength(0);
    expect(screen.getByText(/^canciones$/i)).toBeInTheDocument();
  });

  it("busca canciones al escribir en el input y muestra los resultados", async () => {
    axios.get.mockImplementation((url) =>
      Promise.resolve({
        data: {
          album: url.includes("Coldplay") ? coldplayAlbums : oasisAlbums,
        },
      })
    );
    renderApp();

    await screen.findByText("Definitely Maybe");

    fireEvent.change(screen.getByPlaceholderText(/buscar album/i), {
      target: { value: "Coldplay" },
    });
    fireEvent.click(screen.getByRole("button", { name: /^buscar$/i }));

    expect(await screen.findByText("Parachutes")).toBeInTheDocument();
    expect(screen.queryByText("Definitely Maybe")).not.toBeInTheDocument();
    expect(axios.get).toHaveBeenLastCalledWith(
      expect.stringContaining("searchalbum.php?s=Coldplay")
    );
  });

  it("agrega una canción desde los resultados y aparece en la biblioteca", async () => {
    const { store } = renderApp();

    await screen.findAllByText("Definitely Maybe");
    fireEvent.click(screen.getAllByTitle(/agregar a mi lista/i)[0]);

    expect(store.getState().library.songs[0]).toEqual({
      id: "2111111",
      title: "Definitely Maybe",
      artist: "Oasis",
      album: "Definitely Maybe",
    });
    expect(
      await screen.findAllByRole("button", { name: /eliminar/i })
    ).toHaveLength(1);
  });

  it("navega al detalle de un álbum desde la lista de canciones", async () => {
    renderApp();

    await screen.findAllByText("Be Here Now");
    fireEvent.click(screen.getAllByText(/ver detalles/i)[0]);

    expect(await screen.findByText(/descripción/i)).toBeInTheDocument();
    expect(screen.getByText("Definitely Maybe")).toBeInTheDocument();
    expect(
      screen.getByText(/debut clásico del britpop/i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/portada de definitely maybe/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/rock/i)).toBeInTheDocument();
  });

  it('muestra "Sin imagen" cuando el álbum no tiene portada', async () => {
    renderApp();

    await screen.findAllByText("Be Here Now");
    fireEvent.click(screen.getAllByText(/ver detalles/i)[1]);

    expect(await screen.findByText(/sin imagen/i)).toBeInTheDocument();
    expect(screen.getByText("Be Here Now")).toBeInTheDocument();
    expect(
      screen.getByText(/no hay descripción disponible/i)
    ).toBeInTheDocument();
  });
});
