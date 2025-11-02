import React from 'react';

export default function Footer() {
  return (
    <footer className="footer mt-auto">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h5>ReviewHub</h5>
            <p className="text-muted">
              Share your honest opinions on movies and restaurants.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="text-muted mb-0">
              © {new Date().getFullYear()} Review Platform. All rights reserved.
            </p>
            <p className="text-muted mb-0">
              LAB2 - Web Development Course
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}