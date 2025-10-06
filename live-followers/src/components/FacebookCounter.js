import React, { useState } from 'react';
import axios from 'axios';

const FacebookCounter = () => {
  const [pageId, setPageId] = useState('');
  const [followers, setFollowers] = useState(null);

  const fetchFollowers = async () => {
    const TOKEN = 'TU_TOKEN_DE_FACEBOOK';
    const url = `https://graph.facebook.com/v19.0/${pageId}?fields=followers_count&access_token=${TOKEN}`;
    const res = await axios.get(url);
    setFollowers(res.data.followers_count);
  };

  return (
    <div>
      <h3>Facebook</h3>
      <input value={pageId} onChange={(e) => setPageId(e.target.value)} placeholder="Page ID" />
      <button onClick={fetchFollowers}>Ver seguidores</button>
      {followers && <p>Seguidores: {followers}</p>}
    </div>
  );
};

export default FacebookCounter;