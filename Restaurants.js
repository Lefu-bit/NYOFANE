// frontend/src/pages/Restaurants.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const GOOGLE_PLACES_API_KEY = 'AIzaSyCdaRzJWmB1oq91Klu3TjgjXRs1qlh1-xs';


  const LOCATION = '40.7128,-74.0060';
  const RADIUS = 5000; 
  const TYPE = 'restaurant';

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${LOCATION}&radius=${RADIUS}&type=${TYPE}&key=${GOOGLE_PLACES_API_KEY}`;
        
        const response = await fetch(url);
        const data = await response.json();

        if (data.status === 'OK') {
          setRestaurants(data.results);
        } else {
          setError(`Google Places error: ${data.status}`);
        }
      } catch (err) {
        setError('Failed to fetch restaurants');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  const handleReview = (place) => {
    navigate(`/review/add`, {
      state: {
        type: 'restaurant',
        id: place.place_id,
        name: place.name,
        address: place.vicinity,
      }
    });
  };

  if (loading) return <div className="text-center"><h2>Loading restaurants...</h2></div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <h2>Restaurants Near NYC</h2>
      <p className="text-muted">Showing top restaurants within 5 km</p>
      
      <div className="row">
        {restaurants.slice(0, 9).map((place) => (
          <div key={place.place_id} className="col-md-4 mb-4">
            <div className="card h-100">
              {place.photos ? (
                <img
                  src={`https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${place.photos[0].photo_reference}&key=${GOOGLE_PLACES_API_KEY}`}
                  className="card-img-top"
                  alt={place.name}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              ) : (
                <div className="bg-light d-flex align-items-center justify-content-center" style={{ height: '200px' }}>
                  🍽️ No Image
                </div>
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{place.name}</h5>
                <p className="card-text text-muted small">{place.vicinity}</p>
                {place.rating && (
                  <p className="card-text">
                    ⭐ {place.rating} ({place.user_ratings_total || 0} reviews)
                  </p>
                )}
                <button
                  className="btn btn-success mt-auto"
                  onClick={() => handleReview(place)}
                >
                  Write Review
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}