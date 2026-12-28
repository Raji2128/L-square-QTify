import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";

const API = "https://qtify-backend.labs.crio.do";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);
  const [songs, setSongs] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("all");

  useEffect(() => {
    axios.get(`${API}/albums/top`).then((res) => setTopAlbums(res.data));
    axios.get(`${API}/albums/new`).then((res) => setNewAlbums(res.data));
    axios.get(`${API}/songs`).then((res) => setSongs(res.data));
    axios.get(`${API}/genres`).then((res) => {
      const list = Array.isArray(res.data) ? res.data : res.data.data || [];
      setGenres(list);
    });
  }, []);

  const tabs = useMemo(
    () => [
      { key: "all", label: "All" },
      ...genres.filter((g) => g.key !== "all"),
    ],
    [genres]
  );

  const filteredSongs = useMemo(
    () =>
      selectedGenre === "all"
        ? songs
        : songs.filter((song) => song.genre?.key === selectedGenre),
    [songs, selectedGenre]
  );

  return (
    <div>
      <Navbar />
      <Hero />
      <main className="main">
        <Section title="Top Albums" data={topAlbums} type="album" />
        <Section title="New Albums" data={newAlbums} type="album" />
        <Section
          title="Songs"
          data={filteredSongs}
          type="song"
          showAll={false}
          tabs={tabs}
          selectedTab={selectedGenre}
          onTabChange={setSelectedGenre}
        />
      </main>
    </div>
  );
}

export default App;