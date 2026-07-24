import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "./components/Header/Header";
import Librarys from "./components/Library/Library";
import Song from "./components/Song/Song";
import { Route, Routes } from "react-router-dom";
import { fetchSongs } from "./redux/slices/searchSlice";
import SearchBar from "./components/SearchBar/SearchBar";
import SongDetail from "./components/SongDetail/SongDetail";
import { GlobalStyle } from "./GlobalStyle";
import { AppWrapper, AppContent } from "./App.styles";

const App = () => {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.search.loading);

  useEffect(() => {
    dispatch(fetchSongs("Oasis"));
  }, [dispatch]);

  const Principal = (
    <AppContent>
      <Librarys />

      {!loading && <Song />}
      {loading && <h2>Cargando...</h2>}

      <SearchBar />
    </AppContent>
  );

  return (
    <AppWrapper $isLoading={loading}>
      <GlobalStyle />
      <Header />
      <Routes>
        <Route path="/" element={Principal} />
        {!loading && <Route path="/song/:idAlbum" element={<SongDetail />} />}
      </Routes>
    </AppWrapper>
  );
};

export default App;
