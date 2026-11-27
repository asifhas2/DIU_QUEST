export type NavigationTab =
  | 'home'
  | 'world'
  | 'skills'
  | 'backpack'
  | 'journey'
  | 'profile'
  | 'leaderboard'
  | 'admin'
  | 'map'
  | 'quests';

export type UserRole = 'student' | 'judge' | 'campus_admin' | 'super_admin';

export type EntryMode = 'mode_a_fresher' | 'mode_b_running' | 'applicant' | 'running_student';

export type VirtualIdStage =
  | 'applicant_rookie'
  | 'applicant_pass'
  | 'admitted'
  | 'smart_cadet'
  | 'active_student'
  | 'dept_voyager'
  | 'department_specialist'
  | 'campus_legend';

export interface BilingualText {
  en: string;
  bn: string;
}

export interface UserProfile {
  id: string;
  authUid: string;
  email: string;
  username: string;
  avatarId: string;
  department?: string;
  batch?: string;
  isDiuVerified: boolean;
  role: UserRole;
  isDemoUser: boolean;
  entryMode?: EntryMode;
  currentYear?: number;
  selectedDepartmentId?: string;
  selectedCareerTrackId?: string;
  joinedClubIds?: string[];
  virtualIdStage?: VirtualIdStage;
  stickers?: string[];
  bookmarkedCardIds?: string[];
  preferredLang?: 'en' | 'bn';
  privacySettings: {
    showOnLeaderboard: boolean;
    useAliasOnLeaderboard: boolean;
  };
  reducedMotion: boolean;
}

export interface PlayerStats {
  userId: string;
  campusId?: string;
  totalXp: number;
  weeklyXp: number;
  level: number;
  rankTitle: 'Newcomer' | 'Pathfinder' | 'Campus Explorer' | 'Senior Scout' | 'Campus Legend';
  completedNodeCount: number;
  stickersCount: number;
  current3DNodeId: string;
  virtualIdStage?: VirtualIdStage;
  lastXpAt?: string;
  // Backward compatibility fields
  completedMissionCount?: number;
  discoveredCount?: number;
  currentRoadmapNodeId?: string;
}

export interface Campus {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  timezone: string;
  centerLat: number;
  centerLng: number;
  isPrototype: boolean;
  active: boolean;
}

export type MissionCategory = 'explore' | 'story' | 'quiz' | 'puzzle' | 'observe' | 'action';
export type MissionDifficulty = 'easy' | 'medium' | 'hard';
export type MissionStatus = 'available' | 'active' | 'completed' | 'locked';

export interface Mission {
  id: string;
  campusId: string;
  title: string;
  shortDesc: string;
  briefing: string;
  category: MissionCategory;
  chapter: string;
  locationIds: string[];
  locationName: string;
  difficulty: MissionDifficulty;
  estimatedMinutes: number;
  xpReward: number;
  badgeId?: string;
  badgeName?: string;
  prerequisites: string[];
  status: MissionStatus;
  currentStepIndex?: number;
  totalSteps?: number;
  isDemoData?: boolean;
}

export type RoadmapNodeState = 'locked' | 'available' | 'active' | 'completed' | 'expired' | 'bypassed';

export interface RoadmapNode {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  order: number;
  state: RoadmapNodeState;
  status?: RoadmapNodeState;
  missionId?: string;
  requiredMissionIds: string[];
  prerequisiteNodeIds: string[];
  position3D: [number, number, number]; // [x, y, z]
  xpReward: number;
  rewardXP?: number;
  badgeName?: string;
  titleEn?: string;
  titleBn?: string;
  slug?: string;
  nodeType?: 'sequential' | 'branching_hub' | 'sub_level' | string;
  sourceUrl?: string;
  isSubZone?: boolean;
  parentLevelId?: string;
  stickerId?: string;
  idUpgradeStage?: string;
}

export type RoadmapNodeItem = RoadmapNode & {
  status: RoadmapNodeState;
};

export interface LocationItem {
  id: string;
  campusId: string;
  name: string;
  zone: string;
  description: string;
  passportTrivia: string;
  lat: number;
  lng: number;
  geofenceRadiusM?: number;
  fogRadiusM?: number;
  isDiscovered: boolean;
  discoveredAt?: string;
  linkedQuestCount: number;
  isSafe?: boolean;
  safetyNotes?: string;
  accessibilityNotes?: string;
  isDemoData?: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  avatarId: string;
  department?: string;
  batch?: string;
  isDiuVerified: boolean;
  xp: number;
  completedQuests: number;
  isCurrentUser?: boolean;
}

// ==========================================
// DIU QUEST v3.0 Specific Types
// ==========================================

export interface WorldOverviewCard {
  cardId: string;
  headingEn: string;
  headingBn: string;
  bodyEn: string;
  bodyBn: string;
  seniorTipEn?: string;
  seniorTipBn?: string;
  bookmarkable: boolean;
}

export interface WorldQuestionOption {
  id: string;
  textEn: string;
  textBn: string;
}

export interface WorldChallengeQuestion {
  id: string;
  promptEn: string;
  promptBn: string;
  options: WorldQuestionOption[];
  correctOptionId: string;
  explanationEn: string;
  explanationBn: string;
}

