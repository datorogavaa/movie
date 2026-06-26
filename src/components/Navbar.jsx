import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>MovieApp</h2> 
      </div>
      <ul className="nav-links">
        <li>Home</li>
        <li>Movies</li>
        <li>Series</li>
      </ul>
    </nav>
  );
}