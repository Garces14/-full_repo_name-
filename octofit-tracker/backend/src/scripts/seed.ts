import { connectToDatabase } from '../config/database.js';
import { Activity } from '../models/activity.js';
import { Team } from '../models/team.js';
import { User } from '../models/user.js';
import { Workout } from '../models/workout.js';

export function buildSeedData() {
  const users = [
    { name: 'Ava', email: 'ava@example.com', role: 'captain' },
    { name: 'Ben', email: 'ben@example.com', role: 'member' },
    { name: 'Mina', email: 'mina@example.com', role: 'member' },
  ];

  const teams = [
    { name: 'River Runners', sport: 'Running', members: [] },
    { name: 'Peak Builders', sport: 'Strength', members: [] },
  ];

  const activities = [
    { title: 'Morning Run', type: 'run', duration: 30, points: 120 },
    { title: 'Strength Circuit', type: 'strength', duration: 45, points: 140 },
    { title: 'Walk', type: 'walk', duration: 20, points: 80 },
  ];

  const workouts = [
    { title: 'Morning Stretch', focus: 'Mobility', duration: '10 min' },
    { title: 'Cardio Sprint', focus: 'Endurance', duration: '15 min' },
    { title: 'Strength Circuit', focus: 'Power', duration: '20 min' },
  ];

  const leaderboard = [
    { name: 'Ava', points: 320, activities: 3 },
    { name: 'Ben', points: 280, activities: 2 },
    { name: 'Mina', points: 250, activities: 2 },
  ];

  return { users, teams, activities, workouts, leaderboard };
}

export async function seedDatabase() {
  try {
    await connectToDatabase();

    await User.deleteMany({});
    await Team.deleteMany({});
    await Activity.deleteMany({});
    await Workout.deleteMany({});

    const { users, teams, activities, workouts } = buildSeedData();

    const createdUsers = await User.insertMany(users);
    const createdTeams = await Team.insertMany(teams.map((team, index) => ({
      ...team,
      members: [createdUsers[index]?._id].filter(Boolean),
    })));

    const userIds = createdUsers.map((user) => user._id);
    const seededActivities = activities.map((activity, index) => ({
      ...activity,
      userId: userIds[index % userIds.length],
    }));

    await Activity.insertMany(seededActivities);
    await Workout.insertMany(workouts);

    await Team.updateMany({}, { $set: { members: userIds } });

    return { users: createdUsers, teams: createdTeams, activities: seededActivities, workouts };
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase();
}
