import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Droplets,
  Heart,
  HelpCircle,
  ExternalLink,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { AWARENESS_ARTICLES } from '../data/articles';
import { BLOOD_MYTHS_DATA, BloodDonationMyth } from '../data/interactiveData';
import { SourceReferences } from '../components/common/SourceReferences';

export const BloodDonationPage: React.FC = () => {
  const article = AWARENESS_ARTICLES['blood-donation'];

  // Myth vs Fact interactive state
  const [userGuesses, setUserGuesses] = useState<Record<string, boolean>>({});

  const handleGuess = (mythId: string, guess: boolean) => {
    setUserGuesses(prev => ({ ...prev, [mythId]: guess }));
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
          <span className="text-forest font-semibold">Blood Donation</span>
        </nav>

        {/* HERO */}
        <div className="mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-rose-600 px-3 py-1 rounded-full bg-rose-50 border border-rose-100">
            {article.eyebrow}
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-forest tracking-tight mt-4">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-ink/80 mt-3 leading-relaxed">
            {article.tagline}
          </p>

          <div className="mt-6 p-4 rounded-2xl bg-rose-50/80 border border-rose-200/80 flex items-start gap-3">
            <Heart className="w-5 h-5 text-rose-600 shrink-0 mt-0.5 fill-rose-100" />
            <div className="text-xs sm:text-sm text-rose-950">
              <strong className="font-bold">Voluntary & Non-Remunerated</strong>
              <p className="mt-0.5 text-rose-900/80">
                Safe blood saves lives across trauma surgery, cancer chemotherapy, severe anaemia, and maternal complications.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 1: WHY BLOOD DONATION MATTERS */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-white border border-borderLight shadow-sm">
          <h2 className="font-display font-bold text-2xl text-forest mb-4">
            Blood Connects Communities
          </h2>
          <p className="text-sm text-ink/80 leading-relaxed mb-6">
            Unlike many medicines, human blood and its clinical components cannot be manufactured in a laboratory. Donated blood serves essential clinical roles:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-warmCream border border-borderLight">
              <span className="text-xs font-bold text-rose-700 uppercase">Component 01</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">Red Blood Cells</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                Carries oxygen. Indispensable for severe trauma injuries, road accidents, surgical interventions, and severe chronic anaemia.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-warmCream border border-borderLight">
              <span className="text-xs font-bold text-rose-700 uppercase">Component 02</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">Platelets</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                Controls clotting. Critical for leukaemia and cancer patients undergoing chemotherapy, organ transplants, and severe dengue cases.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-warmCream border border-borderLight">
              <span className="text-xs font-bold text-rose-700 uppercase">Component 03</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">Fresh Frozen Plasma</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                Rich in proteins & clotting factors. Used for severe burn trauma, liver disorders, and coagulopathy management.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 2: HOW DONATION WORKS (4-STEP TIMELINE) */}
        <div className="mb-14">
          <div className="mb-6">
            <span className="text-xs uppercase font-bold tracking-wider text-primaryTeal">
              The Journey
            </span>
            <h2 className="font-display font-bold text-2xl text-forest mt-1">
              What Happens During Donation?
            </h2>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              A 4-step standardized clinical procedure designed to ensure donor safety.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-rose-600 uppercase">Step 01</span>
                <h4 className="font-display font-bold text-forest text-base mt-1">Registration</h4>
                <p className="text-xs text-mutedText mt-2 leading-relaxed">
                  Provide identification and complete a confidential questionnaire on medical and travel history.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-borderLight text-[11px] font-semibold text-primaryTeal">
                ~5–10 Minutes
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-rose-600 uppercase">Step 02</span>
                <h4 className="font-display font-bold text-forest text-base mt-1">Eligibility Check</h4>
                <p className="text-xs text-mutedText mt-2 leading-relaxed">
                  Doctor checks pulse, blood pressure, weight, and a painless haemoglobin test (must be ≥12.5 g/dL).
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-borderLight text-[11px] font-semibold text-primaryTeal">
                Safe Screening
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-rose-600 uppercase">Step 03</span>
                <h4 className="font-display font-bold text-forest text-base mt-1">The Donation</h4>
                <p className="text-xs text-mutedText mt-2 leading-relaxed">
                  Carried out by trained phlebotomists using sterile, single-use sealed equipment. Takes 8–10 mins.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-borderLight text-[11px] font-semibold text-rose-600">
                100% Sterile Needle
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-rose-600 uppercase">Step 04</span>
                <h4 className="font-display font-bold text-forest text-base mt-1">Recovery & Rest</h4>
                <p className="text-xs text-mutedText mt-2 leading-relaxed">
                  Relax in the recovery lounge for 10–15 minutes, enjoy juice and snacks, and resume regular activities.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-borderLight text-[11px] font-semibold text-primaryTeal">
                Hydrate & Rest
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: MYTH OR FACT? (8 Statements) */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-warmCream border border-borderLight shadow-sm">
          <div className="mb-6">
            <span className="text-xs uppercase font-bold tracking-wider text-rose-600">
              Interactive Mythbuster
            </span>
            <h2 className="font-display font-bold text-2xl text-forest mt-1">
              Myth or Fact? Test Your Assumptions
            </h2>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Select whether each statement is a Myth or Fact to reveal scientifically verified explanations.
            </p>
          </div>

          <div className="space-y-4">
            {BLOOD_MYTHS_DATA.map((item: BloodDonationMyth, index: number) => {
              const userGuess = userGuesses[item.id];
              const isAnswered = userGuess !== undefined;

              return (
                <div key={item.id} className="p-4 sm:p-5 rounded-2xl bg-white border border-borderLight space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs font-bold text-primaryTeal">Statement {index + 1}</span>
                    {isAnswered && (
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        item.isFact ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
                      }`}>
                        It is a {item.isFact ? 'FACT' : 'MYTH'}
                      </span>
                    )}
                  </div>

                  <p className="font-display font-semibold text-ink text-sm sm:text-base leading-snug">
                    “{item.statement}”
                  </p>

                  {!isAnswered ? (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleGuess(item.id, true)}
                        className="px-4 py-1.5 rounded-xl border border-borderLight hover:bg-emerald-50 hover:border-emerald-400 text-xs font-bold text-forest transition-colors focus:outline-none"
                      >
                        Fact ✓
                      </button>
                      <button
                        onClick={() => handleGuess(item.id, false)}
                        className="px-4 py-1.5 rounded-xl border border-borderLight hover:bg-rose-50 hover:border-rose-400 text-xs font-bold text-forest transition-colors focus:outline-none"
                      >
                        Myth ✗
                      </button>
                    </div>
                  ) : (
                    <div className="pt-2 border-t border-borderLight/60 text-xs sm:text-sm text-ink/80 space-y-1.5 animate-in fade-in duration-200">
                      <div className="flex items-center gap-1.5 font-bold">
                        {userGuess === item.isFact ? (
                          <span className="text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" /> You got it right!
                          </span>
                        ) : (
                          <span className="text-rose-700 flex items-center gap-1">
                            <XCircle className="w-4 h-4" /> Not quite:
                          </span>
                        )}
                      </div>
                      <p className="leading-relaxed">{item.explanation}</p>
                      <div className="text-[11px] text-mutedText italic">
                        Source: {item.source}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 4: WHO CAN DONATE? */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-white border border-borderLight shadow-sm">
          <h2 className="font-display font-bold text-2xl text-forest mb-3">
            Who Can Donate? Eligibility in India
          </h2>
          <p className="text-sm text-ink/80 leading-relaxed mb-6">
            Eligibility depends on factors including age, general health, body weight, recent travel, medications, and temporary health criteria as established by the National Blood Transfusion Council (NBTC):
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-ink/85 mb-8">
            <div className="p-4 rounded-xl bg-softMint/50 border border-borderLight space-y-2">
              <strong className="text-forest font-bold block text-sm">General Requirements:</strong>
              <ul className="space-y-1 list-disc pl-4 text-mutedText">
                <li>Age between 18 and 65 years.</li>
                <li>Weight ≥ 45 kg (≥ 50 kg for 450 ml collection).</li>
                <li>Haemoglobin level ≥ 12.5 g/dL.</li>
                <li>Normal pulse and blood pressure readings.</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-softCoral/40 border border-borderLight space-y-2">
              <strong className="text-rose-900 font-bold block text-sm">Temporary Deferrals:</strong>
              <ul className="space-y-1 list-disc pl-4 text-mutedText">
                <li>Recent tattooing/piercing (typically 6–12 month deferral).</li>
                <li>Active infection, fever, or antibiotic treatment.</li>
                <li>Pregnancy or recent major surgery.</li>
                <li>Travel to specific high-risk malaria areas.</li>
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-warmCream border border-borderLight flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-display font-bold text-forest text-sm">
                Need the definitive Indian statutory guidelines?
              </h4>
              <p className="text-xs text-mutedText mt-0.5">
                Consult the official National Blood Transfusion Council & e-RaktKosh portal.
              </p>
            </div>
            <a
              href="https://eraktkosh.mohfw.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest hover:bg-forest-light text-white text-xs font-semibold shrink-0 transition-colors"
            >
              Check Official Guidelines <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* SECTION 5: BEFORE AND AFTER DONATION */}
        <div className="mb-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-white border border-borderLight shadow-sm">
            <span className="text-xs font-bold text-primaryTeal uppercase">Preparation</span>
            <h3 className="font-display font-bold text-xl text-forest mt-1 mb-3">
              Before Donating
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-ink/80">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primaryTeal shrink-0 mt-0.5" />
                <span>Eat a wholesome meal 2–3 hours before; avoid donating on an empty stomach.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primaryTeal shrink-0 mt-0.5" />
                <span>Drink 500 ml extra water or clear fluids prior to arrival.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primaryTeal shrink-0 mt-0.5" />
                <span>Get a good night’s sleep (at least 7 hours) beforehand.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primaryTeal shrink-0 mt-0.5" />
                <span>Disclose all current medications and health questions with total honesty.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-borderLight shadow-sm">
            <span className="text-xs font-bold text-rose-600 uppercase">Recovery</span>
            <h3 className="font-display font-bold text-xl text-forest mt-1 mb-3">
              After Donating
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-ink/80">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>Rest in the lounge for 10–15 minutes and enjoy fluids and snacks.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>Drink plenty of water and juices over the next 24 to 48 hours.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>Avoid heavy weightlifting, intense gym workouts, or strenuous sport today.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>Keep the adhesive bandage on for 4–6 hours to protect the puncture site.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* SECTION 6: TAKE ACTION */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-rose-900 to-forest text-white text-center mb-10 shadow-md">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl mb-2">
            Find Official Blood Donation Camps & Banks
          </h2>
          <p className="text-xs sm:text-sm text-warmCream/85 max-w-xl mx-auto mb-6">
            In India, e-RaktKosh provides centralized real-time blood stock availability, camp schedules, and verified licensed blood centres across all states and districts.
          </p>
          <a
            href="https://eraktkosh.mohfw.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brightTeal hover:bg-brightTeal/90 text-forest font-bold text-sm shadow transition-colors"
          >
            Access e-RaktKosh Portal <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* SOURCE REFERENCES */}
        <SourceReferences sourceIds={article.sourceIds} />
      </div>
    </div>
  );
};
