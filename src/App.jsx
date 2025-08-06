import React, { useState } from 'react';
import axios from 'axios';

const API_KEY = 'c6bea4'; // Replace with your OMDb API key

const App = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');

  const searchMovies = async () => {
    if (!query) return;

    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
      );

      if (response.data.Response === 'True') {
        setMovies(response.data.Search);
        setError('');
      } else {
        setMovies([]);
        setError(response.data.Error);
      }
    } catch (err) {
      console.error('Error fetching movies:', err);
      setError('Something went wrong!');
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">🎬 Movie Review App</h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          className="border p-2 w-full rounded"
          placeholder="Search for a movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          onClick={searchMovies}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            className="bg-white p-4 rounded shadow flex gap-4"
          >
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/100'}
              alt={movie.Title}
              className="w-24 h-auto object-cover rounded"
            />
            <div>
              <h2 className="text-xl font-semibold">{movie.Title}</h2>
              <p className="text-sm text-gray-600">{movie.Year}</p>
              <a
                href={`https://www.imdb.com/title/${movie.imdbID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 text-sm"
              >
                View on IMDb
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
