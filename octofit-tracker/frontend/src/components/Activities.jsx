import { useEffect, useState } from 'react';
import { getApiUrl } from '../utils/api.js';

function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadActivities = async () => {
      try {
        const response = await fetch(getApiUrl('/api/activities/'));
        const data = await response.json();
        setActivities(Array.isArray(data) ? data : data.results || []);
      } catch (error) {
        console.error('Unable to load activities', error);
      } finally {
        setLoading(false);
      }
    };

    loadActivities();
  }, []);

  if (loading) {
    return <div className="alert alert-info">Loading activities…</div>;
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h5">Activity Log</h2>
        <p className="text-muted">Review the latest activities from the backend API.</p>
        <ul className="list-group">
          {activities.map((activity) => (
            <li key={activity._id || activity.id} className="list-group-item">
              <strong>{activity.title || activity.type}</strong> • {activity.duration || activity.minutes} min • {activity.points || 0} pts
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Activities;
