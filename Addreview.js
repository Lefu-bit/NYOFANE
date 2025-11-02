import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

const { currentUser } = useAuth();
const navigate = useNavigate();

useEffect(() => {
  if (!currentUser) {
    navigate('/login');
  }
}, [currentUser, navigate]);

export default function AddReview() {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const { type, id, title, name, address } = location.state || {};
  const itemTitle = title || name || 'Unknown Item';

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, 'reviews'), {
        userId: currentUser.uid,
      type,
      itemId: id,
      title: itemTitle,
      address,
      rating: Number(rating),
      comment,
      createdAt: new Date(),
      userId: 'user123',
    });
    alert('Review submitted!');
    navigate('/my-reviews');
  };

  return (
    <div>
      <h2>Add Review for: {itemTitle}</h2>
      {address && <p className="text-muted">{address}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Rating (1-5)</label>
          <select
            className="form-select"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            required
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{n} ⭐</option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Comment</label>
          <textarea
            className="form-control"
            rows="4"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Submit Review</button>
        <button 
          type="button" 
          className="btn btn-secondary ms-2" 
          onClick={() => navigate(-1)}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}