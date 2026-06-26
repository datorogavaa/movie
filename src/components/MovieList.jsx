// src/components/MovieList.jsx

import React, { useContext } from 'react';
import { MovieContext } from '../context/MovieContext';
import MovieCard from './MovieCard';

export default function MovieList() {
  const { movies } = useContext(MovieContext);

  return (
    <div className="movie-list-container">
      {movies.map((movie) => (
        <MovieCard key={movie.title} movie={movie} />
      ))}
    </div>
  );
}