import React from 'react';
import { useAuth } from '../AuthContext';
import { format } from 'date-fns';

export default function ReviewCard({ review, onEdit, onDelete }) {
  const { currentUser } = useAuth();
  const isOwner = currentUser && review.userId === currentUser.uid;

  const formattedDate = review.createdAt 
    ? format(new Date(review.createdAt.seconds * 1000), 'MMM d, yyyy')
    : 'NOV 25, 2025';


  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? 'text-warning' : 'text-secondary'}>
        ★
      </span>
    ));
  };

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">

        <div className="d-flex justify-content-between align-items-start">
          <h5 className="card-title mb-1">{review.title || review.name || 'Untitled'}</h5>
          <span className="badge bg-info text-dark">
            {review.type === 'movie' ? '🎬 Movie' : '🍽️ Restaurant'}
          </span>
        </div>

        {review.type === 'restaurant' && review.address && (
          <p className="text-muted small mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" className="bi bi-geo-alt me-1" viewBox="0 0 16 16">
              <path d="M12.166 8.94c-.524 1.062-1.234 2.19-1.96 3.124C9.348 13.2 8.37 14 7.5 14c-.87 0-1.848-.8-2.706-1.94C4.068 11.13 3.358 10.002 2.834 8.94c-.244-.49-.438-.998-.586-1.512-.148-.514-.234-1.038-.258-1.572-.024-.534.034-1.07.174-1.594.14-.524.368-1.03.682-1.506.314-.476.712-.908 1.188-1.282.476-.374 1.008-.68 1.584-.906.576-.226 1.19-.362 1.824-.402.634-.04 1.278.014 1.902.158.624.144 1.228.374 1.794.688.566.314 1.094.712 1.57 1.188.476.476.874.984 1.188 1.56.314.576.52 1.188.614 1.822.094.634.148 1.278.158 1.912.01.634-.044 1.268-.174 1.892-.13.624-.36 1.228-.674 1.794z"/>
              <path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>
            </svg>
            {review.address}
          </p>
        )}

        <div className="mb-2">
          {renderStars(review.rating)}
          <span className="ms-2 text-muted">({review.rating}/5)</span>
        </div>

        <p className="card-text">{review.comment}</p>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <small className="text-muted">
            Reviewed on {formattedDate}
            {review.userId && (
              <span className="ms-2">
                by <strong>{review.userId.substring(0, 8)}...</strong>
              </span>
            )}
          </small>

          {isOwner && (
            <div>
              <button 
                className="btn btn-sm btn-outline-primary me-2"
                onClick={() => onEdit && onEdit(review)}
                aria-label="Edit review"
              >
                Edit
              </button>
              <button 
                className="btn btn-sm btn-outline-danger"
                onClick={() => onDelete && onDelete(review.id)}
                aria-label="Delete review"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}