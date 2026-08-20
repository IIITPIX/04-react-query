import toast, { Toaster } from "react-hot-toast";
import SearchBar from "../SearchBar/SearchBar";
import styles from "./App.module.css";
import { fetchMovies } from "../../services/movieService";
import MovieGrid from "../MovieGrid/MovieGrid";
import { useState } from "react";
import type { Movie } from "../../types/movie";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import Loader from "../Loader/Loader";
import MovieModal from "../MovieModal/MovieModal";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isRequestError, setIsRequestError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSubmit = async (searchText: string) => {
    try {
      setIsRequestError(false);
      setIsLoading(true);
      const data = await fetchMovies(searchText);
      if (data.length === 0) {
        toast("No movies found for your request.");
      }
      setMovies(data);
    } catch {
      setIsRequestError(true);
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={handleSubmit} />
      <Toaster />
      {isLoading && <Loader />}
      {movies && <MovieGrid movies={movies} onSelect={setSelectedMovie} />}
      {isRequestError && <ErrorMessage />}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}
