// src/components/MovieCard.jsx

import React, { useContext } from 'react';
import { MovieContext } from '../context/MovieContext';

export default function MovieCard({ movie }) {
  const { favorites, toggleFavorite } = useContext(MovieContext);
  
  const isFavorite = favorites.some((fav) => fav.title === movie.title);

  return (
    <div className="movie-card">
      <div className="image-container">
        <img 
          src={movie.thumbnail.regular.large} 
          alt={movie.title} 
          className="movie-image" 
        />
        <button 
          onClick={() => toggleFavorite(movie)} 
          className="save-btn"
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      
      <div className="movie-info">
        <div className="movie-meta">
          <span>{movie.year}</span>
          <span>•</span>
          <span>{movie.category}</span>
          <span>•</span>
          <span>{movie.rating}</span>
        </div>
        <h3>{movie.title}</h3>
      </div>
    </div>
  );
}