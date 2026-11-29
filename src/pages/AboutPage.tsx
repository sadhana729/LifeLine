import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  BookOpen,
  Shield,
  Users,
  Award,
  ExternalLink,
  ShieldAlert,
  GraduationCap
} from 'lucide-react';
import { SourceReferences } from '../components/common/SourceReferences';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HERO */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-primaryTeal px-3 py-1 rounded-full bg-softMint">
            THE IDEA BEHIND LIFELINE
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-forest tracking-tight mt-4">
            Awareness is a form of care.
          </h1>
          <p className="text-base sm:text-lg text-ink/80 mt-3 leading-relaxed">
            Lifeline is an independent, student-created digital humanitarian awareness experience inspired by Youth Red Cross (YRC) themes, built for the <strong>SSN YRC Mega Online Activity Event 2026</strong>.
          </p>
        </div>

        {/* SECTION 1: WHY LIFELINE? */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-white border border-borderLight shadow-sm space-y-4">
          <h2 className="font-display font-bold text-2xl text-forest">
            Why Lifeline?
          </h2>
          <p className="text-sm text-ink/80 leading-relaxed">
            Awareness is more than simply reading about an emergency or social challenge. It is understanding how credible information guides real-time human decisions, dispels harmful medical myths, and empowers ordinary students to become dependable community pillars.
          </p>
          <p className="text-sm text-ink/80 leading-relaxed">
            In times of crisis, seconds count. Whether cooling a severe burn, responding to a friend going through emotional distress, knowing how to safely avoid flash flood currents, or dispelling blood donation fears—knowing what to do transforms panic into calm, life-saving action.
          </p>
        </div>

        {/* SECTION 2: OUR GUIDING PRINCIPLES */}
        <div className="mb-14">
          <div className="mb-6">
            <span className="text-xs uppercase font-bold tracking-wider text-primaryTeal">
              Project Ethos
            </span>
            <h2 className="font-display font-bold text-2xl text-forest mt-1">
              The Four Lifeline Principles
            </h2>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Humanitarian values that guide every article, mission, and quiz on this platform.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-white border border-borderLight shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-softCoral text-rose-700 flex items-center justify-center font-bold mb-3">
                <Heart className="w-5 h-5 fill-rose-100" />
              </div>
              <h3 className="font-display font-bold text-forest text-lg">Humanity</h3>
              <p className="text-xs sm:text-sm text-mutedText mt-2 leading-relaxed">
                Recognize the inherent dignity of every human being. Act with compassion to prevent and alleviate human suffering wherever it is found.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-borderLight shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-softMint text-primaryTeal flex items-center justify-center font-bold mb-3">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-forest text-lg">Knowledge</h3>
              <p className="text-xs sm:text-sm text-mutedText mt-2 leading-relaxed">
                Rely strictly on credible, evidence-based scientific guidance and remain humble and continuous in learning life-saving protocols.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-borderLight shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-softYellow text-amber-800 flex items-center justify-center font-bold mb-3">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-forest text-lg">Responsibility</h3>
              <p className="text-xs sm:text-sm text-mutedText mt-2 leading-relaxed">
                Make thoughtful, measured choices. Always act within your training, avoid unsafe heroics, and prioritize professional medical dispatch.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-borderLight shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-softBlue text-indigo-700 flex items-center justify-center font-bold mb-3">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-forest text-lg">Community</h3>
              <p className="text-xs sm:text-sm text-mutedText mt-2 leading-relaxed">
                Nurture peer solidarity, voluntary service, and mutual support across college campuses, neighborhoods, and society at large.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 3: ABOUT YOUTH RED CROSS (YRC) */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-warmCream border border-borderLight shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-6 h-6 text-primaryTeal" />
            <h2 className="font-display font-bold text-2xl text-forest">
              About Youth Red Cross (YRC)
            </h2>
          </div>
          <p className="text-sm text-ink/85 leading-relaxed">
            The Youth Red Cross (YRC) is an integral youth wing of the Indian Red Cross Society (IRCS), established to instill a sense of discipline, humanitarian service, and civic leadership among students in colleges and universities across the nation.
          </p>
          <p className="text-sm text-ink/85 leading-relaxed">
            Guided by the core motto of <strong>Health, Service, and Friendship</strong>, YRC activities empower young volunteers to spearhead voluntary blood donation drives, health and hygiene awareness camps, disaster management preparedness, and compassionate community outreach.
          </p>
          <div className="pt-2">
            <a
              href="https://www.indianredcross.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-primaryTeal underline"
            >
              Learn more at Indian Red Cross Society Official Portal
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* SECTION 4: STATUTORY DISCLAIMER & TRANSPARENCY */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-rose-50/70 border border-rose-200 text-rose-950 space-y-3">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-lg text-rose-950">
                Institutional Independence & Transparency
              </h3>
              <p className="text-xs sm:text-sm text-rose-900/85 mt-1 leading-relaxed">
                Lifeline is an independent educational web application built specifically for the <strong>SSN YRC Mega Online Activity Event 2026</strong>. It is not an official branch, subsidiary, or formal commercial representative of the International Federation of Red Cross and Red Crescent Societies (IFRC) or the Indian Red Cross Society (IRCS).
              </p>
              <p className="text-xs sm:text-sm text-rose-900/85 mt-2 leading-relaxed">
                No part of this website is intended to provide professional medical diagnoses or emergency triage. For acute emergencies anywhere in India, dial <strong>112</strong> immediately. For mental health support, reach out to Tele-MANAS at <strong>14416</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* CENTRAL SOURCE DIRECTORY */}
        <SourceReferences title="Lifeline Central Knowledge Citations" />
      </div>
    </div>
  );
};
