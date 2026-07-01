import "./App.css";
import movies from "./data/movies.json";
import cinema from "./data/cinema.json";

function App() {
  return (
    <div className="container">

      <div className="header">
        <h1>CINEMA</h1>
      </div>

      <div className="content">

        <div className="movies">

          {movies.map((movie) => (
            <div className="card" key={movie.id}>

              <img src={movie.img} alt={movie.name} />

              <h2>{movie.name}</h2>

              <p>{movie.genre}</p>

              <p>{movie.director}</p>

              <p>⭐ {movie.imdb}/10</p>

              <button>Details</button>

            </div>
          ))}

        </div>

        <div className="sidebar">

          <div className="cinema">

            <h2>Cinema</h2>

            <p><b>Name:</b> {cinema.name}</p>

            <p><b>Address:</b> {cinema.address}</p>

            <p><b>Rating:</b> {cinema.rating}</p>

          </div>

          <div className="feedback">

            <h2>Feedback</h2>

            {cinema.feedback.map((item, index) => (
              <p key={index}>• {item}</p>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;