export interface WorldSubLevel {
  id: string;
  order: number;
  titleEn: string;
  titleBn: string;
  overviewCards: WorldOverviewCard[];
  challengeType: 'doc_pack' | 'sequence' | 'npc_branch' | 'quiz' | 'matchmaker';
  questions: WorldChallengeQuestion[];
  rewardXp: number;
  stickerId?: string;
  sourceUrl: string;
  status?: 'locked' | 'available' | 'bypassed' | 'completed';
}

export interface WorldLevelItem {
  id: string;
  parentLevelId?: string;
  slug: string;
  order: number;
  titleEn: string;
  titleBn: string;
  nodeType: 'sequential' | 'branching_hub' | 'sub_level';
  applicableModes: ('applicant' | 'running_student')[];
  prerequisiteIds: string[];
  overviewCards: WorldOverviewCard[];
  challengeType: 'doc_pack' | 'sequence' | 'npc_branch' | 'quiz' | 'matchmaker';
  timerSeconds: null;
  questions: WorldChallengeQuestion[];
  rewardXp: number;
  stickerId?: string;
  virtualIdUpgradeTo?: VirtualIdStage;
  subLevels: WorldSubLevel[];
  sourceUrl: string;
  verificationStatus: 'verified_official';
  status: 'locked' | 'available' | 'bypassed' | 'completed';
}

export interface DepartmentItem {
  id: string;
  code: string;
  nameEn: string;
  nameBn: string;
  facultyEn: string;
  buildingEn: string;
  levelEn: string;
  verifiedLabs: {
    labId: string;
    roomNumber: string;
    nameEn: string;
    descriptionEn: string;
  }[];
  seniorWarnings: {
    titleEn: string;
    bodyEn: string;
  }[];
  sourceUrl: string;
}

export interface ClubItem {
  id: string;
  code: string;
  nameEn: string;
  nameBn: string;
  category: 'gate_a_technical' | 'gate_b_non_technical';
  parentClubId?: string;
  wings?: {
    wingId: string;
    nameEn: string;
    focusEn: string;
  }[];
  leadRoleEn: string;
  meetingDayEn: string;
  roomLocationEn: string;
  sourceUrl: string;
}

export interface SkillNodeItem {
  id: string;
  departmentId: string;
  year: number;
  branch: 'technical' | 'non_technical' | string;
  order: number;
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  portfolioGoal: string;
  linkedClubName?: string;
  microCheck: {
    prompt: string;
    options: string[];
    correctIndex: number;
  };
  xpReward: number;
  sourceUrl?: string;
  status?: 'locked' | 'available' | 'completed' | string;
}

export interface CareerTrackItem {
  _id?: string;
  id?: string;
  departmentId: string;
  slug?: string;
  title: string;
  titleEn?: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn?: string;
  roleOutlookEn?: string;
  requiredSkillIds?: string[];
  portfolioMilestones: {
    year: number;
    milestoneEn: string;
    milestoneBn: string;
  }[];
  bossScenario: {
    scenarioEn: string;
    scenarioBn: string;
    options: {
      id: string;
      textEn: string;
      textBn: string;
      isOptimal: boolean;
      feedbackEn: string;
      feedbackBn: string;
    }[];
  };
  sourceUrl?: string;
}

export interface ActionPlanData {
  generatedAt: string;
  student: {
    username: string;
    email: string;
    department: string;
    batch: string;
    currentYear: number;
    virtualIdStage: string;
    level: number;
    totalXp: number;
    rankTitle: string;
  };
  departmentDetails: {
    code?: string;
    name?: string;
    nameBn?: string;
    themeColor?: string;
    seniorWarnings?: { year: number; warningEn: string; warningBn: string }[];
  };
  skillsBreakdown: {
    totalSkills: number;
    masteredCount: number;
    years: {
      year: number;
      technical: { id: string; title: string; portfolioGoal: string; mastered: boolean }[];
      nonTechnical: { id: string; title: string; portfolioGoal: string; mastered: boolean }[];
    }[];
  };
  chosenCareerTrack: {
    title: string;
    titleBn: string;
    descriptionEn: string;
    milestones: { year: number; milestoneEn: string; milestoneBn: string }[];
  } | null;
  joinedClubs: string[];
  stickers: string[];
  verifiedOfficialSource: string;
}

export interface BackpackGuideItem {
  _id?: string;
  id?: string;
  slug: 'blc' | 'portal' | 'payment' | 'bus' | 'library' | 'cgpa_waiver' | string;
  titleEn: string;
  titleBn: string;
  category?: 'it_services' | 'academics' | 'financial' | 'campus_life' | string;
  sourceUrl: string;
  cards: {
    cardId: string;
    order?: number;
    headingEn: string;
    headingBn: string;
    bodyEn: string;
    bodyBn: string;
    officialActionUrl?: string;
    tipsEn?: string[];
    tipsBn?: string[];
    seniorTipEn?: string;
    seniorTipBn?: string;
    isBookmarked?: boolean;
  }[];
}

export interface SavedNoteItem {
  cardId: string;
  headingEn: string;
  headingBn: string;
  bodyEn: string;
  bodyBn: string;
  seniorTipEn?: string;
  seniorTipBn?: string;
  sourceTitle: string;
  sourceCategory: string;
  sourceUrl?: string;
  savedAt?: string;
}
