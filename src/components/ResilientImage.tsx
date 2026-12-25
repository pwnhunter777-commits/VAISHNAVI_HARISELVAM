import { useState } from 'react';
import { FlaskConical } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  fallbackLabel = 'Pharmaceutical Visual',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E8F1F8] via-[#F8FAFC] to-[#CCFBF1]/60 dark:from-slate-800 dark:via-[#111B2E] dark:to-teal-950/60 text-[#0B4F8A] dark:text-sky-400 p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <FlaskConical className="w-8 h-8 mb-3 opacity-70" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#E8F1F8]/50 dark:bg-slate-800 ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
