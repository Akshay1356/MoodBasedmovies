import { useState } from "react";
import axios from "axios";

function App() {
  const [mood, setMood] = useState("");
  const [movies, setMovies] = useState([]);

  const search = async () => {
    const g = await axios.post("http://localhost:5000/api/mood", { mood });
    const m = await axios.get(
      `http://localhost:5000/api/movies/${g.data.genres}`
    );
    setMovies(m.data);
  };

  const fav = (movie) =>
    axios.post("http://localhost:5000/api/favourites", movie);

  return (
    <div>
      <h1>AI Movie Recommender 🎬</h1>

      <input
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        placeholder="Your mood..."
      />
      <button onClick={search}>Search</button>

      {movies.map((m) => (
        <div key={m.id}>
          <img src={`https://image.tmdb.org/t/p/w200${m.poster_path}`} />
          <p>{m.title}</p>
          <button onClick={() => fav(m)}>❤️</button>
        </div>
      ))}
    </div>
  );
}

export default App;
