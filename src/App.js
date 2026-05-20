import React, { useState, useEffect } from "react";
import "./App.css";
// componentes
import Header from "./components/Header/Header";
import SearchResults from "./components/SearchResults/SearchResults";
import Librarys from "./components/Library/Library";
import Song from "./components/Song/Song";
const App = () => {
  const [favoritas, setFavoritas] = useState([]);
  const playlistPopEspanol = [
    {
      id: 1,
      titulo: "Te Lo Agradezco",
      artista: "Kany García & Carín León",
      album: "García",
      duracion: "3:28",
      genero: "Pop/Balada",
    },
    {
      id: 2,
      titulo: "Mientes Tan Bien",
      artista: "Sin Bandera",
      album: "De Viaje",
      duracion: "3:48",
      genero: "Pop Romántico",
    },
    {
      id: 3,
      titulo: "Agüita e Coco",
      artista: "Kany García",
      album: "El Amor Que Merecemos",
      duracion: "3:32",
      genero: "Pop Latino",
    },
    {
      id: 4,
      titulo: "Entra En Mi Vida",
      artista: "Sin Bandera",
      album: "Sin Bandera",
      duracion: "4:09",
      genero: "Balada",
    },
    {
      id: 5,
      titulo: "Para Siempre",
      artista: "Kany García",
      album: "Soy Yo",
      duracion: "3:24",
      genero: "Pop",
    },
    {
      id: 6,
      titulo: "Kilómetros",
      artista: "Sin Bandera",
      album: "Sin Bandera",
      duracion: "3:42",
      genero: "Pop Romántico",
    },
    {
      id: 7,
      titulo: "Confieso",
      artista: "Kany García",
      album: "Soy Yo",
      duracion: "4:03",
      genero: "Balada",
    },
    {
      id: 8,
      titulo: "Que Lloro",
      artista: "Sin Bandera",
      album: "De Viaje",
      duracion: "4:02",
      genero: "Pop Romántico",
    },
    {
      id: 9,
      titulo: "Hoy Ya Me Voy",
      artista: "Kany García",
      album: "Cualquier Día",
      duracion: "3:43",
      genero: "Pop/Balada",
    },
    {
      id: 10,
      titulo: "Suelta Mi Mano",
      artista: "Sin Bandera",
      album: "Mañana",
      duracion: "4:00",
      genero: "Balada",
    },
    {
      id: 11,
      titulo: "DPM (De Puta Madre)",
      artista: "Kany García",
      album: "El Amor Que Merecemos",
      duracion: "3:01",
      genero: "Pop Latino",
    },
    {
      id: 12,
      titulo: "Sirena",
      artista: "Sin Bandera",
      album: "Sin Bandera",
      duracion: "4:28",
      genero: "Pop/Latino",
    },
    {
      id: 13,
      titulo: "Muero",
      artista: "Kany García & Alejandro Sanz",
      album: "El Amor Que Merecemos",
      duracion: "3:39",
      genero: "Pop/Balada",
    },
    {
      id: 14,
      titulo: "En Ésta No",
      artista: "Sin Bandera",
      album: "Una Última Vez",
      duracion: "3:51",
      genero: "Pop Romántico",
    },
    {
      id: 15,
      titulo: "Alivio",
      artista: "Kany García",
      album: "Contra El Viento",
      duracion: "3:45",
      genero: "Balada",
    },
  ];
  const actualizaFavoritas = (nuevasFavoritas) => {
    console.log("en el retorno");
    //   console.log(nuevasFavoritas);
    setFavoritas(nuevasFavoritas);
  };
  useEffect(() => {
    if (favoritas.length != 0) {
      console.log("La lista de favoritos se actualizó");
    }
  }, [favoritas]);
  return (
    <div className="music-app">
      <Header />
      <main className="music-app__content">
        <Librarys favoritas={favoritas} />
        <Song canciones={playlistPopEspanol} />
        <SearchResults
          canciones={playlistPopEspanol}
          onActualizaFavoritas={actualizaFavoritas}
          favoritas={favoritas}
        />
      </main>
    </div>
  );
};

export default App;
