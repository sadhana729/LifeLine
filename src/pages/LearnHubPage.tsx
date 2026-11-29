import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Droplets,
  Brain,
  Shield,
  Clock,
  ArrowRight,
  Compass,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { AnimatedSection } from '../components/common/AnimatedSection';

export const LearnHubPage: React.FC = () => {
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);

  const toggleAdditionalTopic = (topic: string) => {
    setExpandedTopic(expandedTopic === topic ? null : topic);
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HERO */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-primaryTeal px-3 py-1 rounded-full bg-softMint">
            LEARN · UNDERSTAND · ACT
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-forest tracking-tight mt-4">
            Knowledge for everyday life.
          </h1>
          <p className="text-base sm:text-lg text-ink/75 mt-3 leading-relaxed">
            Explore essential awareness topics, learn practical, medically reviewed information, and discover how small actions can make a meaningful difference in your campus and community.
          </p>
        </div>

        {/* TOPIC NAVIGATION (4 CORE MODULES) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Module 1: First Aid */}
          <AnimatedSection delay={0.1} className="p-8 rounded-3xl bg-white border border-borderLight shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <HeartPulse className="w-7 h-7" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-mutedText bg-warmCream px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" /> 5 min read
                </span>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                Module 01
              </span>
              <h2 className="font-display font-extrabold text-2xl text-ink mt-1 group-hover:text-rose-700 transition-colors">
                First Aid Essentials
              </h2>
              <p className="text-sm text-ink/70 mt-3 leading-relaxed">
                Learn how to evaluate scene safety, manage sudden collapse, cool thermal burns properly, handle nosebleeds, and assist conscious choking victims according to authoritative resuscitation guidelines.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-borderLight flex items-center justify-between">
              <span className="text-xs font-semibold text-rose-600">Emergency & CPR Awareness</span>
              <Link
                to="/learn/first-aid"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-rose-700 transition-colors"
              >
                Start Learning <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>

          {/* Module 2: Blood Donation */}
          <AnimatedSection delay={0.2} className="p-8 rounded-3xl bg-white border border-borderLight shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Droplets className="w-7 h-7" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-mutedText bg-warmCream px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" /> 4 min read
                </span>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                Module 02
              </span>
              <h2 className="font-display font-extrabold text-2xl text-ink mt-1 group-hover:text-rose-700 transition-colors">
                The Gift of Blood
              </h2>
              <p className="text-sm text-ink/70 mt-3 leading-relaxed">
                Discover the clinical value of whole blood and component separation, the 4-step donation timeline, donor eligibility guidelines under NBTC India, and debunk common myths with evidence.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-borderLight flex items-center justify-between">
              <span className="text-xs font-semibold text-rose-600">Voluntary Non-Remunerated</span>
              <Link
                to="/learn/blood-donation"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-rose-700 transition-colors"
              >
                Start Learning <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>

          {/* Module 3: Mental Health */}
          <AnimatedSection delay={0.3} className="p-8 rounded-3xl bg-white border border-borderLight shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Brain className="w-7 h-7" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-mutedText bg-warmCream px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" /> 5 min read
                </span>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Module 03
              </span>
              <h2 className="font-display font-extrabold text-2xl text-ink mt-1 group-hover:text-indigo-700 transition-colors">
                Mental Well-being
              </h2>
              <p className="text-sm text-ink/70 mt-3 leading-relaxed">
                Understand that mental well-being is an integral part of health. Learn self-care rituals, how to be an empathetic listener for friends in distress, and access 24/7 Tele-MANAS support (14416).
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-borderLight flex items-center justify-between">
              <span className="text-xs font-semibold text-indigo-600">Empathy & Support</span>
              <Link
                to="/learn/mental-health"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-indigo-700 transition-colors"
              >
                Start Learning <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>

          {/* Module 4: Disaster Preparedness */}
          <AnimatedSection delay={0.4} className="p-8 rounded-3xl bg-white border border-borderLight shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Shield className="w-7 h-7" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-mutedText bg-warmCream px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" /> 6 min read
                </span>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Module 04
              </span>
              <h2 className="font-display font-extrabold text-2xl text-ink mt-1 group-hover:text-amber-800 transition-colors">
                Disaster Preparedness
              </h2>
              <p className="text-sm text-ink/70 mt-3 leading-relaxed">
                Simple preparation saves lives. Learn life-saving responses to floods, earthquakes, structural fires, build an interactive 72-hour emergency go-bag, and save a local family communication plan.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-borderLight flex items-center justify-between">
              <span className="text-xs font-semibold text-amber-700">Emergency Go-Bag & Plans</span>
              <Link
                to="/learn/disaster-preparedness"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-amber-700 transition-colors"
              >
                Start Learning <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>

        {/* AWARENESS JOURNEY */}
        <div className="p-8 sm:p-12 rounded-3xl bg-warmCream border border-borderLight mb-20">
          <div className="max-w-2xl mb-8">
            <span className="text-xs uppercase font-bold tracking-wider text-primaryTeal">
              The Lifeline Pathway
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-forest mt-1">
              Your awareness journey
            </h2>
            <p className="text-xs sm:text-sm text-mutedText mt-2">
              Transforming raw curiosity into tangible, community-saving habits in 4 progressive steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-white border border-borderLight">
              <span className="text-xs font-bold text-primaryTeal uppercase">Step 01</span>
              <h3 className="font-display font-bold text-forest text-lg mt-1">Discover</h3>
              <p className="text-xs text-mutedText mt-2 leading-relaxed">
                Explore verified educational articles and recognize that ordinary citizens possess immense potential to help in emergencies.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight">
              <span className="text-xs font-bold text-primaryTeal uppercase">Step 02</span>
              <h3 className="font-display font-bold text-forest text-lg mt-1">Learn</h3>
              <p className="text-xs text-mutedText mt-2 leading-relaxed">
                Understand science-backed safety protocols, CPR fundamentals, emotional first-aid principles, and disaster drills.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight">
              <span className="text-xs font-bold text-primaryTeal uppercase">Step 03</span>
              <h3 className="font-display font-bold text-forest text-lg mt-1">Practice</h3>
              <p className="text-xs text-mutedText mt-2 leading-relaxed">
                Test your instincts through the interactive scenario missions and knowledge quizzes with real-time feedback.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-borderLight">
              <span className="text-xs font-bold text-primaryTeal uppercase">Step 04</span>
              <h3 className="font-display font-bold text-forest text-lg mt-1">Share</h3>
              <p className="text-xs text-mutedText mt-2 leading-relaxed">
                Take the 7-Day Good Deeds Challenge, share verified guidance, and champion Youth Red Cross humanitarian values.
              </p>
            </div>
          </div>
        </div>

        {/* ADDITIONAL AWARENESS TOPICS (Concise, expandable, informative) */}
        <div>
          <div className="max-w-2xl mb-8">
            <span className="text-xs uppercase font-bold tracking-wider text-primaryTeal">
              Extended Curriculum
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-forest mt-1">
              Everyday Civic & Health Awareness
            </h2>
            <p className="text-xs sm:text-sm text-mutedText mt-2">
              Concise modules designed to strengthen everyday public health, hygiene, and civic responsibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Hygiene */}
            <div className="p-6 rounded-2xl bg-white border border-borderLight shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-softMint flex items-center justify-center text-primaryTeal font-bold">
                    01
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-forest text-base">
                      Hygiene & Infection Prevention
                    </h3>
                    <p className="text-xs text-mutedText">WHO clean hands protocol & surface hygiene</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleAdditionalTopic('hygiene')}
                  className="p-1.5 rounded-lg text-mutedText hover:text-forest hover:bg-warmCream transition-colors"
                  aria-label="Expand hygiene details"
                >
                  {expandedTopic === 'hygiene' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

              {expandedTopic === 'hygiene' && (
                <div className="mt-4 pt-4 border-t border-borderLight text-xs sm:text-sm text-ink/80 space-y-2 animate-in fade-in duration-200">
                  <p>
                    Effective hand hygiene with soap and running water for 40–60 seconds remains the single most cost-effective method to disrupt transmission cycles of gastrointestinal and respiratory infections.
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-mutedText">
                    <li>Wash palms, dorsal surfaces, interdigital spaces, and nail beds.</li>
                    <li>Always wash hands before handling food and after using public restrooms or touching communal surfaces.</li>
                    <li>If clean water is temporarily unavailable, use an alcohol-based hand rub with at least 60% alcohol.</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Environment */}
            <div className="p-6 rounded-2xl bg-white border border-borderLight shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-softMint flex items-center justify-center text-primaryTeal font-bold">
                    02
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-forest text-base">
                      Environmental Health & Waste
                    </h3>
                    <p className="text-xs text-mutedText">Source segregation & vector control</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleAdditionalTopic('environment')}
                  className="p-1.5 rounded-lg text-mutedText hover:text-forest hover:bg-warmCream transition-colors"
                  aria-label="Expand environment details"
                >
                  {expandedTopic === 'environment' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

              {expandedTopic === 'environment' && (
                <div className="mt-4 pt-4 border-t border-borderLight text-xs sm:text-sm text-ink/80 space-y-2 animate-in fade-in duration-200">
                  <p>
                    Public health is inseparable from ecosystem stability. Household waste segregation prevents harmful chemical leachates from entering municipal water tables.
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-mutedText">
                    <li>Segregate biodegradable green waste from recyclable dry plastics and hazardous electronic items.</li>
                    <li>Eliminate stagnant water in domestic coolers, pots, and tires to prevent Aedes mosquito breeding (dengue vector).</li>
                    <li>Minimize single-use plastics to reduce microplastic runoff into oceans and local waterways.</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Food Safety */}
            <div className="p-6 rounded-2xl bg-white border border-borderLight shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-softMint flex items-center justify-center text-primaryTeal font-bold">
                    03
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-forest text-base">
                      Food Safety & Nutrition
                    </h3>
                    <p className="text-xs text-mutedText">Clean preparation & preventing foodborne illness</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleAdditionalTopic('food')}
                  className="p-1.5 rounded-lg text-mutedText hover:text-forest hover:bg-warmCream transition-colors"
                  aria-label="Expand food safety details"
                >
                  {expandedTopic === 'food' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

              {expandedTopic === 'food' && (
                <div className="mt-4 pt-4 border-t border-borderLight text-xs sm:text-sm text-ink/80 space-y-2 animate-in fade-in duration-200">
                  <p>
                    WHO Five Keys to Safer Food principles ensure meals nourish rather than sicken: Keep clean, separate raw and cooked, cook thoroughly, keep food at safe temperatures, and use safe water and raw materials.
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-mutedText">
                    <li>Avoid cross-contamination by using dedicated cutting boards for raw meats and produce.</li>
                    <li>Refrigerate perishable leftovers promptly within two hours of cooking.</li>
                    <li>Always boil or filter water when municipal water quality is uncertain during monsoon seasons.</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Volunteerism */}
            <div className="p-6 rounded-2xl bg-white border border-borderLight shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-softMint flex items-center justify-center text-primaryTeal font-bold">
                    04
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-forest text-base">
                      Humanitarian Volunteerism
                    </h3>
                    <p className="text-xs text-mutedText">Youth Red Cross principles & selfless service</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleAdditionalTopic('volunteer')}
                  className="p-1.5 rounded-lg text-mutedText hover:text-forest hover:bg-warmCream transition-colors"
                  aria-label="Expand volunteerism details"
                >
                  {expandedTopic === 'volunteer' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

              {expandedTopic === 'volunteer' && (
                <div className="mt-4 pt-4 border-t border-borderLight text-xs sm:text-sm text-ink/80 space-y-2 animate-in fade-in duration-200">
                  <p>
                    Youth volunteerism builds civic resilience. Guided by the fundamental principles of humanity and impartiality, volunteer work fosters empathy and leadership among collegiate youth.
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-mutedText">
                    <li>Promote health and life protection without discrimination.</li>
                    <li>Offer quiet, consistent service to elderly and vulnerable community members.</li>
                    <li>Engage in campus-level blood donation drives, disaster relief mock drills, and community tutoring.</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
