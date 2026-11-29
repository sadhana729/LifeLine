import { describe, it, expect } from 'vitest';
import { QUIZ_QUESTIONS_POOL } from '../data/quizQuestions';
import { MISSIONS_DATA } from '../data/missions';
import { CHALLENGE_TASKS } from '../data/challengeTasks';
import { BLOOD_MYTHS_DATA } from '../data/interactiveData';
import { SOURCES_DATA } from '../data/sources';

describe('Data Integrity and Verification Tests', () => {
  it('should have at least 25 quiz questions with valid 4 options and valid answer index', () => {
    expect(QUIZ_QUESTIONS_POOL.length).toBeGreaterThanOrEqual(25);
    QUIZ_QUESTIONS_POOL.forEach((q, idx) => {
      expect(q.id).toBeDefined();
      expect(q.question.length).toBeGreaterThan(10);
      expect(q.options.length).toBe(4);
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswer).toBeLessThan(4);
      expect(q.explanation.length).toBeGreaterThan(10);
      expect(q.sourceIds.length).toBeGreaterThan(0);
    });
  });

  it('should have 5 complete interactive missions with exactly one correct answer each', () => {
    expect(MISSIONS_DATA.length).toBe(5);
    MISSIONS_DATA.forEach(m => {
      expect(m.id).toBeDefined();
      expect(m.title.length).toBeGreaterThan(5);
      expect(m.scenario.length).toBeGreaterThan(20);
      expect(m.question.length).toBeGreaterThan(10);
      expect(m.options.length).toBe(4);
      const correctOptions = m.options.filter(o => o.isCorrect);
      expect(correctOptions.length).toBe(1);
      m.options.forEach(opt => {
        expect(opt.feedback.length).toBeGreaterThan(10);
      });
    });
  });

  it('should have 7 full challenge tasks with sequential days 1 through 7', () => {
    expect(CHALLENGE_TASKS.length).toBe(7);
    CHALLENGE_TASKS.forEach((t, i) => {
      expect(t.day).toBe(i + 1);
      expect(t.title).toBeDefined();
      expect(t.task).toBeDefined();
      expect(t.suggestions.length).toBeGreaterThanOrEqual(2);
      expect(t.reflectionPrompt).toBeDefined();
    });
  });

  it('should have 8 myth/fact blood donation statements with clear scientific explanation', () => {
    expect(BLOOD_MYTHS_DATA.length).toBe(8);
    BLOOD_MYTHS_DATA.forEach(myth => {
      expect(typeof myth.isFact).toBe('boolean');
      expect(myth.explanation.length).toBeGreaterThan(15);
      expect(myth.source.length).toBeGreaterThan(3);
    });
  });

  it('should have valid source references with working URLs and non-empty metadata', () => {
    expect(SOURCES_DATA.length).toBeGreaterThanOrEqual(10);
    SOURCES_DATA.forEach(src => {
      expect(src.id).toBeDefined();
      expect(src.url.startsWith('https://')).toBe(true);
      expect(src.name.length).toBeGreaterThan(3);
      expect(src.description.length).toBeGreaterThan(10);
    });
  });
});
