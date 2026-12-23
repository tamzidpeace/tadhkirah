import type { SVGProps } from 'react';

export function BrandMark({ className = 'w-6 h-6', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="18" y="18" width="28" height="28" rx="4" stroke="#F4D890" strokeWidth="2.4" />
      <rect
        x="18"
        y="18"
        width="28"
        height="28"
        rx="4"
        transform="rotate(45 32 32)"
        stroke="#F4D890"
        strokeWidth="2.4"
      />
      <circle cx="32" cy="32" r="9" fill="#0B4A38" stroke="#F4D890" strokeWidth="1.6" />
      <path d="M35.5 26.5a6.5 6.5 0 1 0 0 11 5.2 5.2 0 1 1 0-11Z" fill="#F4D890" />
    </svg>
  );
}
