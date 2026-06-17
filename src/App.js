import React, { useState, useEffect } from "react";
import "./App.css";
// componentes
import Header from "./components/Header/Header";
import Librarys from "./components/Library/Library";
import Song from "./components/Song/Song";
import { Route, Routes } from "react-router-dom";
import { useFetch } from "./hooks/useFetch";
import SearchBar from "./components/SearchBar/SearchBar";
import SongDetail from "./components/SongDetail/SongDetail";
const App = () => {
  //  "https://theaudiodb.com/api/v1/json/1/searchalbum_invalido.php?s=oasis";
  const url =
    "https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=Oasis";

  const { data, loading, error } = useFetch(url);
  const [favoritas, setFavoritas] = useState([]);

  console.log(data);

  const actualizaFavoritas = (nuevasFavoritas) => {
    // console.log("en el retorno");
    // console.log(nuevasFavoritas);
    setFavoritas(nuevasFavoritas);
  };

  useEffect(() => {
    if (favoritas.length !== 0) {
      console.log("La lista de favoritos se actualizó");
    }
  }, [favoritas]);

  const Principal = (
    <main className="music-app__content">
      <Librarys favoritas={favoritas} />

      {!loading && <Song canciones={data} error={error} />}
      {loading && <h2>Cargando...</h2>}

      <SearchBar
        canciones={data}
        onActualizaFavoritas={actualizaFavoritas}
        favoritas={favoritas}
      />
    </main>
  );

  return (
    <div className="music-app">
      <Header />
      <Routes>
        <Route path="/" element={Principal} />
        {!loading && (
          <Route
            path="/song/:idAlbum"
            element={<SongDetail canciones={data} />}
          />
        )}
      </Routes>
    </div>
  );
};

export default App;
