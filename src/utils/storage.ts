export interface EmergencyPlanData {
  primaryContactName: string;
  primaryContactPhone: string;
  emergencyMeetingLocation: string;
  medicalNotes: string;
  lastUpdated?: string;
}

const STORAGE_KEYS = {
  QUIZ_BEST_SCORE: 'lifeline_quiz_best_score',
  QUIZ_LAST_SCORE: 'lifeline_quiz_last_score',
  QUIZ_ATTEMPTS: 'lifeline_quiz_attempts',
  CHALLENGE_PROGRESS: 'lifeline_challenge_progress',
  MISSION_PROGRESS: 'lifeline_mission_progress',
  EMERGENCY_PLAN: 'lifeline_emergency_plan',
  EMERGENCY_KIT: 'lifeline_emergency_kit_checks',
  FIRST_AID_CHECKLIST: 'lifeline_firstaid_checklist',
  REFLECTION_MOOD: 'lifeline_reflection_mood',
};

// Safe JSON parser
function safeGet<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) return defaultValue;
    return JSON.parse(item) as T;
  } catch (err) {
    console.warn(`Error reading localStorage key "${key}":`, err);
    return defaultValue;
  }
}

function safeSet<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`Error writing localStorage key "${key}":`, err);
    return false;
  }
}

// Storage API
export const storageService = {
  // Quiz
  getQuizStats: () => ({
    bestScore: safeGet<number>(STORAGE_KEYS.QUIZ_BEST_SCORE, 0),
    lastScore: safeGet<number>(STORAGE_KEYS.QUIZ_LAST_SCORE, 0),
    attempts: safeGet<number>(STORAGE_KEYS.QUIZ_ATTEMPTS, 0),
  }),
  saveQuizResult: (score: number) => {
    const current = storageService.getQuizStats();
    const newBest = Math.max(current.bestScore, score);
    const newAttempts = current.attempts + 1;
    safeSet(STORAGE_KEYS.QUIZ_LAST_SCORE, score);
    safeSet(STORAGE_KEYS.QUIZ_BEST_SCORE, newBest);
    safeSet(STORAGE_KEYS.QUIZ_ATTEMPTS, newAttempts);
    return { bestScore: newBest, lastScore: score, attempts: newAttempts };
  },
  resetQuizStats: () => {
    safeSet(STORAGE_KEYS.QUIZ_BEST_SCORE, 0);
    safeSet(STORAGE_KEYS.QUIZ_LAST_SCORE, 0);
    safeSet(STORAGE_KEYS.QUIZ_ATTEMPTS, 0);
  },

  // Challenge (array of completed task IDs)
  getCompletedChallengeTasks: (): string[] => {
    return safeGet<string[]>(STORAGE_KEYS.CHALLENGE_PROGRESS, []);
  },
  toggleChallengeTask: (taskId: string): string[] => {
    const current = storageService.getCompletedChallengeTasks();
    const exists = current.includes(taskId);
    const updated = exists ? current.filter(id => id !== taskId) : [...current, taskId];
    safeSet(STORAGE_KEYS.CHALLENGE_PROGRESS, updated);
    return updated;
  },
  resetChallengeProgress: () => {
    safeSet(STORAGE_KEYS.CHALLENGE_PROGRESS, []);
  },

  // Missions (array of completed mission IDs)
  getCompletedMissions: (): string[] => {
    return safeGet<string[]>(STORAGE_KEYS.MISSION_PROGRESS, []);
  },
  markMissionCompleted: (missionId: string): string[] => {
    const current = storageService.getCompletedMissions();
    if (!current.includes(missionId)) {
      const updated = [...current, missionId];
      safeSet(STORAGE_KEYS.MISSION_PROGRESS, updated);
      return updated;
    }
    return current;
  },
  resetMissionProgress: () => {
    safeSet(STORAGE_KEYS.MISSION_PROGRESS, []);
  },

  // Emergency Plan (local only)
  getEmergencyPlan: (): EmergencyPlanData => {
    return safeGet<EmergencyPlanData>(STORAGE_KEYS.EMERGENCY_PLAN, {
      primaryContactName: '',
      primaryContactPhone: '',
      emergencyMeetingLocation: '',
      medicalNotes: '',
    });
  },
  saveEmergencyPlan: (data: EmergencyPlanData) => {
    return safeSet(STORAGE_KEYS.EMERGENCY_PLAN, {
      ...data,
      lastUpdated: new Date().toLocaleDateString(),
    });
  },
  clearEmergencyPlan: () => {
    localStorage.removeItem(STORAGE_KEYS.EMERGENCY_PLAN);
  },

  // Emergency Kit Checks
  getEmergencyKitChecked: (): string[] => {
    return safeGet<string[]>(STORAGE_KEYS.EMERGENCY_KIT, []);
  },
  toggleEmergencyKitItem: (itemId: string): string[] => {
    const current = storageService.getEmergencyKitChecked();
    const updated = current.includes(itemId)
      ? current.filter(id => id !== itemId)
      : [...current, itemId];
    safeSet(STORAGE_KEYS.EMERGENCY_KIT, updated);
    return updated;
  },
  resetEmergencyKit: () => {
    safeSet(STORAGE_KEYS.EMERGENCY_KIT, []);
  },

  // First Aid Checklist
  getFirstAidChecked: (): string[] => {
    return safeGet<string[]>(STORAGE_KEYS.FIRST_AID_CHECKLIST, []);
  },
  toggleFirstAidItem: (itemId: string): string[] => {
    const current = storageService.getFirstAidChecked();
    const updated = current.includes(itemId)
      ? current.filter(id => id !== itemId)
      : [...current, itemId];
    safeSet(STORAGE_KEYS.FIRST_AID_CHECKLIST, updated);
    return updated;
  },
  resetFirstAidChecklist: () => {
    safeSet(STORAGE_KEYS.FIRST_AID_CHECKLIST, []);
  },

  // Mental Health Reflection
  getReflectionMood: (): string | null => {
    return safeGet<string | null>(STORAGE_KEYS.REFLECTION_MOOD, null);
  },
  saveReflectionMood: (mood: string) => {
    safeSet(STORAGE_KEYS.REFLECTION_MOOD, mood);
  },
  clearReflectionMood: () => {
    localStorage.removeItem(STORAGE_KEYS.REFLECTION_MOOD);
  }
};
