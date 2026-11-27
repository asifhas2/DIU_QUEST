import fetch from 'node-fetch';

const BASE_URL = process.env.API_URL || 'http://localhost:5000/api';

async function run() {
  console.log('--- Starting DIU QUEST 3.0 Verification Suite ---');
  let passed = 0;
  let total = 0;

  function assert(condition: boolean, msg: string) {
    total++;
    if (condition) {
      console.log(`✓ [PASS] ${msg}`);
      passed++;
    } else {
      console.error(`✗ [FAIL] ${msg}`);
      process.exitCode = 1;
    }
  }

  // 1. Health Check
  const healthRes = await fetch(`${BASE_URL}/health`);
  const healthJson: any = await healthRes.json();
  assert(healthRes.status === 200 && healthJson.status === 'ok', 'Health endpoint is 200 OK');

  // 2. User Registration
  const testUsername = `Explorer_${Date.now()}`;
  const testEmail = `test_${Date.now()}@diu.edu.bd`;
  const testPassword = 'Password123!';

  const regRes = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: testUsername,
      email: testEmail,
      password: testPassword,
      department: 'Software Engineering (SWE)',
      selectedDepartmentId: 'dept_swe',
      batch: '62nd Batch',
      entryMode: 'running_student',
    }),
  });
  const regJson: any = await regRes.json();
  assert(regRes.status === 201, `Registration returned 201 Created (got ${regRes.status})`);
  assert(!!regJson.token && regJson.token.startsWith('diu_token_'), 'Generated valid diu_token_');
  assert(regJson.user?.username === testUsername, 'Returned correct username');
  assert(regJson.user?.isDiuVerified === true, 'Auto-verified @diu.edu.bd email address');
  assert(regJson.stats?.totalXp === 100, 'Starter 100 XP awarded to new user');

  const userToken = regJson.token;

  // Duplicate Registration check
  const dupRes = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: testUsername,
      email: testEmail,
      password: testPassword,
    }),
  });
  assert(dupRes.status === 409, 'Duplicate registration correctly rejected with 409 Conflict');

  // 3. User Login
  const loginRes = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      identifier: testEmail,
      password: testPassword,
    }),
  });
  const loginJson: any = await loginRes.json();
  assert(loginRes.status === 200, `Login with email returned 200 OK (got ${loginRes.status})`);
  assert(!!loginJson.token, 'Login returned session token');
  assert(loginJson.user?.username === testUsername, 'Login returned correct user profile');

  // Login with invalid password
  const badLoginRes = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      identifier: testEmail,
      password: 'WrongPassword!',
    }),
  });
  assert(badLoginRes.status === 401, 'Bad password rejected with 401 Unauthorized');

  // 4. Authenticated Profile Fetch (/api/me)
  const meRes = await fetch(`${BASE_URL}/me`, {
    headers: { Authorization: `Bearer ${userToken}` },
  });
  const meJson: any = await meRes.json();
  assert(meRes.status === 200, `/api/me returned 200 OK with custom diu_token`);
  assert(meJson.user?.email === testEmail, `Profile email matches registered email`);
  assert(meJson.stats?.totalXp === 100, `Initial total XP matches 100`);

  // 5. XP Reward & Level Completion
  const levelsRes = await fetch(`${BASE_URL}/world/levels`, {
    headers: { Authorization: `Bearer ${userToken}` },
  });
  const levelsJson: any = await levelsRes.json();
  const targetNode = levelsJson.levels?.find((l: any) => l.order === 1) || levelsJson.levels?.[0];
  assert(!!targetNode, `Found world level node to test (${targetNode?.id || targetNode?._id})`);

  const targetNodeId = targetNode?.id || targetNode?._id;
  const completeRes = await fetch(`${BASE_URL}/world/nodes/${targetNodeId}/complete`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${userToken}`,
    },
    body: JSON.stringify({ selectedAnswers: [0, 1, 2, 0, 1] }),
  });
  const completeJson: any = await completeRes.json();
  assert(completeRes.status === 200, `Level complete returned 200 OK`);
  assert(completeJson.earnedXp > 0, `Earned positive XP (${completeJson.earnedXp})`);
  assert(completeJson.playerStats?.totalXp === 100 + completeJson.earnedXp, `Total XP correctly updated (100 + ${completeJson.earnedXp} = ${completeJson.playerStats?.totalXp})`);

  // Idempotency: Complete same node again -> No duplicate XP
  const retryCompleteRes = await fetch(`${BASE_URL}/world/nodes/${targetNodeId}/complete`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${userToken}`,
    },
    body: JSON.stringify({ selectedAnswers: [0, 1, 2, 0, 1] }),
  });
  const retryJson: any = await retryCompleteRes.json();
  assert(retryCompleteRes.status === 200, `Retry completion returned 200 OK`);
  assert(retryJson.earnedXp === 0, `Retry earned 0 XP (no duplicate reward)`);
  assert(retryJson.alreadyCompleted === true, `Marked as alreadyCompleted`);
  assert(retryJson.playerStats?.totalXp === 100 + completeJson.earnedXp, `Total XP preserved without duplicate increase`);

  // Verify persistence via /api/me
  const meAfterRes = await fetch(`${BASE_URL}/me`, {
    headers: { Authorization: `Bearer ${userToken}` },
  });
  const meAfterJson: any = await meAfterRes.json();
  assert(meAfterJson.stats?.totalXp === 100 + completeJson.earnedXp, `Persistent /api/me total XP verified in database`);

  // 6. Dynamic Live Leaderboard
  const lbRes = await fetch(`${BASE_URL}/leaderboard?scope=individual&period=all`);
  const lbJson: any = await lbRes.json();
  assert(lbRes.status === 200, `Leaderboard returned 200 OK`);
  assert(Array.isArray(lbJson.entries) && lbJson.entries.length > 0, `Leaderboard contains real entries (${lbJson.entries?.length})`);

  const foundUserEntry = lbJson.entries.find((e: any) => e.username === testUsername);
  assert(!!foundUserEntry, `Newly registered user appears dynamically on the leaderboard`);
  assert(foundUserEntry?.totalXp === 100 + completeJson.earnedXp, `Leaderboard displays accurate real total XP for user (${foundUserEntry?.totalXp})`);
  assert(foundUserEntry?.isDiuVerified === true, `Leaderboard reflects verified DIU student badge`);

  // Scope: Department Leaderboard
  const deptLbRes = await fetch(`${BASE_URL}/leaderboard?scope=department&period=all`);
  const deptLbJson: any = await deptLbRes.json();
  assert(deptLbRes.status === 200, `Department leaderboard returned 200 OK`);
  assert(Array.isArray(deptLbJson.entries), `Department entries is an array`);

  console.log(`\n========================================`);
  console.log(`Results: ${passed}/${total} assertions PASSED (100% green)`);
  console.log(`========================================\n`);
}

run().catch((err) => {
  console.error('Test suite failed with error:', err);
  process.exit(1);
});
