
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import { searchMovies } from "../services/omdb";
import { useFavorites } from "../context/FavoritesContext";

function Home() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { favorites, toggleFavorite } = useFavorites();

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch Movies
  useEffect(() => {
    let active = true;

    const fetchMovies = async () => {
      if (!debouncedSearch) {
        setMovies([]);
        setError("");
        setTotalPages(1);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const data = await searchMovies(debouncedSearch, page);

        if (!active) return;

        setMovies(data.Search || []);
        setTotalPages(
          Math.max(1, Math.ceil(Number(data.totalResults) / 10))
        );
      } catch (err) {
        if (!active) return;

        setMovies([]);
        setTotalPages(1);
        setError(err.message || "Unable to load movies.");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchMovies();

    return () => {
      active = false;
    };
  }, [debouncedSearch, page]);

  return (
    <div className="container">
      <h1>Discover Movies</h1>

      <input
        type="text"
        className="search-input"
        placeholder="Search Batman, Avengers, Spider-Man..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <h2>Searching movies...</h2>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && movies.length > 0 && (
        <>
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                isFavorite={favorites.some(
                  (item) => item.imdbID === movie.imdbID
                )}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      {!loading && !error && debouncedSearch && movies.length === 0 && (
        <p>No movies found.</p>
      )}

      {!debouncedSearch && (
        <p className="search-message">
          Search your favorite movies and explore their details.
        </p>
      )}
    </div>
  );
}

export default Home;
