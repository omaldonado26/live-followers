import React, { useState } from 'react';
import axios from 'axios';

const InstagramCounter = () => {
  const [igId, setIgId] = useState('');
  const [followers, setFollowers] = useState(null);

  const fetchFollowers = async () => {
    const TOKEN = 'TU_TOKEN_DE_FACEBOOK';
    const url = `https://graph.facebook.com/v19.0/${igId}?fields=followers_count&access_token=${TOKEN}`;
    const res = await axios.get(url);
    setFollowers(res.data.followers_count);
  };

  return (
    <div>
      <h3>Instagram</h3>
      <input value={igId} onChange={(e) => setIgId(e.target.value)} placeholder="Instagram Business ID" />
      <button onClick={fetchFollowers}>Ver seguidores</button>
      {followers && <p>Seguidores: {followers}</p>}
    </div>
  );
};

export default InstagramCounter;