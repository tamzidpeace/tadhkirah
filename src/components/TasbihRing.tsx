interface TasbihRingProps {
  count: number;
  target: number;
}

const RADIUS = 134;

/** One bead per count, starting from the leader bead at the top, like a real tasbih. */
export function TasbihRing({ count, target }: TasbihRingProps) {
  const beadRadius = Math.min(8.5, ((Math.PI * RADIUS) / (target + 1)) * 0.82);

  return (
    <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <circle cx="150" cy="150" r={RADIUS} fill="none" stroke="var(--gold-border-soft)" />
      <path d="M150 2 L158 16 L150 30 L142 16 Z" fill="var(--gold)" />
      {Array.from({ length: target }, (_, i) => {
        const angle = ((i + 1) / (target + 1)) * Math.PI * 2 - Math.PI / 2;
        return (
          <circle
            key={i}
            cx={150 + RADIUS * Math.cos(angle)}
            cy={150 + RADIUS * Math.sin(angle)}
            r={beadRadius}
            className="tasbih-bead"
            fill={i < count ? 'var(--gold)' : 'var(--bead-empty)'}
          />
        );
      })}
    </svg>
  );
}
