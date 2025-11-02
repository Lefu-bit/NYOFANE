import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>Welcome to ReviewHub</h1>
        <p>Discover, review, and share your favorite movies and restaurants with the community.</p>
        <div>
          <Link to="/movies" className="btn btn-light btn-lg me-2">Browse Movies</Link>
          <Link to="/restaurants" className="btn btn-outline-light btn-lg">Browse Restaurants</Link>
        </div>
      </div>

      <div className="row text-center mb-4">
        <div className="col-md-4">
          <div className="p-3">
            <h3>🎬 Movies</h3>
            <p>Find ratings, reviews, and details for thousands of films.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="p-3">
            <h3>🍽️ Restaurants</h3>
            <p>Discover top-rated dining spots near you.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="p-3">
            <h3>✍️ Your Voice</h3>
            <p>Share your experience and help others decide.</p>
          </div>
        </div>
      </div>
    </>
  );
}