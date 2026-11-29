import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  CheckCircle2,
  Square,
  CheckSquare,
  RotateCcw,
  Sparkles,
  Trophy,
  ArrowRight,
  HeartHandshake,
  Lightbulb
} from 'lucide-react';
import { CHALLENGE_TASKS } from '../data/challengeTasks';
import { storageService } from '../utils/storage';
import { Button } from '../components/common/Button';

export const ChallengePage: React.FC = () => {
  const [completedTasks, setCompletedTasks] = useState<string[]>(() =>
    storageService.getCompletedChallengeTasks()
  );

  const handleToggleTask = (taskId: string) => {
    const updated = storageService.toggleChallengeTask(taskId);
    setCompletedTasks(updated);
  };

  const handleResetChallenge = () => {
    storageService.resetChallengeProgress();
    setCompletedTasks([]);
  };

  const isCompletedAll = completedTasks.length === CHALLENGE_TASKS.length;

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HERO */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-primaryTeal px-3 py-1 rounded-full bg-softMint">
            7-DAY GOOD DEEDS SPRINT
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-forest tracking-tight mt-4">
            Seven days. Seven small acts.
          </h1>
          <p className="text-base sm:text-lg text-ink/80 mt-2 leading-relaxed">
            Make kindness a habit. Complete one simple action each day and discover how consistent small acts create a safer, more caring community. Self-paced and non-judgmental.
          </p>
        </div>

        {/* PROGRESS CARD */}
        <div className="p-6 sm:p-8 rounded-3xl bg-warmCream border border-borderLight shadow-sm mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-primaryTeal">
                Your Community Habit
              </span>
              <h3 className="font-display font-bold text-xl text-forest mt-0.5">
                {completedTasks.length} of {CHALLENGE_TASKS.length} Acts Completed
              </h3>
            </div>
            {completedTasks.length > 0 && (
              <button
                onClick={handleResetChallenge}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-mutedText hover:text-rose-600 transition-colors self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Challenge
              </button>
            )}
          </div>

          <div className="w-full h-3 rounded-full bg-borderLight overflow-hidden">
            <div
              className="h-full bg-primaryTeal transition-all duration-300 rounded-full"
              style={{ width: `${(completedTasks.length / CHALLENGE_TASKS.length) * 100}%` }}
            />
          </div>

          <p className="text-xs text-mutedText mt-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-brightTeal shrink-0" />
            Take this at your own pace. There is no penalty for taking more time.
          </p>
        </div>

        {/* 7 DAYS TASK LIST */}
        <div className="space-y-6 mb-14">
          {CHALLENGE_TASKS.map(task => {
            const isCompleted = completedTasks.includes(task.id);
            return (
              <div
                key={task.id}
                className={`p-6 sm:p-7 rounded-3xl border transition-all ${
                  isCompleted
                    ? 'bg-softMint/50 border-brightTeal/40 shadow-sm'
                    : 'bg-white border-borderLight shadow-sm hover:border-primaryTeal/30'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <button
                      onClick={() => handleToggleTask(task.id)}
                      className="mt-1 text-primaryTeal hover:scale-105 transition-transform focus:outline-none"
                      aria-label={`Mark Day ${task.day} as ${isCompleted ? 'incomplete' : 'completed'}`}
                    >
                      {isCompleted ? (
                        <CheckSquare className="w-6 h-6 text-primaryTeal" />
                      ) : (
                        <Square className="w-6 h-6 text-mutedText hover:text-forest" />
                      )}
                    </button>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold uppercase tracking-wider text-primaryTeal px-2.5 py-0.5 rounded-md bg-warmCream border border-borderLight">
                          Day 0{task.day}
                        </span>
                        <span className="text-xs font-semibold text-forest-light italic">
                          Badge: {task.badge}
                        </span>
                      </div>

                      <h3 className={`font-display font-bold text-xl ${isCompleted ? 'text-forest line-through opacity-85' : 'text-forest'}`}>
                        {task.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-ink/85 leading-relaxed font-medium">
                        {task.task}
                      </p>

                      <p className="text-xs text-mutedText leading-relaxed">
                        {task.description}
                      </p>

                      {/* Suggestions list */}
                      <div className="pt-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-forest block mb-1.5 flex items-center gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Suggested Actions:
                        </span>
                        <ul className="space-y-1 pl-4 text-xs text-ink/75 list-disc">
                          {task.suggestions.map((sug, sIdx) => (
                            <li key={sIdx} className="leading-relaxed">{sug}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Reflection prompt */}
                      <div className="mt-3 p-3 rounded-xl bg-warmCream/80 border border-borderLight text-xs text-forest/90 italic">
                        <strong>Daily Reflection:</strong> “{task.reflectionPrompt}”
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleTask(task.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 self-start ${
                      isCompleted
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        : 'bg-forest hover:bg-forest-light text-white'
                    }`}
                  >
                    {isCompleted ? 'Completed ✓' : 'Mark Done'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* COMPLETION SCREEN (when 7/7 acts are done) */}
        {isCompletedAll && (
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-forest via-forest-light to-primaryTeal text-white text-center space-y-5 shadow-lg animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-brightTeal text-forest mx-auto flex items-center justify-center font-bold">
              <Trophy className="w-8 h-8 fill-forest" />
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Seven Small Acts. One Meaningful Journey.
            </h2>
            <p className="text-xs sm:text-sm text-warmCream/90 max-w-lg mx-auto leading-relaxed">
              You made deliberate space for kindness, learning, and community care over the past week. Remember that meaningful change begins with consistent small actions.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <Button
                variant="secondary"
                onClick={handleResetChallenge}
                icon={<RotateCcw className="w-4 h-4" />}
                className="text-forest bg-warmCream"
              >
                Start Again
              </Button>
              <Link to="/missions">
                <Button
                  variant="primary"
                  className="bg-brightTeal hover:bg-brightTeal/90 text-forest font-bold"
                >
                  Explore Missions
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
