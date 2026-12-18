import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  title,
  className = '',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2F0EC] via-[#ECE8E1] to-[#E5DFD5] text-[#5C5852] p-6 text-center ${className}`}
      >
        <Sprout className="w-7 h-7 text-[#1B4332] mb-2" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-display text-lg font-semibold text-[#181715]">
          {title || 'ANSHAAL NATURALS'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
