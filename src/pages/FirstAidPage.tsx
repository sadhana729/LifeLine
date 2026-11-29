import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  PhoneCall,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  RotateCcw,
  ExternalLink,
  ShieldCheck,
  Flame,
  Activity,
  Droplet
} from 'lucide-react';
import { AWARENESS_ARTICLES } from '../data/articles';
import { SourceReferences } from '../components/common/SourceReferences';
import { storageService } from '../utils/storage';

export const FirstAidPage: React.FC = () => {
  const article = AWARENESS_ARTICLES['first-aid'];
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({
    0: true, // open first section by default
    1: true,
  });

  // Interactive Checklist
  const [checkedItems, setCheckedItems] = useState<string[]>(() =>
    storageService.getFirstAidChecked()
  );

  // Mini quiz state (3 sample questions)
  const [miniQuizAnswers, setMiniQuizAnswers] = useState<Record<number, number>>({});
  const [miniQuizFeedback, setMiniQuizFeedback] = useState<Record<number, boolean>>({});

  const toggleSection = (index: number) => {
    setOpenSections(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const checklistOptions = [
    { id: 'fa-chk-1', text: 'Assess scene for danger (traffic, loose live wires, gas, fire).' },
    { id: 'fa-chk-2', text: 'Call 112 (or assign a specific person to call emergency services).' },
    { id: 'fa-chk-3', text: 'Check responsiveness and normal breathing (look, listen, feel).' },
    { id: 'fa-chk-4', text: 'Position in stable recovery position if breathing normally but unresponsive.' },
    { id: 'fa-chk-5', text: 'Begin CPR immediately if person is not breathing or only gasping.' },
    { id: 'fa-chk-6', text: 'Cool thermal burns with clean running cool water for 10–20 mins.' },
    { id: 'fa-chk-7', text: 'Never give food or fluids to an unconscious individual.' },
  ];

  const handleToggleChecklist = (id: string) => {
    const updated = storageService.toggleFirstAidItem(id);
    setCheckedItems(updated);
  };

  const handleResetChecklist = () => {
    storageService.resetFirstAidChecklist();
    setCheckedItems([]);
  };

  const miniQuestions = [
    {
      question: 'What is the scientifically recommended cooling treatment for a thermal burn?',
      options: ['Toothpaste or butter', 'Direct solid ice cubes', 'Cool clean running water for 10–20 minutes', 'Turmeric paste'],
      correct: 2,
      explanation: 'Cool running water safely halts burn progression without causing ice frostbite or bacterial infection.'
    },
    {
      question: 'Which posture is correct for managing an acute nosebleed in an alert person?',
      options: ['Tilting head far backward', 'Sitting upright and leaning slightly forward while pinching soft nostrils', 'Lying completely flat', 'Blowing nose forcefully'],
      correct: 1,
      explanation: 'Leaning slightly forward prevents swallowed blood from irritating the stomach or entering airways.'
    },
    {
      question: 'Should you give oral water to a person who is completely unresponsive?',
      options: ['Yes, always pour water into their mouth', 'Only if it has sugar', 'No, never give fluids to an unresponsive person due to choking/aspiration risk', 'Only through a straw'],
      correct: 2,
      explanation: 'Unresponsive patients lack airway protective reflexes; liquids can flood the lungs causing asphyxiation.'
    }
  ];

  const handleSelectMiniQuiz = (qIndex: number, optIndex: number) => {
    setMiniQuizAnswers(prev => ({ ...prev, [qIndex]: optIndex }));
    setMiniQuizFeedback(prev => ({
      ...prev,
      [qIndex]: optIndex === miniQuestions[qIndex].correct
    }));
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* BREADCRUMB */}
        <nav className="flex items-center gap-2 text-xs font-medium text-mutedText mb-8" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-forest">Home</Link>
          <span>/</span>
          <Link to="/learn" className="hover:text-forest">Awareness Hub</Link>
          <span>/</span>
          <span className="text-forest font-semibold">First Aid Essentials</span>
        </nav>

        {/* HERO */}
        <div className="mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-red-600 px-3 py-1 rounded-full bg-red-50 border border-red-100">
            {article.eyebrow}
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-forest tracking-tight mt-4">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-ink/80 mt-3 leading-relaxed">
            {article.tagline}
          </p>

          {/* Quick Notice Badge */}
          <div className="mt-6 p-4 rounded-2xl bg-red-50/80 border border-red-200/80 flex items-start gap-3">
            <PhoneCall className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-red-950">
              <strong className="font-bold">Pan-India Emergency Dispatch: Dial 112</strong>
              <p className="mt-0.5 text-red-900/80">
                In severe medical emergencies, immediate professional medical dispatch must always be initiated first.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 1: THE FIRST RESPONSE */}
        <div className="mb-14">
          <h2 className="font-display font-bold text-2xl text-forest mb-6">
            The Golden Rule: Prioritize Safety Before Touching
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold mb-3">
                1
              </div>
              <h3 className="font-display font-bold text-forest text-base mb-1">Check for Safety</h3>
              <p className="text-xs text-mutedText leading-relaxed">
                Make sure the surroundings are completely safe for you, bystanders, and the patient before approaching.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold mb-3">
                2
              </div>
              <h3 className="font-display font-bold text-forest text-base mb-1">Check & Call 112</h3>
              <p className="text-xs text-mutedText leading-relaxed">
                Assess whether the person responds and breathes. Summon emergency assistance or clearly instruct someone to do so.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold mb-3">
                3
              </div>
              <h3 className="font-display font-bold text-forest text-base mb-1">Assist Appropriately</h3>
              <p className="text-xs text-mutedText leading-relaxed">
                Provide basic care strictly within your verified level of knowledge until qualified paramedics arrive.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 2: EXPANDABLE FIRST AID CARDS */}
        <div className="mb-14 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-2xl text-forest">
              First Aid Protocols by Condition
            </h2>
            <span className="text-xs text-mutedText">Click to expand details</span>
          </div>

          {article.sections.map((section: any, idx: number) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-borderLight shadow-sm overflow-hidden transition-colors"
            >
              <button
                onClick={() => toggleSection(idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-warmCream/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primaryTeal"
                aria-expanded={!!openSections[idx]}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-softCoral/60 text-red-700 flex items-center justify-center shrink-0">
                    {idx === 0 && <ShieldCheck className="w-4 h-4" />}
                    {idx === 1 && <Activity className="w-4 h-4" />}
                    {idx === 2 && <Flame className="w-4 h-4" />}
                    {idx === 3 && <Droplet className="w-4 h-4" />}
                    {idx === 4 && <AlertTriangle className="w-4 h-4" />}
                    {idx === 5 && <HeartPulse className="w-4 h-4" />}
                  </div>
                  <h3 className="font-display font-bold text-ink text-base sm:text-lg">
                    {section.heading}
                  </h3>
                </div>
                {openSections[idx] ? (
                  <ChevronUp className="w-5 h-5 text-mutedText shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-mutedText shrink-0" />
                )}
              </button>

              {openSections[idx] && (
                <div className="px-5 pb-6 pt-1 border-t border-borderLight/60 text-sm text-ink/85 space-y-4 animate-in fade-in duration-200">
                  <p className="leading-relaxed">{section.body}</p>

                  {section.keyPoints && (
                    <div className="space-y-2 pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-primaryTeal">
                        Step-by-Step Action:
                      </h4>
                      <ul className="space-y-1.5 pl-2">
                        {section.keyPoints.map((point: string, pIdx: number) => (
                          <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-ink/80 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-primaryTeal shrink-0 mt-2" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {section.warning && (
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{section.warning}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* SECTION 3: EMERGENCY CHECKLIST */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-warmCream border border-borderLight shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-primaryTeal">
                Interactive Drill
              </span>
              <h2 className="font-display font-bold text-2xl text-forest mt-1">
                Emergency Response Action Checklist
              </h2>
              <p className="text-xs sm:text-sm text-mutedText mt-1">
                Check off actions as you master the critical sequence. Progress is saved locally.
              </p>
            </div>
            <button
              onClick={handleResetChecklist}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-mutedText hover:text-red-600 transition-colors self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Checklist
            </button>
          </div>

          <div className="space-y-3">
            {checklistOptions.map(item => {
              const isChecked = checkedItems.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`flex items-start gap-3 p-3.5 rounded-2xl border transition-all cursor-pointer select-none ${
                    isChecked
                      ? 'bg-softMint/60 border-brightTeal/40 text-forest'
                      : 'bg-white border-borderLight hover:border-primaryTeal/40 text-ink'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleChecklist(item.id)}
                    className="mt-0.5 rounded text-primaryTeal focus:ring-primaryTeal h-4 w-4"
                  />
                  <span className={`text-xs sm:text-sm leading-relaxed ${isChecked ? 'line-through text-mutedText font-medium' : ''}`}>
                    {item.text}
                  </span>
                </label>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-borderLight flex items-center justify-between text-xs text-mutedText font-medium">
            <span>Completed: {checkedItems.length} of {checklistOptions.length}</span>
            {checkedItems.length === checklistOptions.length && (
              <span className="text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Checklist Mastered!
              </span>
            )}
          </div>
        </div>

        {/* SECTION 4: FIRST AID MINI-QUIZ (3 Sample Questions) */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-white border border-borderLight shadow-sm">
          <div className="mb-6">
            <span className="text-xs uppercase font-bold tracking-wider text-rose-600">
              Quick Knowledge Check
            </span>
            <h2 className="font-display font-bold text-2xl text-forest mt-1">
              Test Your First Aid Instincts
            </h2>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Select an answer to see immediate clinical explanation and feedback.
            </p>
          </div>

          <div className="space-y-6">
            {miniQuestions.map((q, qIdx) => {
              const selected = miniQuizAnswers[qIdx];
              const isAnswered = selected !== undefined;
              return (
                <div key={qIdx} className="p-4 sm:p-5 rounded-2xl bg-warmCream/60 border border-borderLight space-y-3">
                  <h3 className="font-display font-bold text-ink text-sm sm:text-base">
                    {qIdx + 1}. {q.question}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = selected === optIdx;
                      const isCorrect = optIdx === q.correct;

                      let btnStyle = 'bg-white border-borderLight text-ink hover:bg-softMint/50';
                      if (isAnswered) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                        } else if (isChosen) {
                          btnStyle = 'bg-rose-50 border-rose-400 text-rose-900 line-through';
                        } else {
                          btnStyle = 'bg-white/60 border-borderLight text-mutedText opacity-60';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswered}
                          onClick={() => handleSelectMiniQuiz(qIdx, optIdx)}
                          className={`p-3 rounded-xl border text-xs sm:text-sm text-left transition-all focus:outline-none ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="pt-2 text-xs sm:text-sm leading-relaxed">
                      {miniQuizFeedback[qIdx] ? (
                        <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          Correct: {q.explanation}
                        </span>
                      ) : (
                        <span className="text-rose-700 font-semibold flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          Explanation: {q.explanation}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 5: IMPORTANT DISCLAIMER & 112 REFERENCE */}
        <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-950 mb-10">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm space-y-1">
              <strong className="font-bold">Official Disclaimer & Medical Advisory</strong>
              <p className="leading-relaxed text-amber-900/90">
                This section provides educational awareness information only. It is not a substitute for certified first-aid training or clinical advice from emergency doctors. In all acute situations, call emergency dispatch immediately at <strong>112</strong> (Pan-India Emergency Response Support System).
              </p>
              <div className="pt-2">
                <a
                  href="https://112.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 hover:text-amber-950 underline"
                >
                  Verify India Emergency Response Portal (112.gov.in)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* SOURCE REFERENCES */}
        <SourceReferences sourceIds={article.sourceIds} />
      </div>
    </div>
  );
};
