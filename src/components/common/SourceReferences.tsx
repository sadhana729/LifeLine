import React from 'react';
import { SOURCES_DATA } from '../../data/sources';
import { ExternalLink, ShieldCheck } from 'lucide-react';

interface SourceReferencesProps {
  sourceIds?: string[];
  title?: string;
  className?: string;
}

export const SourceReferences: React.FC<SourceReferencesProps> = ({
  sourceIds,
  title = 'Verified Sources & Scientific References',
  className = '',
}) => {
  const filteredSources = sourceIds && sourceIds.length > 0
    ? SOURCES_DATA.filter(s => sourceIds.includes(s.id))
    : SOURCES_DATA;

  if (filteredSources.length === 0) return null;

  return (
    <div className={`mt-12 p-6 sm:p-8 rounded-3xl bg-warmCream border border-borderLight shadow-sm ${className}`}>
      <div className="flex items-center gap-2.5 mb-3">
        <ShieldCheck className="w-5 h-5 text-primaryTeal shrink-0" />
        <h4 className="font-display font-bold text-forest text-lg">{title}</h4>
      </div>
      <p className="text-xs sm:text-sm text-mutedText mb-5 leading-relaxed">
        Lifeline adheres to strict evidence-based medical and public health accuracy standards. All facts, advice, and instructions on this platform are cross-referenced with accredited statutory and international humanitarian bodies.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredSources.map(source => (
          <a
            key={source.id}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col p-4 rounded-2xl bg-white border border-borderLight hover:border-brightTeal hover:shadow-sm transition-all group"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-primaryTeal px-2 py-0.5 rounded-md bg-softMint">
                {source.topic}
              </span>
              <ExternalLink className="w-4 h-4 text-mutedText group-hover:text-primaryTeal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <h5 className="font-display font-semibold text-ink text-sm sm:text-base mt-2 group-hover:text-forest">
              {source.name}
            </h5>
            <p className="text-xs text-mutedText mt-1 line-clamp-2">
              {source.description}
            </p>
            {source.officialBadge && (
              <span className="text-[11px] font-medium text-forest-light mt-2 italic">
                {source.officialBadge}
              </span>
            )}
          </a>
        ))}
      </div>
    </div>
  );
};
