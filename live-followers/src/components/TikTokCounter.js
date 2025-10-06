import React, { useState } from 'react';

const TikTokCounter = () => {
  const [username, setUsername] = useState('');
  const [followers, setFollowers] = useState(null);

  const fetchFollowers = () => {
    const simulatedFollowers = Math.floor(Math.random() * 100000);
    setFollowers(simulatedFollowers);
  };

  return (
    <div>
      <h3>TikTok</h3>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
      <button onClick={fetchFollowers}>Ver seguidores</button>
      {followers && <p>Seguidores simulados: {followers}</p>}
    </div>
  );
};

export default TikTokCounter;