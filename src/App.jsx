import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import MovieDetails from "./pages/MovieDetails";

import { FavoritesProvider } from "./context/FavoritesContext";

import "./App.css";

function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <nav className="navbar">
          <Link to="/">Movie Search</Link>
          <Link to="/favorites">My Favorites</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

export default App;