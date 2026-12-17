import { useState, useEffect } from "react";
import "./App.css";
import MovieCard from "./components/MovieCard";
import movies from "./data/movies.json"


function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);


 // API:et har två endpoints:
  // GET /movies - Hämtar alla filmer.
  // POST /movie - Hämtar en specifik film baserat på dess id.

  // GRUNDUPPGIFT - Hämta alla filmer (GET)

  // TODO 1: Ta bort importen av movies.json.

  // TODO 2: Skapa två nya states:
  // - movies med en tom array [], som initialvärde.
  // - error med en tom sträng som initialvärde.

  // TODO 3: Skapa en useEffect som körs när komponenten monteras.

  // TODO 4: Gör ett fetch-anrop med async/await till:
  // https://moviepickerapi.vercel.app/movies

  // TODO 5: Använd try/catch för att hantera eventuella fel.
  // - Om hämtningen lyckas, spara filmerna i movies.
  // - Om något går fel, spara ett felmeddelande i error.
  // Glöm inte att kontrollera response.ok.

  // TODO 6: Visa felmeddelandet på sidan om ett fel uppstår.





  // EXTRA UTMANING - Hämta en specifik film (POST)
  // Vill du testa något som vi ännu inte har gått igenom?

  // TODO 1: Ersätt movies.find() med ett fetch-anrop till:
  // https://moviepickerapi.vercel.app/movie

  // TODO 2: Använd POST som metod och skicka med
  // selectedId som id i request body (JSON).

  // TODO 3: Om hämtningen lyckas, spara filmen i selectedMovie.
  // Om något går fel, spara ett felmeddelande i error.

  // TODO 3: skapa en ny knapp under din .map(inte i mappningen) för att simulera ett fel.
  // <button onClick={() => setSelectedId(10)}>  Denna film finns inte  </button>

  // Tips: Undersök method, headers, body och JSON.stringify().
  // Gör endast anropet om en film har valts.





// EXTRA SVÅR UTMANING - (!) - Skapa en återanvändbar fetch-funktion

// TODO 1: Skapa en mapp som heter utils och en fil som heter fetchData.js.

// TODO 2: Bryt ut fetch-anropen och felhanteringen till en
// gemensam, återanvändbar funktion som heter fetchData.

// TODO 3: Funktionen ska ta emot följande parametrar:
// - url: Adressen till API:et.
// - setError: Funktionen som uppdaterar error-state.
// - method: HTTP-metoden (GET eller POST).
// - body: Eventuell data som ska skickas till API:et.


// TODO 4: Importera och använd fetchData i båda dina useEffect.

// Tips: Använd default parameters för method och body(method = "GET" och body = null).
// GET-anrop ska inte innehålla någon body.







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

        {selectedMovie ? (
          <MovieCard
            title={selectedMovie.title}
            year={selectedMovie.year}
            rating={selectedMovie.rating}
            image={selectedMovie.image}
          />
        ) : (
          <p>Ingen film vald</p>
        )}

      </section>
    </main>
  );
}

export default App;