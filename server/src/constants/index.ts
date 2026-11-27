// DIU QUEST v2.0 Progression & Leveling Rules (PRD Section 4.3)

// Formula: Cumulative XP required to reach Level L: XP(L) = round(100 * L^1.5)
export function getRequiredXP(level: number): number {
  if (level <= 1) return 0;
  return Math.round(100 * Math.pow(level, 1.5));
}

// Compute player level from total cumulative XP
export function calculateLevelFromXP(totalXp: number): {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPct: number;
  rankTitle: 'Newcomer' | 'Pathfinder' | 'Campus Explorer' | 'Senior Scout' | 'Campus Legend';
} {
  let level = 1;
  while (totalXp >= getRequiredXP(level + 1)) {
    level++;
  }

  const currentFloor = getRequiredXP(level);
  const nextCeiling = getRequiredXP(level + 1);
  const span = Math.max(1, nextCeiling - currentFloor);
  const progressPct = Math.min(100, Math.max(0, ((totalXp - currentFloor) / span) * 100));

  let rankTitle: 'Newcomer' | 'Pathfinder' | 'Campus Explorer' | 'Senior Scout' | 'Campus Legend' = 'Newcomer';
  if (level >= 10) rankTitle = 'Campus Legend';
  else if (level >= 7) rankTitle = 'Senior Scout';
  else if (level >= 4) rankTitle = 'Campus Explorer';
  else if (level >= 2) rankTitle = 'Pathfinder';

  return {
    level,
    currentLevelXp: totalXp - currentFloor,
    nextLevelXp: nextCeiling - currentFloor,
    progressPct,
    rankTitle,
  };
}

// Get current date string in Asia/Dhaka timezone (UTC+6)
export function getDhakaDateString(date: Date = new Date()): string {
  // Asia/Dhaka is UTC+6
  const dhakaOffsetMs = 6 * 60 * 60 * 1000;
  const dhakaTime = new Date(date.getTime() + dhakaOffsetMs);
  return dhakaTime.toISOString().split('T')[0];
}

// Default constants
export const GAME_RULES = {
  MAX_CONCURRENT_ACTIVE_QUESTS: 3,
  QUIZ_MAX_ATTEMPTS: 3,
  QUIZ_COOLDOWN_MINUTES: 5,
  HINT_XP_PENALTY_PCT: 10,
  HINT_MAX_PENALTY_PCT: 30,
  DEFAULT_GEOFENCE_RADIUS_METERS: 30,
  SOFT_GPS_QR_MAX_METERS: 50,
};
