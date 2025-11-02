import React, { useState, useEffect } from 'react';

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('action');

  const OMDb_API_KEY = 'AIzaSyCdaRzJWmB1oq91Klu3TjgjXRs1qlh1-xs';

  useEffect(() => {
    const fetchMovies = async () => {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${search}&apikey=${OMDb_API_KEY}`
      );
      const data = await res.json();
      if (data.Search) setMovies(data.Search);
    };
    fetchMovies();
  }, [search]);

  return (
    <div>
      <h2>Movies</h2>
      <input
        className="form-control mb-3"
        placeholder="Search movies (e.g., 'inception')"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="row">
        {movies.map((movie) => (
          <div key={movie.imdbID} className="col-md-4 mb-3">
            <div className="card">
              <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150'} 
                   className="card-img-top" alt={movie.Title} />
              <div className="card-body">
                <h5>{movie.Title} ({movie.Year})</h5>
                <a href={`/review/add?type=movie&id=${movie.imdbID}&title=${movie.Title}`} 
                   className="btn btn-primary">Review</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}