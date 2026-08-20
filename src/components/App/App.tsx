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
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import ReactPaginateModule from "react-paginate";
import type { ReactPaginateProps } from "react-paginate";
import type { ComponentType } from "react";

export default function App() {
  type ModuleWithDefault<T> = { default: T };

  const ReactPaginate = (
    ReactPaginateModule as unknown as ModuleWithDefault<
      ComponentType<ReactPaginateProps>
    >
  ).default;

  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [inputtedText, setInputtedText] = useState<string>("");
  const [page, setPage] = useState<number>(1);

  const handleSubmit = (searchText: string) => {
    setInputtedText(searchText);
    setPage(1);
  };

  const handleFetch = async (searchText: string) => {
    const data = await fetchMovies(searchText, page);
    if (data?.results.length === 0) {
      toast("No movies found for your request.");
    }
    return data;
  };
  const { data, isLoading, isError } = useQuery({
    queryKey: ["searchText", inputtedText, page],
    queryFn: () => handleFetch(inputtedText),
    enabled: inputtedText !== "",
    placeholderData: keepPreviousData,
  });

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={handleSubmit} />
      {data && data.total_pages > 1 && (
        <ReactPaginate
          pageCount={data.total_pages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setPage(selected + 1)}
          forcePage={page - 1}
          containerClassName={styles.pagination}
          activeClassName={styles.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      <Toaster />
      {isLoading && <Loader />}
      {data && <MovieGrid movies={data.results} onSelect={setSelectedMovie} />}
      {isError && <ErrorMessage />}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}
