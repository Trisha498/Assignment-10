
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "../services/omdb";
import { useFavorites } from "../context/FavoritesContext";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMovieDetails(id);

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setMovie(null);
          setError(data.Error || "Movie not found");
        }
      } catch (err) {
        console.error("Movie details error:", err);
        setMovie(null);
        setError("Unable to load movie details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="container">
        <h2>Loading movie details...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <h2>{error}</h2>
        <Link to="/">Go Back to Home</Link>
      </div>
    );
  }

  if (!movie) {
    return null;
  }

  const isFavorite = favorites.some(
    (item) => item.imdbID === movie.imdbID
  );

  return (
    <div className="container details-container">
      <img
        src={
          movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster"
        }
        alt={movie.Title}
        className="details-poster"
      />

      <div className="details-info">
        <h1>{movie.Title}</h1>

        <p><strong>Year:</strong> {movie.Year}</p>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Director:</strong> {movie.Director}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>
        <p><strong>Runtime:</strong> {movie.Runtime}</p>
        <p><strong>Language:</strong> {movie.Language}</p>
        <p><strong>Released:</strong> {movie.Released}</p>
        <p><strong>IMDb Rating:</strong> ⭐ {movie.imdbRating}</p>

        <h3>Plot</h3>
        <p>{movie.Plot}</p>

        <button onClick={() => toggleFavorite(movie)}>
          {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>

        <br />

        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
}

export default MovieDetails;
