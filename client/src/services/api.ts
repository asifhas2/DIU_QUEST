import { auth } from '@/lib/firebase';

const PRODUCTION_API_URL = 'https://diu-quest.onrender.com/api';

function resolveApiBaseUrl(): string {
  const envUrl = (import.meta.env.VITE_API_URL || '').trim();
  const isLocalHost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname.startsWith('192.168.'));

  // On deployed origins (e.g. Vercel), never fall back to localhost
  if (typeof window !== 'undefined' && !isLocalHost) {
    if (envUrl && !envUrl.includes('localhost') && !envUrl.includes('127.0.0.1')) {
      return envUrl.replace(/\/+$/, '');
    }
    return PRODUCTION_API_URL;
  }

  return (envUrl || 'http://localhost:5000/api').replace(/\/+$/, '');
}

const API_BASE_URL = resolveApiBaseUrl();

export type DemoRole = 'student' | 'judge' | 'admin' | 'campus_admin' | 'super_admin' | 'superadmin';

let demoRoleOverride: DemoRole | null = null;

export function setDemoRole(role: DemoRole | null) {
  demoRoleOverride = role;
  if (role) {
    localStorage.setItem('diu_demo_role', role);
  } else {
    localStorage.removeItem('diu_demo_role');
  }
}

export function getDemoRole(): DemoRole {
  if (demoRoleOverride) return demoRoleOverride;
  const stored = typeof window !== 'undefined' ? (localStorage.getItem('diu_demo_role') as DemoRole | null) : null;
  if (stored && ['admin', 'campus_admin', 'super_admin', 'superadmin', 'student'].includes(stored)) {
    return stored;
  }
  return 'super_admin'; // Default demo privilege
}

async function getAuthHeader(): Promise<HeadersInit> {
  const currentUser = auth.currentUser;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  const localToken = typeof window !== 'undefined' ? localStorage.getItem('diu_auth_token') : null;
  if (localToken) {
    headers['Authorization'] = `Bearer ${localToken}`;
    return headers;
  }

  if (currentUser) {
    const token = await currentUser.getIdToken();
    headers['Authorization'] = `Bearer ${token}`;
  } else {
    // When in Demo Simulation mode, pass the demo role token
    const demoRole = getDemoRole();
    headers['Authorization'] = `Bearer demo-token-${demoRole}`;
  }

  return headers;
}

