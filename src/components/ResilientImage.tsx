import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export default function ResilientImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#0B1D35] text-[#EAF1F8] border border-[#BFD9F2]/15 p-6 text-center ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 text-[#BFD9F2]/70 mb-2" strokeWidth={1.5} />
        <p className="font-display text-xl italic text-[#EAF1F8]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0B1D35] ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-700 ease-out ${
          loaded ? 'opacity-100' : 'opacity-90'
        } ${className}`}
      />
    </div>
  );
}
