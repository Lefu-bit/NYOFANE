import React, { useState, useEffect } from 'react';
import { collection, getDocs, deleteDoc, doc, query } from 'firebase/firestore';
import { db } from '../firebase';
import ReviewCard from '../components/ReviewCard';

{reviews.map((review) => (
  <ReviewCard
    key={review.id}
    review={review}
    onEdit={handleEdit}
    onDelete={handleDelete} 
  />
))}

export default function MyReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      if (!currentUser) return;

      const q = query(
        collection(db, 'reviews'),
        where('userId', '==', currentUser.uid)
      );
      const querySnapshot = await getDocs(q);
      };
    });
      

  const handleDelete = async (id) => {
    if (window.confirm('Delete this review?')) {
      await deleteDoc(doc(db, 'reviews', id));
      setReviews(reviews.filter(r => r.id !== id));
    }
  };

  if (reviews.length === 0){
      return (
    <div className="empty-state">
      <div>📭</div>
      <h3>No Reviews Yet</h3>
      <p>You haven’t written any reviews.</p>
      <Link to="/movies" className="btn btn-primary">Browse Movies</Link>
    </div>
  );
  }
  return (
    <div>
      <h2>My Reviews</h2>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <div className="row">
          {reviews.map((review) => (
            <div key={review.id} className="col-md-6 mb-3">
              <div className="card">
                <div className="card-body">
                  <h5>{review.title} ({review.type})</h5>
                  <p>⭐ {review.rating}</p>
                  <p>{review.comment}</p>
                  <button 
                    className="btn btn-danger btn-sm" 
                    onClick={() => handleDelete(review.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}