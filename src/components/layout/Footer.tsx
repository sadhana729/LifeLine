import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ExternalLink, PhoneCall, ShieldAlert } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forest text-warmCream border-t border-forest-dark/40 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-forest-light/20">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-4 group">
              <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-brightTeal text-forest font-bold">
                <Heart className="w-4 h-4 fill-forest" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                Lifeline
              </span>
            </Link>
            <p className="text-sm font-semibold text-brightTeal uppercase tracking-wider mb-2">
              Small Actions. Saved Lives.
            </p>
            <p className="text-sm text-warmCream/80 leading-relaxed max-w-sm mb-6">
              A digital humanitarian awareness platform inspired by the Youth Red Cross (YRC), developed for the SSN YRC Mega Online Activity Event 2026. Empowering students with essential health, first-response, and community safety knowledge.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="tel:112"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white border border-white/15 transition-colors"
                title="Emergency Services India"
              >
                <PhoneCall className="w-3.5 h-3.5 text-rose-300" />
                Emergency: Dial 112
              </a>
              <a
                href="tel:14416"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white border border-white/15 transition-colors"
                title="Tele-MANAS Mental Health Helpline"
              >
                <PhoneCall className="w-3.5 h-3.5 text-teal-300" />
                Tele-MANAS: 14416
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-warmCream/75">
              <li>
                <Link to="/" className="hover:text-brightTeal transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-brightTeal transition-colors">Awareness Hub</Link>
              </li>
              <li>
                <Link to="/missions" className="hover:text-brightTeal transition-colors">Interactive Missions</Link>
              </li>
              <li>
                <Link to="/quiz" className="hover:text-brightTeal transition-colors">Awareness Quiz</Link>
              </li>
              <li>
                <Link to="/challenge" className="hover:text-brightTeal transition-colors">7-Day Challenge</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brightTeal transition-colors">About & YRC</Link>
              </li>
            </ul>
          </div>

          {/* Awareness Modules */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Awareness Hub
            </h4>
            <ul className="space-y-2.5 text-sm text-warmCream/75">
              <li>
                <Link to="/learn/first-aid" className="hover:text-brightTeal transition-colors">First Aid Essentials</Link>
              </li>
              <li>
                <Link to="/learn/blood-donation" className="hover:text-brightTeal transition-colors">Blood Donation</Link>
              </li>
              <li>
                <Link to="/learn/mental-health" className="hover:text-brightTeal transition-colors">Mental Well-being</Link>
              </li>
              <li>
                <Link to="/learn/disaster-preparedness" className="hover:text-brightTeal transition-colors">Disaster Preparedness</Link>
              </li>
            </ul>
          </div>

          {/* External Statutory Resources */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Statutory Links
            </h4>
            <ul className="space-y-2.5 text-sm text-warmCream/75">
              <li>
                <a
                  href="https://www.indianredcross.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-brightTeal transition-colors"
                >
                  Indian Red Cross (IRCS)
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href="https://eraktkosh.mohfw.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-brightTeal transition-colors"
                >
                  e-RaktKosh Portal
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href="https://telemanas.mohfw.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-brightTeal transition-colors"
                >
                  Tele-MANAS Support
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href="https://ndma.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-brightTeal transition-colors"
                >
                  NDMA Disaster Portal
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-warmCream/65">
          <div className="max-w-2xl flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Disclaimer:</strong> Lifeline is an independent student educational awareness project inspired by humanitarian and Youth Red Cross themes. It is not an official Red Cross website and does not replace professional medical, mental-health, or emergency services. In any acute medical emergency, immediately contact local emergency services (Dial 112 in India).
            </p>
          </div>
          <div className="shrink-0 text-left md:text-right">
            <p className="font-medium text-warmCream/85">
              Lifeline | Student Awareness Initiative | 2026
            </p>
            <p className="text-[11px] mt-1 text-warmCream/50">
              SSN YRC Mega Online Activity Event 2026
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
