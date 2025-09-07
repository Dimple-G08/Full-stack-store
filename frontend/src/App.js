import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [stores, setStores] = useState([]);
  useEffect(() => {
    axios.get('http://localhost:3000/stores')
      .then(res => setStores(res.data))
      .catch(() => alert('API Error!'));
  }, []);

  return (
    <div style={{padding: 20}}>
      <h2>Store List (Live API)</h2>
      <ul>
        {stores.map(store => (
          <li key={store.id}>
            <b>{store.name}</b> — {store.address}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
