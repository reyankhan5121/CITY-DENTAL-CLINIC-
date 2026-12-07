import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'CITY DENTAL CLINIC',
  loading = 'lazy',
  fetchPriority = 'auto',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#102C46] via-[#1B3E5E] to-[#102C46] text-white p-6 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-80"
        >
          <rect
            x="2"
            y="2"
            width="32"
            height="32"
            rx="8"
            stroke="#C6A66B"
            strokeWidth="1.2"
          />
          <path
            d="M12.7 10.5C10.1 10.5 8.6 12.7 8.8 15.6C9 18.6 10.4 20.6 11.4 24.4C11.9 26.2 12.9 27.3 13.8 27.2C14.7 27.1 15.2 25.4 15.8 23.2C16.3 21.4 17 20.6 18 20.6C19 20.6 19.7 21.4 20.2 23.2C20.8 25.4 21.3 27.1 22.2 27.2C23.1 27.3 24.1 26.2 24.6 24.4C25.6 20.6 27 18.6 27.2 15.6C27.4 12.7 25.9 10.5 23.3 10.5C21.6 10.5 20.4 11.4 19.2 11.8C18.4 12.05 17.6 12.05 16.8 11.8C15.6 11.4 14.4 10.5 12.7 10.5Z"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-serif text-sm tracking-wide text-[#DFC89A]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
