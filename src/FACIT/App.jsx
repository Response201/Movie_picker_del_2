import { useState, useEffect } from "react";
import "./App.css";
import MovieCard from "./components/MovieCard";

function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  //  Hämta alla filmer (GET)
  useEffect(() => {
    const getMovies = async () => {
      try {
        const response = await fetch("https://moviepickerapi.vercel.app/movies");

        if (!response.ok) {
          setError("Kunde inte hämta filmerna.");
          return;
        }

        const data = await response.json();
        setMovies(data);

      } catch (error) {
        setError("Kunde inte hämta filmerna.");
      }
    };

    getMovies();
  }, []);


  useEffect(() => {
    const movie = movies.find(movie => movie.id === selectedId);
    setSelectedMovie(movie);
  }, [selectedId]);


  return (
    <main>
      <h1>Movie Collection</h1>
      <p>Välj en film för att visa mer information.</p>



      <section className="movie-buttons">

        {movies.map(movie => (
          <button
            key={movie.id}
            onClick={() => setSelectedId(movie.id)}
          >
            {movie.title}
          </button>
        ))}
      

      </section>

      <section className="movie-container">

        {selectedMovie && !error ? (
          <MovieCard
            title={selectedMovie.title}
            year={selectedMovie.year}
            rating={selectedMovie.rating}
            image={selectedMovie.image}
          />
        ) :
          //  Visa felmeddelande
          error ? <p className="error">{error}</p> : <p>Ingen film vald</p>
        }


      </section>

    </main>
  );
}

export default App;