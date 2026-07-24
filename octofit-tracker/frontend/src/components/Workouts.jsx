import { useEffect, useState } from 'react';
import { getApiUrl } from '../utils/api.js';

function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWorkouts = async () => {
      try {
        const response = await fetch(getApiUrl('/api/workouts/'));
        const data = await response.json();
        setWorkouts(Array.isArray(data) ? data : data.results || []);
      } catch (error) {
        console.error('Unable to load workouts', error);
      } finally {
        setLoading(false);
      }
    };

    loadWorkouts();
  }, []);

  if (loading) {
    return <div className="alert alert-info">Loading workouts…</div>;
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h5">Suggested Workouts</h2>
        <ul className="list-group">
          {workouts.map((workout) => (
            <li key={workout._id || workout.title} className="list-group-item">
              <strong>{workout.title}</strong> <br />{workout.focus} • {workout.duration}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Workouts;
