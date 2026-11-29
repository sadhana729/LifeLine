import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  ArrowRight,
  BookOpen,
  Award,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { QUIZ_QUESTIONS_POOL, QuizQuestion } from '../data/quizQuestions';
import { storageService } from '../utils/storage';
import { Button } from '../components/common/Button';

// Shuffle helper
function getRandomTenQuestions(pool: QuizQuestion[]): QuizQuestion[] {
  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 10);
}

export const QuizPage: React.FC = () => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [answersRecord, setAnswersRecord] = useState<Record<number, boolean>>({});
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);

  // Local storage stats
  const [stats, setStats] = useState(() => storageService.getQuizStats());

  // Initialize random 10 questions on mount
  useEffect(() => {
    startNewQuiz();
  }, []);

  const startNewQuiz = () => {
    const selected = getRandomTenQuestions(QUIZ_QUESTIONS_POOL);
    setQuestions(selected);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setAnswersRecord({});
    setQuizCompleted(false);
    setStats(storageService.getQuizStats());
  };

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(index);
  };

  const handleConfirmAnswer = () => {
    if (selectedAnswer === null || isAnswerSubmitted) return;
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setAnswersRecord(prev => ({ ...prev, [currentIndex]: isCorrect }));
    setIsAnswerSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
    } else {
      // Complete quiz
      const newStats = storageService.saveQuizResult(score);
      setStats(newStats);
      setQuizCompleted(true);
    }
  };

  const getResultTier = (finalScore: number) => {
    if (finalScore >= 8) {
      return {
        badge: 'Lifeline Champion',
        color: 'text-emerald-700 bg-emerald-50 border-emerald-300',
        message: 'Excellent work! You have demonstrated a strong, fact-based humanitarian awareness foundation. Continue learning and sharing verified guidance with your community.',
      };
    } else if (finalScore >= 5) {
      return {
        badge: 'Community Learner',
        color: 'text-primaryTeal bg-softMint border-brightTeal/40',
        message: 'You are building useful awareness knowledge! Keep exploring the educational modules and turn what you learn into everyday action.',
      };
    } else {
      return {
        badge: 'Awareness Explorer',
        color: 'text-amber-800 bg-amber-50 border-amber-300',
        message: 'Every learning journey begins somewhere. Review the awareness modules on first aid, blood donation, and emergency response, and try again!',
      };
    }
  };

  if (questions.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-mutedText">Loading awareness quiz questions...</p>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* QUIZ HEADER */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-primaryTeal px-3 py-1 rounded-full bg-softMint">
            HUMANITARIAN KNOWLEDGE CHECK
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-forest tracking-tight mt-3">
            How aware are you?
          </h1>
          <p className="text-xs sm:text-sm text-mutedText mt-2">
            10 randomized questions on first aid, blood donation, mental well-being, disaster preparedness, and community health.
          </p>
        </div>

        {!quizCompleted ? (
          /* ACTIVE QUIZ INTERFACE */
          <div className="bg-white rounded-3xl border border-borderLight p-6 sm:p-10 shadow-sm relative space-y-6">
            {/* Progress Header */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-forest">
                <span>Question {currentIndex + 1} of {questions.length}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-softMint text-primaryTeal font-semibold uppercase tracking-wider text-[11px]">
                  {currentQuestion.category}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-borderLight overflow-hidden">
                <div
                  className="h-full bg-primaryTeal transition-all duration-300 rounded-full"
                  style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Text */}
            <div className="pt-2">
              <h2 className="font-display font-bold text-lg sm:text-xl text-ink leading-snug">
                {currentQuestion.question}
              </h2>
            </div>

            {/* Options List */}
            <div className="space-y-3 pt-2">
              {currentQuestion.options.map((option, optIdx) => {
                const isSelected = selectedAnswer === optIdx;
                const isCorrect = optIdx === currentQuestion.correctAnswer;

                let cardStyle = 'bg-white border-borderLight hover:border-primaryTeal hover:bg-softMint/20';
                if (isSelected && !isAnswerSubmitted) {
                  cardStyle = 'bg-softMint border-primaryTeal shadow-sm ring-1 ring-primaryTeal';
                } else if (isAnswerSubmitted) {
                  if (isCorrect) {
                    cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                  } else if (isSelected && !isCorrect) {
                    cardStyle = 'bg-rose-50 border-rose-400 text-rose-950 line-through';
                  } else {
                    cardStyle = 'bg-white/60 border-borderLight text-mutedText opacity-50';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    disabled={isAnswerSubmitted}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 focus:outline-none ${cardStyle}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-warmCream border border-borderLight flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 text-forest">
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="text-xs sm:text-sm leading-relaxed flex-1">
                      {option}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Explanation box after submit */}
            {isAnswerSubmitted && (
              <div className="p-4 rounded-2xl bg-warmCream border border-borderLight text-xs sm:text-sm text-ink/85 leading-relaxed space-y-1.5 animate-in fade-in duration-200">
                <div className="flex items-center gap-1.5 font-bold">
                  {selectedAnswer === currentQuestion.correctAnswer ? (
                    <span className="text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Correct Answer!
                    </span>
                  ) : (
                    <span className="text-rose-700 flex items-center gap-1">
                      <XCircle className="w-4 h-4" /> Reviewing the facts:
                    </span>
                  )}
                </div>
                <p>{currentQuestion.explanation}</p>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-borderLight flex items-center justify-between">
              <div className="text-xs font-semibold text-mutedText">
                Current Score: {score}
              </div>

              {!isAnswerSubmitted ? (
                <Button
                  variant="primary"
                  disabled={selectedAnswer === null}
                  onClick={handleConfirmAnswer}
                >
                  Submit Answer
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={handleNextQuestion}
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  {currentIndex === questions.length - 1 ? 'View Final Results' : 'Next Question'}
                </Button>
              )}
            </div>
          </div>
        ) : (
          /* QUIZ RESULTS VIEW */
          <div className="bg-white rounded-3xl border border-borderLight p-8 sm:p-12 shadow-sm text-center space-y-6 animate-in fade-in duration-300">
            {/* Tier Badge */}
            {(() => {
              const tier = getResultTier(score);
              return (
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-full bg-softMint text-primaryTeal mx-auto flex items-center justify-center">
                    <Trophy className="w-8 h-8" />
                  </div>

                  <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${tier.color}`}>
                    {tier.badge}
                  </span>

                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-forest">
                    {score} / 10 Correct ({score * 10}%)
                  </h2>

                  <p className="text-xs sm:text-sm text-ink/80 max-w-lg mx-auto leading-relaxed">
                    {tier.message}
                  </p>
                </div>
              );
            })()}

            {/* Stats Summary Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto pt-4 pb-2">
              <div className="p-3.5 rounded-2xl bg-warmCream border border-borderLight">
                <span className="text-[11px] font-semibold text-mutedText block">Recent Score</span>
                <span className="font-display font-extrabold text-primaryTeal text-lg">{stats.lastScore} / 10</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-warmCream border border-borderLight">
                <span className="text-[11px] font-semibold text-mutedText block">Best Score</span>
                <span className="font-display font-extrabold text-forest text-lg">{stats.bestScore} / 10</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-warmCream border border-borderLight">
                <span className="text-[11px] font-semibold text-mutedText block">Attempts</span>
                <span className="font-display font-extrabold text-forest text-lg">{stats.attempts}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-warmCream border border-borderLight">
                <span className="text-[11px] font-semibold text-mutedText block">Pool Size</span>
                <span className="font-display font-extrabold text-forest text-lg">{QUIZ_QUESTIONS_POOL.length}</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-borderLight">
              <Button
                variant="primary"
                onClick={startNewQuiz}
                icon={<RotateCcw className="w-4 h-4" />}
              >
                Try Another 10 Questions
              </Button>

              <button
                type="button"
                onClick={() => {
                  storageService.resetQuizStats();
                  setStats(storageService.getQuizStats());
                }}
                className="px-4 py-2.5 rounded-xl border border-borderLight text-xs font-semibold text-mutedText hover:text-rose-600 transition-colors"
              >
                Reset Stored Stats
              </button>

              <Link to="/learn">
                <Button variant="secondary" icon={<BookOpen className="w-4 h-4" />}>
                  Explore Awareness Topics
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
