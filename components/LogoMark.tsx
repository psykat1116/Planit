interface LogoMarkProps {
  className?: string;
}

/** Two board columns that read as a "P". The stem follows the text color. */
const LogoMark = ({ className }: LogoMarkProps) => {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="4" y="3" width="8.5" height="26" rx="3" fill="currentColor" />
      <path
        d="M18 3h2a8.5 8.5 0 0 1 0 17h-2a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"
        className="fill-brand"
      />
    </svg>
  );
};

export default LogoMark;
