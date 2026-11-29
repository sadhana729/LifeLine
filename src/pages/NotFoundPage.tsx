import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/common/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 py-20">
      <div className="max-w-md w-full text-center">
        <span className="text-xs uppercase font-bold tracking-widest text-primaryTeal px-3 py-1 rounded-full bg-softMint">
          Error 404
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-forest mt-4 mb-3">
          Page Not Found
        </h1>
        <p className="text-mutedText text-sm sm:text-base leading-relaxed mb-8">
          The awareness path you are looking for does not exist or may have been relocated. Every journey begins with a first step.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/" className="w-full sm:w-auto">
            <Button variant="primary" icon={<Home className="w-4 h-4" />}>
              Back to Home
            </Button>
          </Link>
          <Link to="/learn" className="w-full sm:w-auto">
            <Button variant="secondary" icon={<ArrowLeft className="w-4 h-4" />}>
              Explore Awareness Hub
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
