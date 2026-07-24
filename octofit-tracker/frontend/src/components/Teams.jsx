import { useEffect, useState } from 'react';
import { getApiUrl } from '../utils/api.js';

function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTeams = async () => {
      try {
        const response = await fetch(getApiUrl('/api/teams/'));
        const data = await response.json();
        setTeams(Array.isArray(data) ? data : data.results || []);
      } catch (error) {
        console.error('Unable to load teams', error);
      } finally {
        setLoading(false);
      }
    };

    loadTeams();
  }, []);

  if (loading) {
    return <div className="alert alert-info">Loading teams…</div>;
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h5">Teams</h2>
        <ul className="list-group">
          {teams.map((team) => (
            <li key={team._id} className="list-group-item">
              <strong>{team.name}</strong> <span className="text-muted">• {team.sport}</span>
              <div className="small text-muted">Members: {team.members?.length || 0}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Teams;
