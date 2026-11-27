import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatXP(xp: number): string {
  return new Intl.NumberFormat('en-US').format(xp);
}

// Formula: round(100 * L^1.5)
export function getRequiredXP(level: number): number {
  if (level <= 1) return 0;
  return Math.round(100 * Math.pow(level, 1.5));
}

// Calculate level from total XP
export function calculateLevelFromXP(totalXp: number): { level: number; currentLevelXp: number; nextLevelXp: number; progressPct: number; rankTitle: string } {
  let level = 1;
  while (totalXp >= getRequiredXP(level + 1)) {
    level++;
  }

  const currentFloor = getRequiredXP(level);
  const nextCeiling = getRequiredXP(level + 1);
  const span = Math.max(1, nextCeiling - currentFloor);
  const progressPct = Math.min(100, Math.max(0, ((totalXp - currentFloor) / span) * 100));

  let rankTitle = 'Newcomer';
  if (level >= 10) rankTitle = 'Campus Legend';
  else if (level >= 7) rankTitle = 'Senior Scout';
  else if (level >= 4) rankTitle = 'Campus Explorer';
  else if (level >= 2) rankTitle = 'Pathfinder';

  return {
    level,
    currentLevelXp: totalXp - currentFloor,
    nextLevelXp: nextCeiling - currentFloor,
    progressPct,
    rankTitle
  };
}