export const apiClient = {
  setDemoRole,
  getDemoRole,

  getAuthToken(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem('diu_auth_token') : null;
  },

  isAuthenticated(): boolean {
    return !!(this.getAuthToken() || auth.currentUser);
  },

  async register(data: {
    username: string;
    email: string;
    password: string;
    department?: string;
    batch?: string;
    entryMode?: string;
    selectedDepartmentId?: string;
  }) {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Failed to register account');
    }
    if (json.token) {
      localStorage.setItem('diu_auth_token', json.token);
    }
    return json;
  },

  async login(data: { identifier: string; password: string }) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Failed to log in');
    }
    if (json.token) {
      localStorage.setItem('diu_auth_token', json.token);
    }
    return json;
  },

  logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('diu_auth_token');
      localStorage.removeItem('diu_demo_role');
    }
  },
  async getHealth() {
    const res = await fetch(`${API_BASE_URL}/health`);
    if (!res.ok) throw new Error('Health check failed');
    return res.json();
  },

  async getCampuses() {
    const res = await fetch(`${API_BASE_URL}/campuses`);
    if (!res.ok) throw new Error('Failed to fetch campuses');
    return res.json();
  },

  async syncUser(data: {
    username?: string;
    department?: string;
    batch?: string;
    primaryCampusId?: string;
    avatarId?: string;
  }) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/auth/sync`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to sync user');
    }
    return res.json();
  },

  async getMe() {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/me`, { headers });
    if (!res.ok) throw new Error('Failed to fetch profile');
    return res.json();
  },

  async getMyProfile() {
    return this.getMe();
  },

  async updateMe(data: any) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/me`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to update profile');
    }
    return res.json();
  },

  async deleteMe() {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/me`, {
      method: 'DELETE',
      headers,
    });
    if (!res.ok) throw new Error('Failed to delete account');
    return res.json();
  },

  async getLocations(campusId: string = 'campus_diu_smart_city') {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/locations?campusId=${encodeURIComponent(campusId)}`, {
      headers,
    });
    if (!res.ok) throw new Error('Failed to fetch locations');
    return res.json();
  },

  async getLocationById(id: string) {
    const res = await fetch(`${API_BASE_URL}/locations/${encodeURIComponent(id)}`);
    if (!res.ok) throw new Error('Failed to fetch location detail');
    return res.json();
  },

  async submitReport(data: {
    targetType: 'location' | 'mission' | 'qr_checkpoint' | 'safety';
    targetId: string;
    category: string;
    description: string;
    campusId: string;
  }) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/reports`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to submit report');
    }
    return res.json();
  },

  async getMissions(campusId: string = 'campus_diu_smart_city', category?: string) {
    const headers = await getAuthHeader();
    const url = new URL(`${API_BASE_URL}/missions`);
    url.searchParams.set('campusId', campusId);
    if (category && category !== 'all') url.searchParams.set('category', category);
    const res = await fetch(url.toString(), { headers });
    if (!res.ok) throw new Error('Failed to fetch missions');
    return res.json();
  },

  async getMissionById(id: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/missions/${encodeURIComponent(id)}`, { headers });
    if (!res.ok) throw new Error('Failed to fetch mission');
    return res.json();
  },

  async startMission(id: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/missions/${encodeURIComponent(id)}/start`, {
      method: 'POST',
      headers,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to start quest');
    }
    return res.json();
  },

  async pauseMission(id: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/missions/${encodeURIComponent(id)}/pause`, {
      method: 'POST',
      headers,
    });
    if (!res.ok) throw new Error('Failed to pause quest');
    return res.json();
  },

  async abandonMission(id: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/missions/${encodeURIComponent(id)}/abandon`, {
      method: 'POST',
      headers,
    });
    if (!res.ok) throw new Error('Failed to abandon quest');
    return res.json();
  },

  async submitStep(id: string, stepId: string, answer?: string) {
    const headers = await getAuthHeader();
    const res = await fetch(
      `${API_BASE_URL}/missions/${encodeURIComponent(id)}/steps/${encodeURIComponent(stepId)}/submit`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({ answer }),
      }
    );
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to submit step answer');
    }
    return data;
  },

  async unlockHint(id: string, stepId: string) {
    const headers = await getAuthHeader();
    const res = await fetch(
      `${API_BASE_URL}/missions/${encodeURIComponent(id)}/steps/${encodeURIComponent(stepId)}/hint`,
      {
        method: 'POST',
        headers,
      }
    );
    if (!res.ok) throw new Error('Failed to unlock hint');
    return res.json();
  },

  async completeMission(id: string, qrVerified?: boolean) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/missions/${encodeURIComponent(id)}/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ qrVerified }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to complete quest');
    }
    return data;
  },

  async getMyRoadmap(campusId: string = 'campus_diu_smart_city') {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/me/roadmap?campusId=${encodeURIComponent(campusId)}`, {
      headers,
    });
    if (!res.ok) throw new Error('Failed to fetch roadmap state');
    return res.json();
  },

  async getMyDiscoveries(campusId: string = 'campus_diu_smart_city') {
    const headers = await getAuthHeader();
    const res = await fetch(
      `${API_BASE_URL}/me/discoveries?campusId=${encodeURIComponent(campusId)}`,
      { headers }
    );
    if (!res.ok) throw new Error('Failed to fetch discoveries');
    return res.json();
  },

  async getMyRewards() {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/me/rewards`, { headers });
    if (!res.ok) throw new Error('Failed to fetch rewards ledger');
    return res.json();
  },

  async getLeaderboard(
    campusId: string = 'campus_diu_smart_city',
    scope: string = 'individual',
    period: string = 'weekly'
  ) {
    const headers = await getAuthHeader();
    const url = new URL(`${API_BASE_URL}/leaderboard`);
    url.searchParams.set('campusId', campusId);
    url.searchParams.set('scope', scope);
    url.searchParams.set('period', period);
    const res = await fetch(url.toString(), { headers });
    if (!res.ok) throw new Error('Failed to fetch leaderboard');
    return res.json();
  },

  // -------------------------------------------------------------
  // Milestone 7: Admin Experience & RBAC API Methods
  // -------------------------------------------------------------
  async getAdminAnalytics(campusId: string = 'campus_diu_smart_city') {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/analytics?campusId=${encodeURIComponent(campusId)}`, { headers });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to fetch admin analytics');
    }
    return res.json();
  },

  async getAdminLocations(campusId: string = 'campus_diu_smart_city') {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/locations?campusId=${encodeURIComponent(campusId)}`, { headers });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to fetch admin locations');
    }
    return res.json();
  },

  async createAdminLocation(data: any) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/locations`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to create location');
    }
    return res.json();
  },

  async updateAdminLocation(id: string, data: any) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/locations/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to update location');
    }
    return res.json();
  },

  async archiveAdminLocation(id: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/locations/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to archive location');
    }
    return res.json();
  },

  async getAdminMissions(campusId: string = 'campus_diu_smart_city') {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/missions?campusId=${encodeURIComponent(campusId)}`, { headers });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to fetch admin missions');
    }
    return res.json();
  },

  async createAdminMission(data: any) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/missions`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to create mission');
    }
    return res.json();
  },

  async updateAdminMission(id: string, data: any) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/missions/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to update mission');
    }
    return res.json();
  },

  async archiveAdminMission(id: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/missions/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to archive mission');
    }
    return res.json();
  },

  async getAdminRoadmap(campusId: string = 'campus_diu_smart_city') {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/roadmap?campusId=${encodeURIComponent(campusId)}`, { headers });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to fetch admin roadmap');
    }
    return res.json();
  },

  async updateAdminRoadmap(campusId: string, nodes: any[]) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/roadmap`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ campusId, nodes }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to update admin roadmap');
    }
    return res.json();
  },

  async getAdminCheckpoints(campusId: string = 'campus_diu_smart_city') {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/checkpoints?campusId=${encodeURIComponent(campusId)}`, { headers });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to fetch checkpoints');
    }
    return res.json();
  },

  async createAdminCheckpoint(data: any) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/checkpoints`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to create checkpoint');
    }
    return res.json();
  },

  async rotateAdminCheckpoint(id: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/checkpoints/${encodeURIComponent(id)}/rotate`, {
      method: 'POST',
      headers,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to rotate checkpoint');
    }
    return res.json();
  },

  async revokeAdminCheckpoint(id: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/checkpoints/${encodeURIComponent(id)}/revoke`, {
      method: 'POST',
      headers,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to revoke checkpoint');
    }
    return res.json();
  },

  async getAdminReports(campusId: string = 'campus_diu_smart_city') {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/reports?campusId=${encodeURIComponent(campusId)}`, { headers });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to fetch reports');
    }
    return res.json();
  },

  async resolveAdminReport(id: string, status: 'resolved' | 'dismissed') {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/reports/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to resolve report');
    }
    return res.json();
  },

  async getAdminUsers(search: string = '') {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/users?search=${encodeURIComponent(search)}`, { headers });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to fetch users');
    }
    return res.json();
  },

  async updateUserRole(id: string, role: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/users/${encodeURIComponent(id)}/role`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ role }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to update user role');
    }
    return res.json();
  },

  async getAuditLogs(campusId: string = '') {
    const headers = await getAuthHeader();
    const url = campusId
      ? `${API_BASE_URL}/admin/audit-logs?campusId=${encodeURIComponent(campusId)}`
      : `${API_BASE_URL}/admin/audit-logs`;
    const res = await fetch(url, { headers });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to fetch audit logs');
    }
    return res.json();
  },

  // ==========================================
  // DIU QUEST v3.0 Master API Client Methods
  // ==========================================

  async getWorldLevels() {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/world/levels`, { headers });
    if (!res.ok) throw new Error('Failed to fetch world levels');
    return res.json();
  },

  async getWorldLevelById(id: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/world/levels/${encodeURIComponent(id)}`, { headers });
    if (!res.ok) throw new Error('Failed to fetch world level');
    return res.json();
  },

  async completeWorldNode(id: string, answers?: Record<string, string>) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/world/nodes/${encodeURIComponent(id)}/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ answers }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Failed to complete world node');
    }
    return json;
  },

  async setEntryMode(data: { entryMode: 'mode_a_fresher' | 'mode_b_running'; currentYear?: number; selectedDepartmentId?: string }) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/onboarding/entry-mode`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Failed to set entry mode');
    }
    return json;
  },

  async getMatchmakerRecommendation(answers: Record<string, string>) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/matchmaker/recommend`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ answers }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Failed to get matchmaker recommendation');
    }
    return json;
  },

  async getDepartments() {
    const res = await fetch(`${API_BASE_URL}/departments`);
    if (!res.ok) throw new Error('Failed to fetch departments');
    return res.json();
  },

  async getClubs(category?: string) {
    const url = category
      ? `${API_BASE_URL}/clubs?category=${encodeURIComponent(category)}`
      : `${API_BASE_URL}/clubs`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch clubs');
    return res.json();
  },

  async getSkills(departmentId?: string, year?: number) {
    const headers = await getAuthHeader();
    const params = new URLSearchParams();
    if (departmentId) params.append('departmentId', departmentId);
    if (year) params.append('year', String(year));
    const url = `${API_BASE_URL}/skills?${params.toString()}`;
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error('Failed to fetch skills');
    return res.json();
  },

  async completeSkillNode(id: string, submission?: { submissionType?: string; content?: string }) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/skills/${encodeURIComponent(id)}/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify(submission || {}),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Failed to complete skill node');
    }
    return json;
  },

  async getCareerTracks(departmentId?: string) {
    const url = departmentId
      ? `${API_BASE_URL}/careers?departmentId=${encodeURIComponent(departmentId)}`
      : `${API_BASE_URL}/careers`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch career tracks');
    return res.json();
  },

  async selectCareerTrack(trackId: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/careers/${encodeURIComponent(trackId)}/select`, {
      method: 'POST',
      headers,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Failed to select career track');
    }
    return json;
  },

  async getMyActionPlan() {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/me/action-plan`, { headers });
    if (!res.ok) throw new Error('Failed to fetch action plan');
    return res.json();
  },

  async getBackpackGuides(category?: string) {
    const headers = await getAuthHeader();
    const url = category
      ? `${API_BASE_URL}/backpack?category=${encodeURIComponent(category)}`
      : `${API_BASE_URL}/backpack`;
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error('Failed to fetch backpack guides');
    return res.json();
  },

  async getMySavedNotes() {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/backpack/saved-notes`, { headers });
    if (!res.ok) throw new Error('Failed to fetch saved notes');
    return res.json();
  },

  async toggleBookmark(cardId: string) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/me/bookmarks`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ cardId }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Failed to toggle bookmark');
    }
    return json;
  },

  // Milestone 8: QR Checkpoint Verification & Proximity Engine
  async verifyCheckpoint(data: {
    token: string;
    userLat?: number;
    userLng?: number;
    campusId?: string;
    isDemoSimulation?: boolean;
    accessibleFallback?: boolean;
  }) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/checkpoints/verify`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Checkpoint verification failed');
    }
    return json;
  },

  async verifyLocationProximity(locationId: string, data: {
    userLat?: number;
    userLng?: number;
    accessibleFallback?: boolean;
    isDemoSimulation?: boolean;
  }) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/locations/${encodeURIComponent(locationId)}/verify-proximity`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Location proximity verification failed');
    }
    return json;
  },

  // -------------------------------------------------------------
  // Step 7: Streamlined Admin CMS & Judge Quick-Jump Methods
  // -------------------------------------------------------------
  async getAdminWorldLevels() {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/content/levels`, { headers });
    if (!res.ok) throw new Error('Failed to fetch world levels');
    return res.json();
  },

  async updateAdminWorldLevel(id: string, data: any) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/content/levels/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update world level');
    return res.json();
  },

  async updateOverviewCardVerification(
    levelId: string,
    cardId: string,
    data: { verificationStatus?: string; sourceUrl?: string }
  ) {
    const headers = await getAuthHeader();
    const res = await fetch(
      `${API_BASE_URL}/admin/content/levels/${encodeURIComponent(levelId)}/cards/${encodeURIComponent(cardId)}/verify`,
      {
        method: 'PUT',
        headers,
        body: JSON.stringify(data),
      }
    );
    if (!res.ok) throw new Error('Failed to update card verification');
    return res.json();
  },

  async getAdminDepartments() {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/departments`, { headers });
    if (!res.ok) throw new Error('Failed to fetch departments');
    return res.json();
  },

  async updateAdminDepartment(id: string, data: any) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/departments/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update department');
    return res.json();
  },

  async getAdminClubs() {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/clubs`, { headers });
    if (!res.ok) throw new Error('Failed to fetch clubs');
    return res.json();
  },

  async updateAdminClub(id: string, data: any) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/clubs/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update club');
    return res.json();
  },

  async getAdminSkills(params?: { departmentId?: string; year?: number }) {
    const headers = await getAuthHeader();
    const searchParams = new URLSearchParams();
    if (params?.departmentId) searchParams.set('departmentId', params.departmentId);
    if (params?.year) searchParams.set('year', params.year.toString());
    const q = searchParams.toString() ? `?${searchParams.toString()}` : '';

    const res = await fetch(`${API_BASE_URL}/admin/skills${q}`, { headers });
    if (!res.ok) throw new Error('Failed to fetch skills');
    return res.json();
  },

  async updateAdminSkill(id: string, data: any) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/skills/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update skill');
    return res.json();
  },

  async getAdminCareers(departmentId?: string) {
    const headers = await getAuthHeader();
    const q = departmentId ? `?departmentId=${encodeURIComponent(departmentId)}` : '';
    const res = await fetch(`${API_BASE_URL}/admin/careers${q}`, { headers });
    if (!res.ok) throw new Error('Failed to fetch careers');
    return res.json();
  },

  async updateAdminCareer(id: string, data: any) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/careers/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update career');
    return res.json();
  },

  async executeJudgeQuickJump(data: {
    action: 'switch_mode' | 'jump_level' | 'unlock_all' | 'grant_xp' | 'reset_progress';
    targetLevelOrder?: number;
    entryMode?: 'applicant' | 'running_student' | 'mode_a_fresher' | 'mode_b_running';
    departmentId?: string;
    grantXpAmount?: number;
  }) {
    const headers = await getAuthHeader();
    const res = await fetch(`${API_BASE_URL}/admin/judge/quick-jump`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to execute judge quick jump');
    }
    return res.json();
  },
};
