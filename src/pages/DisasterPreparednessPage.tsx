import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  CheckSquare,
  Square,
  RotateCcw,
  Printer,
  Save,
  Trash2,
  AlertTriangle,
  Waves,
  Activity,
  Flame,
  Wind,
  Sun,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { AWARENESS_ARTICLES } from '../data/articles';
import { EMERGENCY_KIT_ITEMS, EmergencyKitItem } from '../data/interactiveData';
import { SourceReferences } from '../components/common/SourceReferences';
import { storageService, EmergencyPlanData } from '../utils/storage';

export const DisasterPreparednessPage: React.FC = () => {
  const article = AWARENESS_ARTICLES['disaster-preparedness'];

  // Kit Category Filter State
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [checkedKitItems, setCheckedKitItems] = useState<string[]>(() =>
    storageService.getEmergencyKitChecked()
  );

  // Communication Plan State
  const [planData, setPlanData] = useState<EmergencyPlanData>(() =>
    storageService.getEmergencyPlan()
  );
  const [planSavedNotice, setPlanSavedNotice] = useState<boolean>(false);

  // Mini-Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const categories = ['All', 'Essentials', 'Safety', 'Communication', 'Health', 'Documents', 'Personal'];

  const filteredItems = selectedCategory === 'All'
    ? EMERGENCY_KIT_ITEMS
    : EMERGENCY_KIT_ITEMS.filter((item: EmergencyKitItem) => item.category === selectedCategory);

  const handleToggleKitItem = (id: string) => {
    const updated = storageService.toggleEmergencyKitItem(id);
    setCheckedKitItems(updated);
  };

  const handleResetKit = () => {
    storageService.resetEmergencyKit();
    setCheckedKitItems([]);
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    storageService.saveEmergencyPlan(planData);
    setPlanSavedNotice(true);
    setTimeout(() => setPlanSavedNotice(false), 3000);
  };

  const handleClearPlan = () => {
    storageService.clearEmergencyPlan();
    setPlanData({
      primaryContactName: '',
      primaryContactPhone: '',
      emergencyMeetingLocation: '',
      medicalNotes: '',
    });
  };

  const miniQuiz = [
    {
      q: 'During a sudden earthquake tremor while indoors, what is the safest immediate action?',
      opts: ['Run directly into building elevators', 'Drop, Cover, and Hold On beneath sturdy furniture away from windows', 'Rush to standing near decorative glass doors', 'Jump from upper balconies'],
      correct: 1,
      exp: '“Drop, Cover, and Hold On” shields you from falling lighting fixtures, ceilings, and shatter hazards.'
    },
    {
      q: 'Why should you never drive or walk through fast-flowing floodwaters?',
      opts: ['Only because water marks your vehicle paint', 'Just 15 cm of moving water can knock an adult down, and floodwaters conceal open manholes and live electric lines', 'It is strictly reserved for municipal boats', 'Floodwaters carry zero danger'],
      correct: 1,
      exp: 'Turn Around, Don’t Drown! Swift flood currents conceal fatal open sinkholes and severed live electrical wires.'
    },
    {
      q: 'In a building fire filled with dense smoke, how should you evacuate?',
      opts: ['Stand tall with mouth wide open', 'Stay low and crawl underneath the rising toxic smoke layer towards the exit', 'Lock yourself in an airtight unventilated closet', 'Take the passenger elevator'],
      correct: 1,
      exp: 'Superheated toxic smoke and carbon monoxide rise. The cleanest, coolest air remains 30–60 cm above the floor.'
    }
  ];

  const handleQuizAnswer = (qIdx: number, optIdx: number) => {
    setQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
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
          <span className="text-forest font-semibold">Disaster Preparedness</span>
        </nav>

        {/* HERO */}
        <div className="mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-amber-800 px-3 py-1 rounded-full bg-amber-50 border border-amber-200">
            {article.eyebrow}
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-forest tracking-tight mt-4">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-ink/80 mt-3 leading-relaxed">
            {article.tagline}
          </p>

          <div className="mt-6 p-4 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3">
            <Shield className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-amber-950">
              <strong className="font-bold">NDMA National Safety Guidelines (India)</strong>
              <p className="mt-0.5 text-amber-900/80">
                Preparedness transforms uncertainty into rehearsed, calm action. Always adhere to official NDMA and state disaster authority advisories.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 1: WHAT IS PREPAREDNESS? */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-white border border-borderLight shadow-sm">
          <h2 className="font-display font-bold text-2xl text-forest mb-4">
            Why Everyday Preparation Matters
          </h2>
          <p className="text-sm text-ink/80 leading-relaxed mb-6">
            Disasters occur with very little warning. However, studies show that households with basic emergency kits, verified contact plans, and hazard awareness experience far fewer injuries and recover much more rapidly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-warmCream border border-borderLight">
              <span className="text-xs font-bold text-amber-800 uppercase">Pillar 1</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">Official Sources Only</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                Rely on NDMA, IMD, and verified district administration alerts. Never forward unverified panic messages.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-warmCream border border-borderLight">
              <span className="text-xs font-bold text-amber-800 uppercase">Pillar 2</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">72-Hour Go-Bag</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                Maintain portable food, water, flashlight, and medications to sustain life until relief infrastructure mobilizes.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-warmCream border border-borderLight">
              <span className="text-xs font-bold text-amber-800 uppercase">Pillar 3</span>
              <h4 className="font-display font-bold text-forest text-base mt-1">Family Action Plan</h4>
              <p className="text-xs text-mutedText mt-1.5 leading-relaxed">
                Establish an agreed meeting point and written emergency numbers in case cell towers or batteries fail.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 2: INTERACTIVE EMERGENCY KIT BUILDER */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-warmCream border border-borderLight shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-primaryTeal">
                Interactive Go-Bag Builder
              </span>
              <h2 className="font-display font-bold text-2xl text-forest mt-1">
                72-Hour Emergency Kit Checklist
              </h2>
              <p className="text-xs sm:text-sm text-mutedText mt-1">
                Track your readiness. Saved automatically to your local browser storage.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-borderLight bg-white hover:bg-softMint text-xs font-semibold text-forest shadow-sm transition-colors"
                title="Print Checklist"
              >
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
              <button
                onClick={handleResetKit}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-borderLight bg-white hover:bg-rose-50 text-xs font-semibold text-mutedText hover:text-rose-600 shadow-sm transition-colors"
                title="Reset Checklist"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors focus:outline-none ${
                  selectedCategory === cat
                    ? 'bg-forest text-white shadow-sm'
                    : 'bg-white border border-borderLight text-ink/75 hover:bg-softMint'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Checklist Items */}
          <div className="space-y-3">
            {filteredItems.map((item: EmergencyKitItem) => {
              const isChecked = checkedKitItems.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => handleToggleKitItem(item.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer select-none flex items-start gap-3.5 ${
                    isChecked
                      ? 'bg-softMint/70 border-brightTeal/40 text-forest'
                      : 'bg-white border-borderLight hover:border-primaryTeal/40 text-ink'
                  }`}
                >
                  <div className="mt-0.5 text-primaryTeal shrink-0">
                    {isChecked ? <CheckSquare className="w-5 h-5 text-primaryTeal" /> : <Square className="w-5 h-5 text-mutedText" />}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-sm font-bold ${isChecked ? 'line-through text-mutedText' : 'text-ink'}`}>
                        {item.name}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-warmCream border border-borderLight text-forest shrink-0">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-mutedText mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress Bar */}
          <div className="mt-6 pt-6 border-t border-borderLight">
            <div className="flex items-center justify-between text-xs font-bold text-forest mb-2">
              <span>Preparedness Progress: {checkedKitItems.length} of {EMERGENCY_KIT_ITEMS.length} Packed</span>
              <span>{Math.round((checkedKitItems.length / EMERGENCY_KIT_ITEMS.length) * 100)}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-borderLight overflow-hidden">
              <div
                className="h-full bg-primaryTeal transition-all duration-300 rounded-full"
                style={{ width: `${(checkedKitItems.length / EMERGENCY_KIT_ITEMS.length) * 100}%` }}
              />
            </div>
            {checkedKitItems.length === EMERGENCY_KIT_ITEMS.length && (
              <div className="mt-3 text-xs font-bold text-emerald-800 flex items-center gap-1.5 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4" /> Excellent! Your 72-Hour Go-Bag is fully checked.
              </div>
            )}
          </div>
        </div>

        {/* SECTION 3: EMERGENCY COMMUNICATION PLAN (FORM - LOCAL ONLY) */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-white border border-borderLight shadow-sm">
          <div className="max-w-2xl mb-6">
            <span className="text-xs uppercase font-bold tracking-wider text-primaryTeal">
              Local Family Drill
            </span>
            <h2 className="font-display font-bold text-2xl text-forest mt-1">
              Household Emergency Communication Plan
            </h2>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Fill in your emergency meeting location and primary family contact. This data is stored strictly inside your browser’s localStorage.
            </p>
          </div>

          <form onSubmit={handleSavePlan} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  Primary Emergency Contact Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Family Member / Roommate"
                  value={planData.primaryContactName}
                  onChange={e => setPlanData({ ...planData, primaryContactName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-borderLight bg-warmCream/40 text-sm focus:outline-none focus:ring-2 focus:ring-primaryTeal"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  Emergency Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +91 98765 43210"
                  value={planData.primaryContactPhone}
                  onChange={e => setPlanData({ ...planData, primaryContactPhone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-borderLight bg-warmCream/40 text-sm focus:outline-none focus:ring-2 focus:ring-primaryTeal"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                Safe Evacuation Meeting Location
              </label>
              <input
                type="text"
                placeholder="e.g. Campus Open Ground / Community Park Gate 2"
                value={planData.emergencyMeetingLocation}
                onChange={e => setPlanData({ ...planData, emergencyMeetingLocation: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-borderLight bg-warmCream/40 text-sm focus:outline-none focus:ring-2 focus:ring-primaryTeal"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                Essential Medical / Blood Group Notes (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Blood Group O+, Asthma inhaler in side pocket, Penicillin allergy"
                value={planData.medicalNotes}
                onChange={e => setPlanData({ ...planData, medicalNotes: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-borderLight bg-warmCream/40 text-sm focus:outline-none focus:ring-2 focus:ring-primaryTeal resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-forest hover:bg-forest-light text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
                >
                  <Save className="w-3.5 h-3.5" /> Save Plan Locally
                </button>
                <button
                  type="button"
                  onClick={handleClearPlan}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-borderLight text-xs font-semibold text-mutedText hover:text-rose-600 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear Plan
                </button>
              </div>

              {planSavedNotice && (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4" /> Plan saved to local storage!
                </span>
              )}
            </div>
          </form>
        </div>

        {/* SECTION 4: HAZARD AWARENESS CARDS */}
        <div className="mb-14">
          <div className="mb-6">
            <span className="text-xs uppercase font-bold tracking-wider text-amber-800">
              Hazard Matrix
            </span>
            <h2 className="font-display font-bold text-2xl text-forest mt-1">
              Action Protocols for Regional Hazards
            </h2>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Evidence-based NDMA safety measures for natural and urban hazards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Floods */}
            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <Waves className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-forest text-base">Floods & Waterlogging</h4>
              <p className="text-xs text-mutedText leading-relaxed">
                Move to higher floors or high ground. Turn off main circuit breaker switches. Never drive or walk through fast currents (“Turn Around, Don’t Drown”). Avoid downed power lines.
              </p>
            </div>

            {/* Earthquakes */}
            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                <Activity className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-forest text-base">Earthquake Tremors</h4>
              <p className="text-xs text-mutedText leading-relaxed">
                Drop to hands and knees, Cover head and neck beneath sturdy desks, and Hold On. Stay away from glass windows and heavy bookcases. If outside, move to open clear ground.
              </p>
            </div>

            {/* Structural Fires */}
            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                <Flame className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-forest text-base">Structural Fires</h4>
              <p className="text-xs text-mutedText leading-relaxed">
                Stay low and crawl below toxic smoke. Test doors with back of hand before opening. Use stairwells—never lifts. If clothing catches fire: Stop, Drop, and Roll.
              </p>
            </div>

            {/* Cyclones */}
            <div className="p-5 rounded-2xl bg-white border border-borderLight shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                <Wind className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-forest text-base">Cyclones & Storm Surges</h4>
              <p className="text-xs text-mutedText leading-relaxed">
                Secure exterior doors and loose tin roofing. Stock drinking water and non-perishables. Fully charge phones before winds surge and stay tuned to official IMD broadcasts.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 5: PREPAREDNESS MINI-QUIZ */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-warmCream border border-borderLight shadow-sm">
          <div className="mb-6">
            <span className="text-xs uppercase font-bold tracking-wider text-amber-800">
              Rapid Drill
            </span>
            <h2 className="font-display font-bold text-2xl text-forest mt-1">
              Disaster Preparedness Knowledge Check
            </h2>
          </div>

          <div className="space-y-6">
            {miniQuiz.map((item, qIdx) => {
              const selected = quizAnswers[qIdx];
              const isAnswered = selected !== undefined;
              return (
                <div key={qIdx} className="p-4 sm:p-5 rounded-2xl bg-white border border-borderLight space-y-3">
                  <h3 className="font-display font-bold text-ink text-sm sm:text-base">
                    {qIdx + 1}. {item.q}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {item.opts.map((opt, optIdx) => {
                      const isCorrect = optIdx === item.correct;
                      const isChosen = selected === optIdx;

                      let btnStyle = 'bg-warmCream/60 border-borderLight text-ink hover:bg-softMint';
                      if (isAnswered) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                        } else if (isChosen) {
                          btnStyle = 'bg-rose-50 border-rose-400 text-rose-900 line-through';
                        } else {
                          btnStyle = 'bg-white/50 border-borderLight text-mutedText opacity-50';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswered}
                          onClick={() => handleQuizAnswer(qIdx, optIdx)}
                          className={`p-3 rounded-xl border text-xs sm:text-sm text-left transition-all ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div className="pt-2 text-xs sm:text-sm text-forest font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-brightTeal shrink-0" />
                      {item.exp}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SOURCE REFERENCES */}
        <SourceReferences sourceIds={article.sourceIds} />
      </div>
    </div>
  );
};
