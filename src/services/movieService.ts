import axios from "axios";
import type { Movie } from "../types/movie";

interface fetchMovieProps {
  results: Movie[];
}

export async function fetchMovies(searchText: string): Promise<Movie[]> {
  const url = "https://api.themoviedb.org/3/search/movie";
  const apiKey = import.meta.env.VITE_TMDB_TOKEN;
  const { data } = await axios.get<fetchMovieProps>(url, {
    params: {
      query: searchText,
    },
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
  });
  return data.results;
}
