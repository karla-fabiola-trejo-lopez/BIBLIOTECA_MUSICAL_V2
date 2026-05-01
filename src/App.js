import React, { Component } from "react";
import Header from "./components/Header";
import Song from "./components/Song";
import "./App.css";
class App extends Component {
  componentDidMount() {
    console.log("¡La Biblioteca Musical se ha cargado correctamente!");
  }
  render() {
    return (
      <div className="App">
        <Header />
        <main className="song-list">
          <Song title="Agüita e Coco" artist="Kany García" duration="3:12" />
          <Song
            title="Que me alcance la vida"
            artist="Sin Bandera"
            duration="3:48"
          />
          <Song title="Dígale" artist="David Bisbal" duration="4:24" />
        </main>
      </div>
    );
  }
}

export default App;
