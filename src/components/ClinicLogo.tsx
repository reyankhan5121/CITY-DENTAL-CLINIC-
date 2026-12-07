interface ClinicLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

export function ClinicLogo({ variant = 'dark', size = 'md' }: ClinicLogoProps) {
  const isLight = variant === 'light';
  const strokePrimary = isLight ? '#FFFFFF' : '#102C46';
  const strokeAccent = '#C6A66B';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none">
      <svg
        width={size === 'sm' ? 28 : 32}
        height={size === 'sm' ? 28 : 32}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimalist architectural frame */}
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="8"
          stroke={strokeAccent}
          strokeWidth="1.25"
          strokeOpacity={isLight ? '0.65' : '0.75'}
        />
        {/* Sculpted minimalist continuous-line tooth emblem */}
        <path
          d="M12.7 10.5C10.1 10.5 8.6 12.7 8.8 15.6C9 18.6 10.4 20.6 11.4 24.4C11.9 26.2 12.9 27.3 13.8 27.2C14.7 27.1 15.2 25.4 15.8 23.2C16.3 21.4 17 20.6 18 20.6C19 20.6 19.7 21.4 20.2 23.2C20.8 25.4 21.3 27.1 22.2 27.2C23.1 27.3 24.1 26.2 24.6 24.4C25.6 20.6 27 18.6 27.2 15.6C27.4 12.7 25.9 10.5 23.3 10.5C21.6 10.5 20.4 11.4 19.2 11.8C18.4 12.05 17.6 12.05 16.8 11.8C15.6 11.4 14.4 10.5 12.7 10.5Z"
          stroke={strokePrimary}
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Delicate gold specular arc */}
        <path
          d="M12.3 14.1C12.9 13.4 13.8 13.1 14.7 13.2"
          stroke={strokeAccent}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-serif font-semibold tracking-[0.06em] whitespace-nowrap shrink-0 ${
          size === 'sm' ? 'text-[15px]' : 'text-[16px] sm:text-[17px]'
        } ${isLight ? 'text-white' : 'text-[#102C46]'}`}
      >
        CITY DENTAL CLINIC
      </span>
    </span>
  );
}
