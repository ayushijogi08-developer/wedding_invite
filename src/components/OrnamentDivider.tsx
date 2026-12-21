export function OrnamentDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 py-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
      <svg
        width="34"
        height="18"
        viewBox="0 0 34 18"
        fill="none"
        className="text-sage"
      >
        {/* Left sage leaf */}
        <path
          d="M14 9C10 6 5.5 6 2 9C5.5 12 10 12 14 9Z"
          fill="rgba(138, 162, 122, 0.28)"
          stroke="#8AA27A"
          strokeWidth="1"
        />
        {/* Right sage leaf */}
        <path
          d="M20 9C24 6 28.5 6 32 9C28.5 12 24 12 20 9Z"
          fill="rgba(138, 162, 122, 0.28)"
          stroke="#8AA27A"
          strokeWidth="1"
        />
        {/* Center gold & blush blossom */}
        <circle cx="17" cy="9" r="3.2" fill="#F4C7B5" stroke="#C9A24B" strokeWidth="1" />
        <circle cx="17" cy="9" r="1.2" fill="#C9A24B" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}
