import React from 'react';
import './App.css';
import SocialCard from './components/SocialCard';

function App() {
  return (
    <div className="App">
      <h1>SEGUIDORES - UTH EDU</h1>
      <div className="card-container">
        <SocialCard platform="Facebook" color="#1877F2" />
        <SocialCard platform="Instagram" color="#E1306C" />
        <SocialCard platform="TikTok" color="#000000" />
        <SocialCard platform="YouTube" color="#FF0000" />
      </div>
    </div>
  );
}

export default App;