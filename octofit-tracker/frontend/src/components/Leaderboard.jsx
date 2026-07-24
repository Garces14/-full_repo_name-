import { useEffect, useState } from 'react';
import { getApiUrl } from '../utils/api.js';

function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        const response = await fetch(getApiUrl('/api/leaderboard/'));
        const data = await response.json();
        setLeaderboard(Array.isArray(data) ? data : data.results || []);
      } catch (error) {
        console.error('Unable to load leaderboard', error);
      } finally {
        setLoading(false);
      }
    };

    loadLeaderboard();
  }, []);

  if (loading) {
    return <div className="alert alert-info">Loading leaderboard…</div>;
  }

  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <h2 className="h5">Leaderboard</h2>
        <ul className="list-group list-group-flush">
          {leaderboard.map((entry) => (
            <li key={entry.name} className="list-group-item d-flex justify-content-between">
              <span>{entry.name}</span>
              <span>{entry.points} pts</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Leaderboard;
