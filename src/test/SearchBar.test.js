import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { ThemeProvider } from "styled-components";
import axios from "axios";
import SearchBar from "../components/SearchBar/SearchBar";
import libraryReducer from "../redux/slices/librarySlice";
import searchReducer from "../redux/slices/searchSlice";
import { theme } from "../theme";

jest.mock("axios");

const albums = [
  { idAlbum: 2111111, strAlbum: "Definitely Maybe", strArtist: "Oasis" },
  {
    idAlbum: 2111112,
    strAlbum: "(What's the Story) Morning Glory?",
    strArtist: "Oasis",
  },
];

const createTestStore = () =>
  configureStore({
    reducer: { library: libraryReducer, search: searchReducer },
  });

const renderSearchBar = () => {
  const store = createTestStore();
  const utils = render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <SearchBar />
      </ThemeProvider>
    </Provider>
  );
  return { ...utils, store };
};

beforeEach(() => {
  jest.clearAllMocks();
  axios.get.mockResolvedValue({ data: { album: albums } });
});

describe("SearchBar", () => {
  it("renderiza el input de búsqueda", () => {
    renderSearchBar();
    expect(
      screen.getByPlaceholderText(/buscar album/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /buscar/i })
    ).toBeInTheDocument();
  });

  it("el usuario puede escribir en el input y el valor cambia", () => {
    renderSearchBar();
    const input = screen.getByPlaceholderText(/buscar album/i);
    fireEvent.change(input, { target: { value: "Oasis" } });
    expect(input.value).toBe("Oasis");
  });

  it("ejecuta la búsqueda al hacer clic en el botón Buscar", async () => {
    renderSearchBar();
    const input = screen.getByPlaceholderText(/buscar album/i);
    fireEvent.change(input, { target: { value: "Oasis" } });
    fireEvent.click(screen.getByRole("button", { name: /buscar/i }));

    expect(axios.get).toHaveBeenCalledWith(
      expect.stringContaining("searchalbum.php?s=Oasis")
    );
    expect(await screen.findByText("Definitely Maybe")).toBeInTheDocument();
    expect(
      screen.getByText("(What's the Story) Morning Glory?")
    ).toBeInTheDocument();
  });

  it("ejecuta la búsqueda al presionar Enter", async () => {
    renderSearchBar();
    const input = screen.getByPlaceholderText(/buscar album/i);
    fireEvent.change(input, { target: { value: "Oasis" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(axios.get).toHaveBeenCalledWith(
      expect.stringContaining("searchalbum.php?s=Oasis")
    );
    expect(await screen.findByText("Definitely Maybe")).toBeInTheDocument();
  });

  it("no ejecuta la búsqueda si el input está vacío", () => {
    renderSearchBar();
    fireEvent.click(screen.getByRole("button", { name: /buscar/i }));
    expect(axios.get).not.toHaveBeenCalled();
  });
});
