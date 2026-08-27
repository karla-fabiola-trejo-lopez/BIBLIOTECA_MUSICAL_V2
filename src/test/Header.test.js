import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import Header from "../components/Header/Header";
import { theme } from "../theme";

const renderHeader = () =>
  render(
    <ThemeProvider theme={theme}>
      <Header />
    </ThemeProvider>
  );

describe("Header", () => {
  it("muestra el título de la aplicación", () => {
    renderHeader();
    expect(
      screen.getByRole("heading", { name: /biblioteca musical/i })
    ).toBeInTheDocument();
  });

  it("no muestra contenido adicional", () => {
    const { container } = renderHeader();
    expect(screen.getByText("Biblioteca Musical")).toBeInTheDocument();
    expect(container.querySelector("header").textContent).toBe(
      "Biblioteca Musical"
    );
  });
});
