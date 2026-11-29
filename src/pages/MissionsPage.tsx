import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Trophy,
  HeartPulse,
  Brain,
  Droplets,
  Shield,
  Sparkles
} from 'lucide-react';
import { MISSIONS_DATA, Mission } from '../data/missions';
import { storageService } from '../utils/storage';
import { Button } from '../components/common/Button';

export const MissionsPage: React.FC = () => {
  const [currentMissionIdx, setCurrentMissionIdx] = useState<number>(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [completedMissions, setCompletedMissions] = useState<string[]>(() =>
    storageService.getCompletedMissions()
  );

  const mission: Mission = MISSIONS_DATA[currentMissionIdx];
  const isLastMission = currentMissionIdx === MISSIONS_DATA.length - 1;
  const isFinished = hasSubmitted && isLastMission;

  const handleSelectOption = (idx: number) => {
    if (hasSubmitted) return;
    setSelectedOptionIdx(idx);
  };

  const handleSubmitChoice = () => {
    if (selectedOptionIdx === null) return;
    setHasSubmitted(true);

    if (mission.options[selectedOptionIdx].isCorrect) {
      const updated = storageService.markMissionCompleted(mission.id);
      setCompletedMissions(updated);
    }
  };

  const handleNextMission = () => {
    if (currentMissionIdx < MISSIONS_DATA.length - 1) {
      setCurrentMissionIdx(prev => prev + 1);
      setSelectedOptionIdx(null);
      setHasSubmitted(false);
    }
  };

  const handlePrevMission = () => {
    if (currentMissionIdx > 0) {
      setCurrentMissionIdx(prev => prev - 1);
      setSelectedOptionIdx(null);
      setHasSubmitted(false);
    }
  };

  const handleRestartMissions = () => {
    setCurrentMissionIdx(0);
    setSelectedOptionIdx(null);
    setHasSubmitted(false);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'First Aid': return <HeartPulse className="w-5 h-5 text-red-600" />;
      case 'Mental Health': return <Brain className="w-5 h-5 text-indigo-600" />;
      case 'Blood Donation': return <Droplets className="w-5 h-5 text-rose-600" />;
      case 'Disaster Preparedness': return <Shield className="w-5 h-5 text-amber-700" />;
      default: return <Sparkles className="w-5 h-5 text-teal-600" />;
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HERO */}
        <div className="max-w-3xl mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-primaryTeal px-3 py-1 rounded-full bg-softMint">
            INTERACTIVE LEARNING SIMULATION
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-forest tracking-tight mt-4">
            Mission: You Decide
          </h1>
          <p className="text-base sm:text-lg text-ink/80 mt-2">
            The situation is real. Your choices matter. Explore everyday situations and discover how calm awareness guides better decisions.
          </p>
        </div>

        {/* MISSION STEPPER SELECTOR */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {MISSIONS_DATA.map((m, idx) => {
            const isCompleted = completedMissions.includes(m.id);
            const isCurrent = idx === currentMissionIdx;
            return (
              <button
                key={m.id}
                onClick={() => {
                  setCurrentMissionIdx(idx);
                  setSelectedOptionIdx(null);
                  setHasSubmitted(false);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-1.5 focus:outline-none ${
                  isCurrent
                    ? 'bg-forest text-white shadow-sm'
                    : isCompleted
                    ? 'bg-softMint text-forest border border-brightTeal/40'
                    : 'bg-white border border-borderLight text-mutedText hover:bg-warmCream'
                }`}
              >
                <span>Mission 0{idx + 1}</span>
                {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-brightTeal" />}
              </button>
            );
          })}
        </div>

        {/* MAIN MISSION INTERACTION CONTAINER */}
        <div className="bg-white rounded-3xl border border-borderLight p-6 sm:p-10 shadow-sm relative overflow-hidden mb-10">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between pb-6 border-b border-borderLight mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-warmCream border border-borderLight flex items-center justify-center">
                {getCategoryIcon(mission.category)}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primaryTeal">
                  {mission.category}
                </span>
                <h3 className="font-display font-bold text-ink text-sm sm:text-base">
                  Mission 0{currentMissionIdx + 1} of {MISSIONS_DATA.length}
                </h3>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-bold text-forest">
                Completed: {completedMissions.length} / {MISSIONS_DATA.length}
              </span>
            </div>
          </div>

          {/* Scenario Description */}
          <div className="mb-6">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-forest mb-3">
              {mission.title}
            </h2>
            <div className="p-4 sm:p-5 rounded-2xl bg-warmCream/80 border border-borderLight text-xs sm:text-sm text-ink/85 leading-relaxed">
              <strong className="text-forest font-bold block mb-1">The Situation:</strong>
              {mission.scenario}
            </div>
          </div>

          {/* Question */}
          <div className="mb-6">
            <p className="font-display font-bold text-base sm:text-lg text-ink">
              {mission.question}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {mission.options.map((opt, optIdx) => {
              const isSelected = selectedOptionIdx === optIdx;
              const isCorrect = opt.isCorrect;

              let cardStyle = 'bg-white border-borderLight hover:border-primaryTeal hover:bg-softMint/30';
              if (isSelected && !hasSubmitted) {
                cardStyle = 'bg-softMint border-primaryTeal shadow-sm ring-1 ring-primaryTeal';
              } else if (hasSubmitted) {
                if (isCorrect) {
                  cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                } else if (isSelected && !isCorrect) {
                  cardStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                } else {
                  cardStyle = 'bg-white border-borderLight opacity-50';
                }
              }

              return (
                <div
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer select-none text-xs sm:text-sm leading-relaxed ${cardStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg bg-warmCream border border-borderLight flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 text-forest">
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <div className="flex-1">
                      <p>{opt.text}</p>
                      {hasSubmitted && isSelected && (
                        <div className="mt-2.5 pt-2 border-t border-borderLight/60 text-xs font-normal">
                          <strong className={isCorrect ? 'text-emerald-800' : 'text-rose-800'}>
                            {isCorrect ? 'Why this helps: ' : 'Why this is unsafe: '}
                          </strong>
                          {opt.feedback}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-borderLight">
            <button
              disabled={currentMissionIdx === 0}
              onClick={handlePrevMission}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-borderLight text-xs font-semibold text-mutedText hover:text-forest disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Previous Mission
            </button>

            {!hasSubmitted ? (
              <Button
                variant="primary"
                disabled={selectedOptionIdx === null}
                onClick={handleSubmitChoice}
                className="bg-forest hover:bg-forest-light text-white"
              >
                Confirm Choice
              </Button>
            ) : !isLastMission ? (
              <Button
                variant="primary"
                onClick={handleNextMission}
                icon={<ArrowRight className="w-4 h-4" />}
                className="bg-primaryTeal hover:bg-primaryTeal/90 text-white"
              >
                Next Mission
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={handleRestartMissions}
                icon={<RotateCcw className="w-4 h-4" />}
                className="bg-emerald-700 hover:bg-emerald-800 text-white"
              >
                Review All Missions
              </Button>
            )}
          </div>
        </div>

        {/* COMPLETION MODAL / SECTION (When user finishes all 5) */}
        {completedMissions.length === MISSIONS_DATA.length && (
          <div className="p-8 rounded-3xl bg-gradient-to-br from-softMint via-white to-softCoral/30 border border-brightTeal/40 text-center space-y-4 shadow-sm animate-in fade-in duration-300">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
              <Trophy className="w-7 h-7" />
            </div>
            <h3 className="font-display font-extrabold text-2xl text-forest">
              Awareness in Action!
            </h3>
            <p className="text-xs sm:text-sm text-ink/75 max-w-lg mx-auto leading-relaxed">
              You’ve successfully navigated all five everyday emergency decision situations. Knowing how to respond thoughtfully and safely is an important foundation for helping your community.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link to="/quiz">
                <Button variant="primary">
                  Take the Awareness Quiz
                </Button>
              </Link>
              <Link to="/challenge">
                <Button variant="secondary">
                  Join 7-Day Challenge
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
