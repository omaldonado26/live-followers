import React, { useState, useEffect } from 'react';
import './SocialCard.css';

const SocialCard = ({ platform, color }) => {
  const [followers, setFollowers] = useState(0);

useEffect(() => {
  const simulated = Math.floor(Math.random() * (100000 - 5000) + 5000);
  setFollowers(simulated);
}, []);

  return (
    <div className="card" style={{ borderColor: color }}>
      <h2 style={{ color }}>{platform}</h2>
      <p className="username">@UTH_EDU</p>
      <p className="followers">{followers.toLocaleString()} seguidores</p>
    </div>
  );
};

export default SocialCard;