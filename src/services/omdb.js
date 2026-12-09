
import axios from "axios";

const API_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

export const searchMovies = async (search, page = 1) => {
  if (!API_KEY) {
    throw new Error("API key missing. Check your .env file.");
  }

  try {
    const response = await api.get("", {
      params: {
        apikey: API_KEY,
        s: search,
        type: "movie",
        page: page,
      },
    });

    if (response.data.Response === "False") {
      throw new Error(response.data.Error);
    }

    return response.data;
  } catch (error) {
    console.error("Movie Search Error:", error.message);
    throw error;
  }
};

export const getMovieDetails = async (id) => {
  if (!API_KEY) {
    throw new Error("API key missing. Check your .env file.");
  }

  try {
    const response = await api.get("", {
      params: {
        apikey: API_KEY,
        i: id,
        plot: "full",
      },
    });

    if (response.data.Response === "False") {
      throw new Error(response.data.Error);
    }

    return response.data;
  } catch (error) {
    console.error("Movie Details Error:", error.message);
    throw error;
  }
};
