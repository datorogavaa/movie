import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const getMovies = async () => {
      try {
        const response = await axios.get(
          'https://raw.githubusercontent.com/lomsadze123/movie-api/refs/heads/main/data.json'
        );
        setMovies(response.data);
      } catch (error) {
        console.error("error ", error);
      }
    };
    getMovies();
  }, []);

  const toggleFavorite = (movie) => {
    let updatedFavorites;
    
   
    const isAlreadyFav = favorites.some((fav) => fav.title === movie.title);

    if (isAlreadyFav) {
      updatedFavorites = favorites.filter((fav) => fav.title !== movie.title);
    } else {
      updatedFavorites = [...favorites, movie];
    }

    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  };

  return (
    <MovieContext.Provider value={{ movies, favorites, toggleFavorite }}>
      {children}
    </MovieContext.Provider>
  );
};