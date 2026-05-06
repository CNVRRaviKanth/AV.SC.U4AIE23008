import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [notifications, setNotifications] = useState([]);
  const [viewed, setViewed] = useState(new Set());
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch("http://localhost:3000/notifications");
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        const data = await res.json();
        console.log("Received from backend:", data);
        setNotifications(data);
      } catch (err) {
        console.error("Frontend connection error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="container">
      <h1>Priority Inbox</h1>
      <div className="list">
        {loading && <p>Loading notifications...</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        {!loading && !error && notifications.length === 0 && (
          <p>No notifications found. Check backend console for the raw API response.</p>
        )}
        {notifications.map((n) => (
          <div
            key={n.ID}
            className={`card ${viewed.has(n.ID) ? 'read' : 'unread'}`}
            onClick={() => setViewed(new Set(viewed).add(n.ID))}
          >
            <div className="card-header">
              <span className={`badge ${n.Type?.toLowerCase() || 'default'}`}>{n.Type}</span>
              <span className="date">{n.Timestamp}</span>
            </div>
            <p className="message">{n.Message}</p>
            {!viewed.has(n.ID) && <span className="status-dot">● New</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;