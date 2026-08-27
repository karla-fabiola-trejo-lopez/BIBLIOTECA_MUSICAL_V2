import { renderHook, waitFor } from "@testing-library/react";
import axios from "axios";
import { useFetch } from "../hooks/useFetch";

jest.mock("axios");

describe("useFetch", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("carga los datos de la url correctamente", async () => {
    const albums = [{ idAlbum: "1", strAlbum: "Definitely Maybe" }];
    axios.get.mockResolvedValueOnce({ data: { album: albums } });

    const { result } = renderHook(() => useFetch("https://test.api/albums"));

    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toEqual(albums);
    expect(result.current.error).toBe(false);
    expect(axios.get).toHaveBeenCalledWith("https://test.api/albums");
  });

  it("maneja errores con respuesta del servidor", async () => {
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const error = Object.assign(new Error("fallo del servidor"), {
      response: {},
    });
    axios.get.mockRejectedValueOnce(error);

    const { result } = renderHook(() => useFetch("https://test.api/albums"));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe(true);
    expect(result.current.data).toBeNull();
    consoleSpy.mockRestore();
  });

  it("maneja errores de red sin respuesta", async () => {
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const error = Object.assign(new Error("error de red"), { request: {} });
    axios.get.mockRejectedValueOnce(error);

    const { result } = renderHook(() => useFetch("https://test.api/albums"));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe(true);
    consoleSpy.mockRestore();
  });

  it("no hace la petición si no hay url", async () => {
    const logSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    const { result } = renderHook(() => useFetch(""));

    await waitFor(() => expect(axios.get).not.toHaveBeenCalled());
    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBe(false);
    logSpy.mockRestore();
  });
});
