import { useState, useEffect } from "react";
import "../../App.css";
import MovieCard from "../../components/MovieCard";
import fetchData from "./utils/fetchData";

function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  // Hämta alla filmer
  useEffect(() => {
      const getMovies = async () => {
      const data = await fetchData(
        "https://moviepickerapi.vercel.app/movies",
        setError
      );
      if (data) {
        setMovies(data);
      }
    };

    getMovies();
  }, []);


  //Hämta en specifik film (POST)
  useEffect(() => {
    if (selectedId === null) return;

    const getMovie = async () => {
      const data = await fetchData("https://moviepickerapi.vercel.app/movie",
        setError,
        "POST",
        { id: selectedId }
      );

      if (data) {
        setSelectedMovie(data);
      }
    };

    getMovie();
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
        <button onClick={() => setSelectedId(10)}>
           Denna film finns inte
        </button>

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
          //   Visa felmeddelande
          error ? <p className="error">{error}</p> : <p>Ingen film vald</p>
        }


      </section>

    </main>
  );
}

export default App;