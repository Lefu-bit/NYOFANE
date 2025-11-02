import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../authContent';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

export default function Header() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">ReviewHub</Link>
        <div className="navbar-nav ms-auto">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/movies">Movies</Link>
          <Link className="nav-link" to="/restaurants">Restaurants</Link>
          
          {currentUser ? (
            <>
              <Link className="nav-link" to="/review/add">Add Review</Link>
              <Link className="nav-link" to="/my-reviews">My Reviews</Link>
              <button className="btn btn-outline-light ms-2" onClick={handleLogout}>
                Logout ({currentUser.email?.split('@')[0]})
              </button>
            </>
          ) : (
            <>
              <Link className="nav-link" to="/login">Log In</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}