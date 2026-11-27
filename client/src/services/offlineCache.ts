/**
 * DIU QUEST - Offline Clue & Mission Cache Service
 * Provides client-side resilience for intermittent campus connectivity.
 * Caches active mission clues, trivia, hints, and step prompts in localStorage.
 */

const MISSION_CACHE_PREFIX = 'diu_quest_mission_';
const ALL_MISSIONS_KEY = 'diu_quest_all_missions';
const QUEUED_SYNCS_KEY = 'diu_quest_queued_syncs';

export interface CachedMissionData {
  mission: any;
  steps: any[];
  cachedAt: string;
}

export interface QueuedSyncAction {
  id: string;
  action: 'submit_step' | 'complete_mission';
  payload: any;
  timestamp: string;
}

export const offlineCache = {
  /**
   * Save mission details and clue steps to local cache
   */
  cacheMission(missionId: string, missionData: any, steps: any[]): void {
    try {
      const data: CachedMissionData = {
        mission: missionData,
        steps: steps || [],
        cachedAt: new Date().toISOString(),
      };
      localStorage.setItem(`${MISSION_CACHE_PREFIX}${missionId}`, JSON.stringify(data));
    } catch (err) {
      console.warn('[offlineCache] Failed to cache mission to localStorage:', err);
    }
  },

  /**
   * Retrieve cached mission and clue steps
   */
  getCachedMission(missionId: string): CachedMissionData | null {
    try {
      const raw = localStorage.getItem(`${MISSION_CACHE_PREFIX}${missionId}`);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (err) {
      console.warn('[offlineCache] Error reading cached mission:', err);
      return null;
    }
  },

  /**
   * Cache all available missions list for offline browsing
   */
  cacheAllMissions(missions: any[]): void {
    try {
      localStorage.setItem(ALL_MISSIONS_KEY, JSON.stringify({
        missions,
        cachedAt: new Date().toISOString(),
      }));
    } catch (err) {
      console.warn('[offlineCache] Failed to cache mission list:', err);
    }
  },

  /**
   * Retrieve cached mission list
   */
  getCachedAllMissions(): any[] | null {
    try {
      const raw = localStorage.getItem(ALL_MISSIONS_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed.missions || null;
    } catch (err) {
      console.warn('[offlineCache] Error reading cached mission list:', err);
      return null;
    }
  },

  /**
   * Queue offline completion or step submission to be synced when connected
   */
  queueSyncAction(action: 'submit_step' | 'complete_mission', payload: any): void {
    try {
      const existing = this.getQueuedSyncs();
      existing.push({
        id: `sync_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        action,
        payload,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem(QUEUED_SYNCS_KEY, JSON.stringify(existing));
    } catch (err) {
      console.warn('[offlineCache] Failed to queue sync action:', err);
    }
  },

  /**
   * Get all queued actions
   */
  getQueuedSyncs(): QueuedSyncAction[] {
    try {
      const raw = localStorage.getItem(QUEUED_SYNCS_KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch {
      return [];
    }
  },

  /**
   * Clear queued sync actions after successful online sync
   */
  clearQueuedSyncs(): void {
    try {
      localStorage.removeItem(QUEUED_SYNCS_KEY);
    } catch (err) {
      console.warn('[offlineCache] Failed to clear queued syncs:', err);
    }
  },

  /**
   * Check if client is currently in offline state
   */
  isOffline(): boolean {
    return typeof navigator !== 'undefined' && !navigator.onLine;
  },
};
