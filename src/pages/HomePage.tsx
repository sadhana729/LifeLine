import React from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Droplets,
  Brain,
  Shield,
  BookOpen,
  HandHeart,
  HeartHandshake,
  ArrowRight,
  Sparkles,
  HelpCircle,
  CalendarCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { AnimatedSection } from '../components/common/AnimatedSection';

export const HomePage: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* SECTION 1: HERO */}
      <section className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 border-b border-borderLight/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-softMint border border-brightTeal/30 text-xs font-bold tracking-widest text-primaryTeal uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                AWARENESS. ACTION. HUMANITY.
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-forest tracking-tight leading-[1.12]">
                One Small Action.{' '}
                <span className="text-primaryTeal bg-gradient-to-r from-primaryTeal to-brightTeal bg-clip-text text-transparent">
                  A World of Impact.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-ink/80 leading-relaxed max-w-2xl font-normal">
                Knowledge can save lives. Compassion can change them. Discover practical ways to help, learn essential awareness skills, and become someone your community can count on.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link to="/learn">
                  <Button size="lg" variant="primary" icon={<BookOpen className="w-4.5 h-4.5" />}>
                    Explore Awareness
                  </Button>
                </Link>
                <Link to="/missions">
                  <Button size="lg" variant="secondary" icon={<ArrowRight className="w-4.5 h-4.5" />}>
                    Take a Mission
                  </Button>
                </Link>
              </div>

              <p className="text-xs sm:text-sm text-mutedText flex items-center gap-2 pt-1">
                <CheckCircle2 className="w-4 h-4 text-brightTeal shrink-0" />
                Learn at your pace. Make a difference in your own way.
              </p>
            </div>

            {/* Right Visual Composition */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Background organic glow */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-softMint via-softCoral/20 to-softBlue rounded-3xl blur-2xl opacity-70 -z-10" />

                {/* Main Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-xl border border-borderLight relative space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-borderLight">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-forest flex items-center justify-center text-white shadow-sm">
                        <HeartPulse className="w-5 h-5 text-brightTeal" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-ink text-sm sm:text-base">
                          Lifeline Community Node
                        </h3>
                        <p className="text-xs text-mutedText">Youth Red Cross Inspired</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                      Live Event 2026
                    </span>
                  </div>

                  {/* Core Quote Box */}
                  <div className="p-4 rounded-2xl bg-warmCream border border-borderLight text-xs sm:text-sm text-ink/85 italic leading-relaxed">
                    “You don’t need to be a hero to save a life. You just need to know what to do.”
                  </div>

                  {/* Metric Stat Strip */}
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3 rounded-2xl bg-softMint/70 border border-borderLight">
                      <div className="font-display font-extrabold text-forest text-lg">112</div>
                      <div className="text-[11px] text-mutedText font-medium mt-0.5">Emergency SOS</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-softCoral/50 border border-borderLight">
                      <div className="font-display font-extrabold text-rose-800 text-lg">14416</div>
                      <div className="text-[11px] text-mutedText font-medium mt-0.5">Tele-MANAS</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-softYellow/60 border border-borderLight">
                      <div className="font-display font-extrabold text-amber-900 text-lg">7 Days</div>
                      <div className="text-[11px] text-mutedText font-medium mt-0.5">Action Sprint</div>
                    </div>
                  </div>

                  {/* Floating Action Badge */}
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-forest text-white shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <HandHeart className="w-5 h-5 text-brightTeal" />
                      <span className="text-xs font-semibold">Ready to test your response?</span>
                    </div>
                    <Link
                      to="/quiz"
                      className="text-xs font-bold px-3 py-1.5 rounded-lg bg-brightTeal hover:bg-brightTeal/90 text-forest transition-colors"
                    >
                      Quiz →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE PURPOSE (KNOW, ACT, HELP) */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-forest tracking-tight">
            Awareness is the first step. Action is the next.
          </h2>
          <p className="text-sm sm:text-base text-mutedText mt-3 leading-relaxed">
            Every day, people face emergencies, health challenges, and social issues. Knowing how to respond, when to seek help, and how to support others makes a meaningful difference.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Card 1: KNOW */}
          <AnimatedSection delay={0.1} className="p-7 rounded-3xl bg-white border border-borderLight card-hover flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-softMint flex items-center justify-center text-primaryTeal mb-5">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-forest mb-2">
                KNOW
              </h3>
              <p className="text-sm text-ink/75 leading-relaxed">
                Learn practical, reliable information about health, safety, and humanitarian issues based on verified guidance.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-borderLight text-xs font-semibold text-primaryTeal flex items-center gap-1">
              Evidence-based insights
            </div>
          </AnimatedSection>

          {/* Card 2: ACT */}
          <AnimatedSection delay={0.2} className="p-7 rounded-3xl bg-white border border-borderLight card-hover flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-softCoral flex items-center justify-center text-rose-700 mb-5">
                <HandHeart className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-forest mb-2">
                ACT
              </h3>
              <p className="text-sm text-ink/75 leading-relaxed">
                Use what you learn in everyday situations and make thoughtful, responsible decisions when seconds matter.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-borderLight text-xs font-semibold text-rose-700 flex items-center gap-1">
              Calm, decisive action
            </div>
          </AnimatedSection>

          {/* Card 3: HELP */}
          <AnimatedSection delay={0.3} className="p-7 rounded-3xl bg-white border border-borderLight card-hover flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-softBlue flex items-center justify-center text-indigo-700 mb-5">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-forest mb-2">
                HELP
              </h3>
              <p className="text-sm text-ink/75 leading-relaxed">
                Support people around you with compassion, dignity, and civic responsibility without expecting anything in return.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-borderLight text-xs font-semibold text-indigo-700 flex items-center gap-1">
              Community volunteerism
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SECTION 3: EXPLORE AWARENESS TOPICS */}
      <section className="py-16 sm:py-20 bg-warmCream/60 border-y border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-primaryTeal px-3 py-1 rounded-full bg-softMint">
                Core Modules
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-forest tracking-tight mt-3">
                Knowledge that matters.
              </h2>
              <p className="text-sm sm:text-base text-mutedText mt-2">
                Explore the essentials. Start with what matters most.
              </p>
            </div>
            <Link to="/learn" className="text-sm font-semibold text-primaryTeal hover:text-forest flex items-center gap-1.5">
              View All Topics <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: First Aid */}
            <div className="p-6 rounded-3xl bg-white border border-borderLight card-hover flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-red-600 mb-1">Emergency</div>
                <h3 className="font-display font-bold text-lg text-ink group-hover:text-red-700 transition-colors">
                  First Aid Essentials
                </h3>
                <p className="text-xs sm:text-sm text-mutedText mt-2 leading-relaxed">
                  Learn how to recognize emergencies, respond safely, and seek the right help in time.
                </p>
              </div>
              <Link to="/learn/first-aid" className="mt-6 pt-4 border-t border-borderLight flex items-center justify-between text-xs font-bold text-red-600 group-hover:translate-x-0.5 transition-transform">
                <span>Learn First Aid</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 2: Blood Donation */}
            <div className="p-6 rounded-3xl bg-white border border-borderLight card-hover flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Droplets className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-rose-600 mb-1">Voluntary Care</div>
                <h3 className="font-display font-bold text-lg text-ink group-hover:text-rose-700 transition-colors">
                  The Gift of Blood
                </h3>
                <p className="text-xs sm:text-sm text-mutedText mt-2 leading-relaxed">
                  Discover the importance of voluntary blood donation and separate scientific facts from myths.
                </p>
              </div>
              <Link to="/learn/blood-donation" className="mt-6 pt-4 border-t border-borderLight flex items-center justify-between text-xs font-bold text-rose-600 group-hover:translate-x-0.5 transition-transform">
                <span>Explore Blood Donation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 3: Mental Health */}
            <div className="p-6 rounded-3xl bg-white border border-borderLight card-hover flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Brain className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">Well-being</div>
                <h3 className="font-display font-bold text-lg text-ink group-hover:text-indigo-700 transition-colors">
                  Mental Well-being
                </h3>
                <p className="text-xs sm:text-sm text-mutedText mt-2 leading-relaxed">
                  Understand emotional well-being and learn how to support someone with non-judgmental empathy.
                </p>
              </div>
              <Link to="/learn/mental-health" className="mt-6 pt-4 border-t border-borderLight flex items-center justify-between text-xs font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                <span>Explore Mental Health</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 4: Disaster Preparedness */}
            <div className="p-6 rounded-3xl bg-white border border-borderLight card-hover flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Shield className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">Resilience</div>
                <h3 className="font-display font-bold text-lg text-ink group-hover:text-amber-800 transition-colors">
                  Ready Before It Happens
                </h3>
                <p className="text-xs sm:text-sm text-mutedText mt-2 leading-relaxed">
                  Prepare yourself and your family for natural emergencies through simple planning and go-bags.
                </p>
              </div>
              <Link to="/learn/disaster-preparedness" className="mt-6 pt-4 border-t border-borderLight flex items-center justify-between text-xs font-bold text-amber-700 group-hover:translate-x-0.5 transition-transform">
                <span>Get Prepared</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE MISSION PREVIEW */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-forest text-warmCream p-8 sm:p-12 relative overflow-hidden shadow-lg">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primaryTeal/30 rounded-full blur-3xl -z-0" />

          <div className="relative z-10 max-w-3xl">
            <span className="text-xs uppercase font-bold tracking-widest text-brightTeal px-3 py-1 rounded-full bg-white/10 border border-white/15">
              Mission: You Decide
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight mt-4">
              What would you do?
            </h2>
            <p className="text-sm sm:text-base text-warmCream/80 mt-2">
              Real-life situations. Thoughtful decisions. Better preparedness.
            </p>

            <div className="mt-8 p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
                <AlertCircle className="w-4 h-4" />
                Scenario Flashpoint
              </div>
              <p className="text-sm sm:text-base font-medium text-white leading-relaxed">
                “You notice someone collapse in a crowded auditorium aisle. People around them are panicking and trying to pour cold water into their mouth. What should your first response be?”
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/missions">
                <Button size="lg" variant="primary" className="bg-brightTeal hover:bg-brightTeal/90 text-forest font-bold">
                  Enter the Mission
                </Button>
              </Link>
              <span className="text-xs text-warmCream/70">
                5 real-world interactive scenarios available
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: QUIZ PREVIEW */}
      <section className="py-16 sm:py-20 bg-white border-y border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs uppercase font-bold tracking-widest text-primaryTeal px-3 py-1 rounded-full bg-softMint">
                Test Your Knowledge
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-forest tracking-tight">
                How aware are you?
              </h2>
              <p className="text-sm sm:text-base text-ink/75 leading-relaxed">
                Put your awareness knowledge to the test. Answer 10 randomly drawn questions, learn from detailed explanations, and see how much you know about first aid, health, and civic safety.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-xs sm:text-sm text-mutedText">
                <div className="flex items-center gap-2 font-semibold text-ink">
                  <HelpCircle className="w-4 h-4 text-primaryTeal" />
                  10 Questions per Attempt
                </div>
                <div className="flex items-center gap-2 font-semibold text-ink">
                  <Sparkles className="w-4 h-4 text-primaryTeal" />
                  25+ Curated Pool
                </div>
                <div className="flex items-center gap-2 font-semibold text-ink">
                  <CheckCircle2 className="w-4 h-4 text-primaryTeal" />
                  3–5 Minutes
                </div>
              </div>

              <div className="pt-4">
                <Link to="/quiz">
                  <Button size="lg" variant="primary" icon={<ArrowRight className="w-4 h-4" />}>
                    Take the Quiz
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 sm:p-8 rounded-3xl bg-warmCream border border-borderLight shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-borderLight">
                  <span className="text-xs font-bold uppercase tracking-wider text-primaryTeal">Interactive Scoring</span>
                  <span className="text-xs font-medium text-mutedText">Instant Feedback</span>
                </div>
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-white border border-borderLight text-xs text-ink flex items-center justify-between">
                    <span>First Aid & CPR Basics</span>
                    <span className="text-brightTeal font-bold">Verified</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-borderLight text-xs text-ink flex items-center justify-between">
                    <span>Voluntary Blood Safety</span>
                    <span className="text-brightTeal font-bold">Verified</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-borderLight text-xs text-ink flex items-center justify-between">
                    <span>Tele-MANAS & Crisis Care</span>
                    <span className="text-brightTeal font-bold">Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: 7-DAY CHALLENGE PREVIEW */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-primaryTeal px-3 py-1 rounded-full bg-softMint">
            Community Habit
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-forest tracking-tight mt-3">
            Seven days. Seven small acts.
          </h2>
          <p className="text-sm sm:text-base text-mutedText mt-2">
            Make kindness a habit. Take on a week of simple, self-paced actions that make your community a little better.
          </p>
        </div>

        {/* 3 Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="p-6 rounded-3xl bg-white border border-borderLight shadow-sm">
            <span className="text-xs font-bold text-primaryTeal uppercase tracking-wider">Day 1</span>
            <h4 className="font-display font-bold text-lg text-ink mt-1">The Helping Hand</h4>
            <p className="text-xs sm:text-sm text-mutedText mt-2 leading-relaxed">
              Offer proactive help to someone who could use an extra hand today—on campus, at home, or on transit.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-borderLight shadow-sm">
            <span className="text-xs font-bold text-primaryTeal uppercase tracking-wider">Day 2</span>
            <h4 className="font-display font-bold text-lg text-ink mt-1">The Listening Ear</h4>
            <p className="text-xs sm:text-sm text-mutedText mt-2 leading-relaxed">
              Give someone 15 minutes of undivided, empathetic attention without interrupting or giving quick fixes.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-borderLight shadow-sm">
            <span className="text-xs font-bold text-primaryTeal uppercase tracking-wider">Day 3</span>
            <h4 className="font-display font-bold text-lg text-ink mt-1">The Knowledge Step</h4>
            <p className="text-xs sm:text-sm text-mutedText mt-2 leading-relaxed">
              Save 112 & 14416 on speed dial, or review correct thermal burn cooling instructions.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link to="/challenge">
            <Button size="lg" variant="primary" icon={<CalendarCheck className="w-4 h-4" />}>
              Start Your Challenge
            </Button>
          </Link>
        </div>
      </section>

      {/* SECTION 7: IMPACT MESSAGE */}
      <section className="py-20 bg-gradient-to-br from-forest via-forest-light to-primaryTeal text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
            You don’t have to do something extraordinary to make a difference.
          </h2>
          <p className="text-base sm:text-lg text-warmCream/90 max-w-2xl mx-auto leading-relaxed">
            Sometimes it begins with knowing what to do. Sometimes it begins with listening. Sometimes it begins with one small act.
          </p>
          <div className="pt-4">
            <Link to="/learn">
              <Button size="lg" className="bg-brightTeal hover:bg-brightTeal/90 text-forest font-bold">
                Start With One Step
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
