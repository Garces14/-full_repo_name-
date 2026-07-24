import { Link, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';

function App() {
  return (
    <div className="container py-4">
      <header className="mb-4">
        <h1 className="display-5 fw-bold">OctoFit Tracker</h1>
        <p className="text-muted">Track fitness, build teams, and compete with confidence.</p>
      </header>

      <nav className="nav nav-pills mb-4">
        <Link className="nav-link" to="/">Dashboard</Link>
        <Link className="nav-link" to="/activities">Activities</Link>
        <Link className="nav-link" to="/teams">Teams</Link>
        <Link className="nav-link" to="/users">Members</Link>
        <Link className="nav-link" to="/workouts">Workouts</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="row g-4">
              <div className="col-md-4">
                <Activities />
              </div>
              <div className="col-md-4">
                <Leaderboard />
              </div>
              <div className="col-md-4">
                <Workouts />
              </div>
            </div>
          }
        />
        <Route path="/activities" element={<Activities />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/users" element={<Users />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </div>
  );
}

export default App;
