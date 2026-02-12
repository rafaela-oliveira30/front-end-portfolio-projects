import { useState } from "react";
import MovieCard from "./components/MovieCard";
import "./App.css";

export default function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);

  const fetchMovies = async () => {
    const response = await fetch(
      `https://www.omdbapi.com/?s=${search}&apikey=a077ce15`
    );
    const data = await response.json();
    setMovies(data.Search || []);
  };

  return (
    <div className="container">
      <h1>Buscar Filmes</h1>

      <input
        placeholder="Digite o nome do filme"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={fetchMovies}>Buscar</button>

      <div className="movies">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}
