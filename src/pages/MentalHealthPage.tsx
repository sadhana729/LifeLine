import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Brain,
  Heart,
  PhoneCall,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Smile,
  ShieldAlert,
  Moon,
  ExternalLink
} from 'lucide-react';
import { AWARENESS_ARTICLES } from '../data/articles';
import { SourceReferences } from '../components/common/SourceReferences';
import { storageService } from '../utils/storage';

export const MentalHealthPage: React.FC = () => {
  const article = AWARENESS_ARTICLES['mental-health'];

  // Grounding 5-4-3-2-1 State
  const [groundingStep, setGroundingStep] = useState<number>(0);

  const groundingSteps = [
    {
      number: 5,
      sense: 'Sight',
      prompt: 'Notice 5 things you can see around you.',
      hint: 'Look for subtle details: a pattern on the desk, the light on a wall, a plant, a shadow, or texture in your clothes.'
    },
    {
      number: 4,
      sense: 'Touch',
      prompt: 'Notice 4 things you can physically feel right now.',
      hint: 'Feel your feet resting on the floor, the texture of your shirt, the temperature of the air, or the surface under your hands.'
    },
    {
      number: 3,
      sense: 'Sound',
      prompt: 'Notice 3 distinct sounds you can hear.',
      hint: 'Listen closely for distant traffic, a ceiling fan humming, birds outside, or the quiet sound of your own breathing.'
    },
    {
      number: 2,
      sense: 'Smell',
      prompt: 'Notice 2 things you can smell around you.',
      hint: 'Notice fresh air, pencil cedar, coffee, rain, or simply take two deep, calming breaths through your nose.'
    },
    {
      number: 1,
      sense: 'Taste / Calming sensation',
      prompt: 'Notice 1 taste, or focus on one soothing thought.',
      hint: 'Notice the lingering taste of mint or tea, or focus on the gentle sensation of oxygen filling your lungs as you relax.'
    }
  ];

  // Reflection State (Local Only)
  const [selectedMood, setSelectedMood] = useState<string | null>(() =>
    storageService.getReflectionMood()
  );

  const moodResponses: Record<string, string> = {
    Calm: 'It’s wonderful that you feel calm right now. Savor this peaceful moment and carry this grounded energy with you.',
    Happy: 'Joy is contagious! Cherish your positive momentum and perhaps share a warm word with someone who might need it.',
    Tired: 'Fatigue is your body’s natural signal that you have been working hard. Give yourself permission to pause, rest, and sleep.',
    Stressed: 'Feeling stressed is a valid human reaction to pressure. Take things one single minute at a time—you don’t have to solve everything today.',
    Overwhelmed: 'When everything feels like too much, step back from expectations. Focus only on your next breath. Asking for support is a healthy choice.',
    Unsure: 'It is completely normal to feel uncertain or in-between. Be patient and gentle with yourself as you navigate today.'
  };

  const handleSelectMood = (mood: string) => {
    setSelectedMood(mood);
    storageService.saveReflectionMood(mood);
  };

  const handleClearMood = () => {
    setSelectedMood(null);
    storageService.clearReflectionMood();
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
          <span className="text-forest font-semibold">Mental Well-being</span>
        </nav>

        {/* HERO */}
        <div className="mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-indigo-600 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
            {article.eyebrow}
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-forest tracking-tight mt-4">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-ink/80 mt-3 leading-relaxed">
            {article.tagline}
          </p>

          <div className="mt-6 p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 flex items-start gap-3">
            <PhoneCall className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-indigo-950">
              <strong className="font-bold">Tele-MANAS Toll-Free National Helpline: Dial 14416</strong>
              <p className="mt-0.5 text-indigo-900/80">
                Government of India 24/7 free, confidential psychological counselling service in 20+ regional languages (or call 1800-891-4416).
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 1: MENTAL HEALTH MATTERS */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-white border border-borderLight shadow-sm">
          <h2 className="font-display font-bold text-2xl text-forest mb-4">
            Mental Health is Part of Total Health
          </h2>
          <p className="text-sm text-ink/80 leading-relaxed mb-6">
            Emotional challenges are a normal part of life. Acknowledging our feelings, seeking help, and treating ourselves with kindness are fundamental to personal and community well-being.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-ink/85">
            <div className="p-4 rounded-2xl bg-softMint/50 border border-borderLight space-y-1.5">
              <span className="font-bold text-forest block">Fluctuating & Dynamic</span>
              <p className="text-mutedText">
                Mental well-being naturally changes throughout life. Having difficult days does not mean you are broken.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-softBlue/50 border border-borderLight space-y-1.5">
              <span className="font-bold text-indigo-900 block">Strength in Seeking Help</span>
              <p className="text-mutedText">
                Consulting a counsellor, teacher, doctor, or helpline is a proactive, healthy step for your future.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 2: EVERYDAY SELF-CARE PILLARS */}
        <div className="mb-14">
          <div className="mb-6">
            <span className="text-xs uppercase font-bold tracking-wider text-primaryTeal">
              Daily Practice
            </span>
            <h2 className="font-display font-bold text-2xl text-forest mt-1">
              Everyday Pillars of Emotional Well-being
            </h2>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Practical, accessible habits to protect your mental reserves.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm">
              <span className="text-xs font-bold text-indigo-600 uppercase">Pillar 01</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">Take a Pause</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                Step away from screens and continuous notifications. Allow your nervous system brief moments of stillness.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm">
              <span className="text-xs font-bold text-indigo-600 uppercase">Pillar 02</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">Stay Connected</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                Spend time with people who value you. Honest conversations with trusted friends reduce feelings of isolation.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm">
              <span className="text-xs font-bold text-indigo-600 uppercase">Pillar 03</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">Move Gently</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                A simple 15-minute walk in fresh air or light stretching releases tension and helps clear mental fog.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm">
              <span className="text-xs font-bold text-indigo-600 uppercase">Pillar 04</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">Prioritize Rest</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                Consistent sleep is vital for emotional regulation, memory consolidation, and physical immunity.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm">
              <span className="text-xs font-bold text-indigo-600 uppercase">Pillar 05</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">Set Boundaries</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                Recognize your limits. Saying “no” to non-essential commitments protects your health when you feel stretched thin.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm">
              <span className="text-xs font-bold text-indigo-600 uppercase">Pillar 06</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">Seek Support</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                When distress persists or interferes with daily life, reaching out to qualified counsellors is a wise choice.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 3: INTERACTIVE 5-4-3-2-1 GROUNDING EXERCISE */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-warmCream border border-borderLight shadow-sm">
          <div className="max-w-2xl mb-6">
            <span className="text-xs uppercase font-bold tracking-wider text-indigo-700">
              Interactive Calm
            </span>
            <h2 className="font-display font-bold text-2xl text-forest mt-1">
              5-4-3-2-1 Sensory Grounding Activity
            </h2>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Take a comfortable breath. If this exercise feels uncomfortable at any point, you can stop at any time.
            </p>
          </div>

          {/* Stepper Display */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-borderLight shadow-inner text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-50 border-2 border-indigo-200 text-indigo-600 font-display font-extrabold text-2xl">
              {groundingSteps[groundingStep].number}
            </div>

            <span className="block text-xs uppercase font-bold tracking-widest text-indigo-600">
              Sense: {groundingSteps[groundingStep].sense}
            </span>

            <h3 className="font-display font-bold text-xl sm:text-2xl text-forest max-w-lg mx-auto">
              {groundingSteps[groundingStep].prompt}
            </h3>

            <p className="text-xs sm:text-sm text-mutedText max-w-md mx-auto leading-relaxed">
              {groundingSteps[groundingStep].hint}
            </p>

            {/* Stepper Dots */}
            <div className="flex items-center justify-center gap-2 pt-4">
              {groundingSteps.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setGroundingStep(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    idx === groundingStep ? 'w-6 bg-indigo-600' : 'bg-borderLight hover:bg-mutedText'
                  }`}
                  aria-label={`Go to grounding step ${idx + 1}`}
                />
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                disabled={groundingStep === 0}
                onClick={() => setGroundingStep(prev => Math.max(0, prev - 1))}
                className="px-4 py-2 rounded-xl border border-borderLight text-xs font-semibold text-mutedText hover:text-forest disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Previous
              </button>

              {groundingStep < groundingSteps.length - 1 ? (
                <button
                  onClick={() => setGroundingStep(prev => prev + 1)}
                  className="px-5 py-2 rounded-xl bg-forest hover:bg-forest-light text-white text-xs font-semibold flex items-center gap-1 shadow-sm"
                >
                  Next Sense <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => setGroundingStep(0)}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1 shadow-sm"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Restart Exercise
                </button>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 4: HOW TO SUPPORT A FRIEND */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-white border border-borderLight shadow-sm">
          <h2 className="font-display font-bold text-2xl text-forest mb-2">
            Sometimes Listening is the Most Meaningful First Step
          </h2>
          <p className="text-xs sm:text-sm text-mutedText mb-6">
            Four compassionate principles when someone around you is having a difficult time.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-2xl bg-warmCream border border-borderLight">
              <h4 className="font-display font-bold text-forest text-base mb-1">1. Listen Attentively</h4>
              <p className="text-xs text-mutedText leading-relaxed">
                Give them your complete attention. Let them speak without interrupting or quickly sharing your own stories.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-warmCream border border-borderLight">
              <h4 className="font-display font-bold text-forest text-base mb-1">2. Avoid Judgment</h4>
              <p className="text-xs text-mutedText leading-relaxed">
                Never dismiss their feelings or compare their burdens with others. Validating their emotion creates safety.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-warmCream border border-borderLight">
              <h4 className="font-display font-bold text-forest text-base mb-1">3. Encourage Support</h4>
              <p className="text-xs text-mutedText leading-relaxed">
                Gently encourage connecting with a trusted parent, campus counsellor, or free helpline like Tele-MANAS (14416).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-warmCream border border-borderLight">
              <h4 className="font-display font-bold text-forest text-base mb-1">4. Take Safety Seriously</h4>
              <p className="text-xs text-mutedText leading-relaxed">
                If someone indicates they might harm themselves or feel unsafe, seek emergency assistance immediately.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs sm:text-sm text-indigo-950 space-y-2">
            <span className="font-bold text-indigo-900 block">Supportive phrases you can use:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-indigo-900/90 italic">
              <div>• “I’m here if you want to talk.”</div>
              <div>• “You don’t have to handle this alone.”</div>
              <div>• “Would you like help finding someone to speak to?”</div>
              <div>• “I may not know exactly how you feel, but I care.”</div>
            </div>
          </div>
        </div>

        {/* SECTION 5: WHEN SOMEONE NEEDS URGENT HELP */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-rose-50/70 border border-rose-200 text-rose-950">
          <div className="flex items-start gap-3.5 mb-4">
            <ShieldAlert className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-xl text-rose-950">
                When Someone Needs Urgent Safety Help
              </h3>
              <p className="text-xs sm:text-sm text-rose-900/80 mt-1">
                If a person is in immediate distress or at risk of self-harm, observe these essential guidelines:
              </p>
            </div>
          </div>

          <ul className="space-y-2 text-xs sm:text-sm text-rose-900/90 pl-2 mb-6">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0 mt-2" />
              <span><strong>Do not leave them alone</strong> if it is safe for you to remain with them.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0 mt-2" />
              <span><strong>Contact emergency services (112)</strong> or call the Tele-MANAS helpline (14416).</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0 mt-2" />
              <span><strong>Involve a trusted authority:</strong> A campus counsellor, mentor, or family member.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0 mt-2" />
              <span><strong>Never promise secrecy:</strong> Protecting a human life always takes priority over a confidentiality request.</span>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-rose-200/80">
            <a
              href="tel:14416"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" /> Tele-MANAS: Call 14416
            </a>
            <a
              href="https://telemanas.mohfw.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-rose-900 hover:text-rose-950 underline"
            >
              Official Tele-MANAS Web Portal <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* SECTION 6: MENTAL WELL-BEING REFLECTION (LOCAL ONLY) */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-white border border-borderLight shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-primaryTeal">
                Private Self-Check
              </span>
              <h2 className="font-display font-bold text-2xl text-forest mt-1">
                How are you feeling right now?
              </h2>
              <p className="text-xs sm:text-sm text-mutedText mt-1">
                Non-diagnostic, confidential check-in. Stored only in your local browser.
              </p>
            </div>
            {selectedMood && (
              <button
                onClick={handleClearMood}
                className="text-xs font-semibold text-mutedText hover:text-rose-600 transition-colors self-start sm:self-auto"
              >
                Clear Check-in
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mb-6">
            {Object.keys(moodResponses).map(mood => {
              const isSelected = selectedMood === mood;
              return (
                <button
                  key={mood}
                  onClick={() => handleSelectMood(mood)}
                  className={`p-3.5 rounded-2xl border text-xs font-bold transition-all focus:outline-none ${
                    isSelected
                      ? 'bg-forest text-white border-forest shadow-sm'
                      : 'bg-warmCream border-borderLight text-ink hover:bg-softMint'
                  }`}
                >
                  {mood}
                </button>
              );
            })}
          </div>

          {selectedMood && (
            <div className="p-4 rounded-2xl bg-softMint/70 border border-borderLight text-xs sm:text-sm text-forest leading-relaxed animate-in fade-in duration-200 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-brightTeal shrink-0 mt-0.5" />
              <div>
                <strong>A gentle reminder for when you feel {selectedMood}:</strong>
                <p className="mt-1 text-ink/80">{moodResponses[selectedMood]}</p>
              </div>
            </div>
          )}
        </div>

        {/* SOURCE REFERENCES */}
        <SourceReferences sourceIds={article.sourceIds} />
      </div>
    </div>
  );
};
