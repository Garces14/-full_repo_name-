import assert from 'node:assert/strict';
import test from 'node:test';

import { buildSeedData } from './seed.js';

test('buildSeedData returns seeded users, teams, activities, workouts and leaderboard entries', () => {
  const data = buildSeedData();

  assert.equal(data.users.length, 3);
  assert.equal(data.teams.length, 2);
  assert.equal(data.activities.length, 3);
  assert.equal(data.workouts.length, 3);
  assert.deepEqual(
    data.leaderboard.map((entry) => entry.name),
    ['Ava', 'Ben', 'Mina']
  );
});
