import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Learn', path: '/learn' },
  { name: 'Missions', path: '/missions' },
  { name: 'Quiz', path: '/quiz' },
  { name: 'Challenge', path: '/challenge' },
  { name: 'About', path: '/about' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-warmCream/95 backdrop-blur-md shadow-sm border-b border-borderLight py-3'
          : 'bg-warmCream/80 backdrop-blur-sm py-4.5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Symbol */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-primaryTeal rounded-lg px-1"
            aria-label="Lifeline Home"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-forest text-warmCream shadow-inner group-hover:bg-primaryTeal transition-colors">
              {/* Unique care pulse node icon */}
              <Heart className="w-4.5 h-4.5 text-brightTeal group-hover:scale-110 transition-transform" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-brightTeal ring-2 ring-warmCream animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-xl tracking-tight text-forest leading-none">
                Lifeline
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-mutedText mt-0.5">
                Small Actions. Saved Lives.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Main Navigation">
            {NAV_LINKS.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => {
                  const isCurrent = link.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.path);
                  return `px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                    isCurrent
                      ? 'text-forest bg-softMint font-semibold'
                      : 'text-ink/80 hover:text-forest hover:bg-black/5'
                  }`;
                }}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/learn"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-forest hover:bg-forest-light text-white shadow-sm transition-all active:scale-95"
            >
              Start Learning
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-forest hover:bg-softMint transition-colors focus:outline-none focus:ring-2 focus:ring-primaryTeal"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-borderLight bg-warmCream px-4 pt-3 pb-6 animate-in slide-in-from-top-4 duration-200 shadow-lg">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => {
                  const isCurrent = link.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.path);
                  return `px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                    isCurrent
                      ? 'text-forest bg-softMint font-semibold'
                      : 'text-ink/80 hover:bg-black/5'
                  }`;
                }}
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-borderLight mt-2">
              <Link
                to="/learn"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-forest text-white font-medium text-sm shadow"
              >
                Start Learning
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
