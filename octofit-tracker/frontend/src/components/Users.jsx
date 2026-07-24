import { useEffect, useState } from 'react';
import { getApiUrl } from '../utils/api.js';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await fetch(getApiUrl('/api/users/'));
        const data = await response.json();
        setUsers(Array.isArray(data) ? data : data.results || []);
      } catch (error) {
        console.error('Unable to load users', error);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  if (loading) {
    return <div className="alert alert-info">Loading members…</div>;
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h5">Members</h2>
        <ul className="list-group">
          {users.map((user) => (
            <li key={user._id} className="list-group-item d-flex justify-content-between">
              <span>{user.name}</span>
              <span className="text-muted">{user.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Users;
