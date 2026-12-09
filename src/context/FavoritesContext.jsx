
import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);

// Favorites Provider
function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem("favorites");
      return savedFavorites ? JSON.parse(savedFavorites) : [];
    } catch (error) {
      console.error("Error loading favorites:", error);
      return [];
    }
  });

  // Save favorites in localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add or remove favorite movie
  const toggleFavorite = (movie) => {
    setFavorites((previousFavorites) => {
      const alreadyExists = previousFavorites.some(
        (item) => item.imdbID === movie.imdbID
      );

      if (alreadyExists) {
        return previousFavorites.filter(
          (item) => item.imdbID !== movie.imdbID
        );
      }

      return [...previousFavorites, movie];
    });
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

// Custom Hook
function useFavorites() {
  const context = useContext(FavoritesContext);

  if (context === null) {
    throw new Error(
      "useFavorites must be used inside FavoritesProvider"
    );
  }

  return context;
}

export { FavoritesProvider, useFavorites };
