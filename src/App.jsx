import React from 'react';
import Navbar from './components/Navbar';
import MovieList from './components/MovieList';
import './index.css'; 

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <MovieList />
      </main>
    </div>
  );
}

export default App;