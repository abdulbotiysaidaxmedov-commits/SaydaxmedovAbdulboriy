import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  titleFallback: string;
  className?: string;
}

export function PortfolioImage({
  src,
  alt,
  titleFallback,
  className = '',
}: PortfolioImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#131C31] to-[#0B1120] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-400">
          <ImageOff className="h-5 w-5" />
        </div>
        <p className="text-sm font-medium text-slate-200">{titleFallback}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0F172A] ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] to-[#16223B]" />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
