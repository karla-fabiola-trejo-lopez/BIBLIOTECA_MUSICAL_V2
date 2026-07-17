import React from "react";
import Header from "./components/Header/Header";
import Librarys from "./components/Library/Library";
import Song from "./components/Song/Song";
import { Route, Routes } from "react-router-dom";
import { useFetch } from "./hooks/useFetch";
import SearchBar from "./components/SearchBar/SearchBar";
import SongDetail from "./components/SongDetail/SongDetail";
import { GlobalStyle } from "./GlobalStyle";
import { AppWrapper, AppContent } from "./App.styles";

const App = () => {
  const url =
    "https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=Oasis";

  const { data, loading, error } = useFetch(url);

  console.log(data);

  const Principal = (
    <AppContent>
      <Librarys />

      {!loading && <Song canciones={data} error={error} />}
      {loading && <h2>Cargando...</h2>}

      <SearchBar canciones={data} />
    </AppContent>
  );

  return (
    <AppWrapper $isLoading={loading}>
      <GlobalStyle />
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
    </AppWrapper>
  );
};

export default App;
