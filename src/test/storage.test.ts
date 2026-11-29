import { describe, it, expect, beforeEach } from 'vitest';
import { storageService } from '../utils/storage';

describe('LocalStorage and Storage Service Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should handle empty quiz stats with defaults', () => {
    const stats = storageService.getQuizStats();
    expect(stats.bestScore).toBe(0);
    expect(stats.lastScore).toBe(0);
    expect(stats.attempts).toBe(0);
  });

  it('should record quiz results and update best score correctly', () => {
    storageService.saveQuizResult(7);
    let stats = storageService.getQuizStats();
    expect(stats.lastScore).toBe(7);
    expect(stats.bestScore).toBe(7);
    expect(stats.attempts).toBe(1);

    storageService.saveQuizResult(5);
    stats = storageService.getQuizStats();
    expect(stats.lastScore).toBe(5);
    expect(stats.bestScore).toBe(7);
    expect(stats.attempts).toBe(2);

    storageService.saveQuizResult(9);
    stats = storageService.getQuizStats();
    expect(stats.lastScore).toBe(9);
    expect(stats.bestScore).toBe(9);
    expect(stats.attempts).toBe(3);

    storageService.resetQuizStats();
    stats = storageService.getQuizStats();
    expect(stats.bestScore).toBe(0);
    expect(stats.lastScore).toBe(0);
    expect(stats.attempts).toBe(0);
  });

  it('should toggle challenge tasks and persist them correctly', () => {
    expect(storageService.getCompletedChallengeTasks()).toEqual([]);

    storageService.toggleChallengeTask('day-1');
    expect(storageService.getCompletedChallengeTasks()).toEqual(['day-1']);

    storageService.toggleChallengeTask('day-2');
    expect(storageService.getCompletedChallengeTasks()).toEqual(['day-1', 'day-2']);

    storageService.toggleChallengeTask('day-1');
    expect(storageService.getCompletedChallengeTasks()).toEqual(['day-2']);

    storageService.resetChallengeProgress();
    expect(storageService.getCompletedChallengeTasks()).toEqual([]);
  });

  it('should track completed missions monotonically', () => {
    expect(storageService.getCompletedMissions()).toEqual([]);

    storageService.markMissionCompleted('mission-1');
    expect(storageService.getCompletedMissions()).toEqual(['mission-1']);

    // Duplicate call shouldn't duplicate
    storageService.markMissionCompleted('mission-1');
    expect(storageService.getCompletedMissions()).toEqual(['mission-1']);

    storageService.markMissionCompleted('mission-2');
    expect(storageService.getCompletedMissions()).toEqual(['mission-1', 'mission-2']);

    storageService.resetMissionProgress();
    expect(storageService.getCompletedMissions()).toEqual([]);
  });

  it('should store and clear emergency plans safely', () => {
    const defaultPlan = storageService.getEmergencyPlan();
    expect(defaultPlan.primaryContactName).toBe('');

    storageService.saveEmergencyPlan({
      primaryContactName: 'John Doe',
      primaryContactPhone: '9876543210',
      emergencyMeetingLocation: 'Campus Quad',
      medicalNotes: 'Asthma'
    });

    const savedPlan = storageService.getEmergencyPlan();
    expect(savedPlan.primaryContactName).toBe('John Doe');
    expect(savedPlan.primaryContactPhone).toBe('9876543210');
    expect(savedPlan.emergencyMeetingLocation).toBe('Campus Quad');
    expect(savedPlan.lastUpdated).toBeDefined();

    storageService.clearEmergencyPlan();
    expect(storageService.getEmergencyPlan().primaryContactName).toBe('');
  });

  it('should handle corrupted JSON in localStorage gracefully without throwing', () => {
    localStorage.setItem('lifeline_quiz_best_score', 'INVALID_JSON_CORRUPT');
    localStorage.setItem('lifeline_challenge_progress', '{notAnArray');
    localStorage.setItem('lifeline_emergency_plan', 'null');

    expect(() => storageService.getQuizStats()).not.toThrow();
    expect(storageService.getQuizStats().bestScore).toBe(0);

    expect(() => storageService.getCompletedChallengeTasks()).not.toThrow();
    expect(storageService.getCompletedChallengeTasks()).toEqual([]);

    expect(() => storageService.getEmergencyPlan()).not.toThrow();
  });
});
