import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { animate, motion, useReducedMotion, type AnimationPlaybackControls } from 'framer-motion';
import { FACING_FRONT, facing, toAxisAngle, turnByDrag, type Orientation } from '../utils/rotation';
import { sfx } from '../utils/sfx';
import { formatSource, randomName } from '../data/names';
import type { Language } from '../types/tadhkirah';

interface Card3DProps {
  /** While true the card is a solid object that dragging turns in any direction */
  active: boolean;
  language: Language;
  soundEnabled: boolean;
  children: ReactNode;
}

const FULL_TURN_PX = 360 / 0.55;
const SOLID_SCALE = 0.72;
const EDGE_LAYERS = [-6, -4, -2, 0, 2, 4, 6];

export function Card3D({ active, language, soundEnabled, children }: Card3DProps) {
  const reducedMotion = useReducedMotion();
  const patternId = useId();
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const orientation = useRef<Orientation>(FACING_FRONT);
  const scale = useRef(1);
  const running = useRef<AnimationPlaybackControls[]>([]);
  // Stays true until the card has turned back to the front
  const [solid, setSolid] = useState(false);
  const [divineName, setDivineName] = useState(randomName);

  const draw = () => {
    const body = bodyRef.current;
    if (!body) return;
    const { x, y, z, angle } = toAxisAngle(orientation.current);
    // Rises as it shrinks, leaving room for the controls below
    body.style.transform = `translateY(${(scale.current - 1) * 130}px) scale3d(${scale.current}, ${scale.current}, ${scale.current}) rotate3d(${x}, ${y}, ${z}, ${angle}deg)`;
    body.style.setProperty('--shade', String((1 - facing(orientation.current)) * 0.55));
  };

  const stop = () => {
    running.current.forEach((a) => a.stop());
    running.current = [];
  };

  /** Turns by a distance over time, as if a finger had dragged that far. */
  const glide = (dx: number, dy: number, duration: number, ease: 'easeOut' | 'easeInOut') => {
    let done = 0;
    return animate(0, 1, {
      duration,
      ease,
      onUpdate: (p) => {
        orientation.current = turnByDrag(orientation.current, dx * (p - done), dy * (p - done));
        sfx.turn(soundEnabled, Math.hypot(dx, dy) * (p - done));
        done = p;
        draw();
      },
    });
  };

  const scaleTo = (value: number) =>
    animate(scale.current, value, {
      duration: reducedMotion ? 0 : 0.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        scale.current = v;
        draw();
      },
    });

  useEffect(() => {
    if (active) {
      setSolid(true);
      sfx.reveal(soundEnabled);
      setDivineName(randomName());
      running.current = [scaleTo(SOLID_SCALE)];
      // A turn and a half shows what the mode does and ends on the name; touching the card takes over at once
      if (!reducedMotion) running.current.push(glide(FULL_TURN_PX * 1.5, 0, 2.2, 'easeInOut'));
      return stop;
    }
    if (!solid) return;
    sfx.close(soundEnabled);

    const { x, y, z, angle } = toAxisAngle(orientation.current);
    const back = animate(angle, 0, {
      duration: reducedMotion ? 0 : 0.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (a) => {
        const half = (a * Math.PI) / 360;
        const length = Math.hypot(x, y, z) || 1;
        const s = Math.sin(half) / length;
        orientation.current = [Math.cos(half), x * s, y * s, z * s];
        draw();
      },
      onComplete: () => {
        orientation.current = FACING_FRONT;
        scale.current = 1;
        bodyRef.current?.style.removeProperty('transform');
        setSolid(false);
      },
    });
    running.current = [scaleTo(1), back];
    return stop;
    // Only entering or leaving the mode starts these animations
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <motion.div
      className={`h-full w-full ${solid ? 'card-3d' : ''} ${active ? 'cursor-grab active:cursor-grabbing' : ''}`}
      style={{ touchAction: active ? 'none' : undefined }}
      onPointerDown={() => {
        if (active) stop();
      }}
      onPan={(_e, info) => {
        if (!active) return;
        scale.current = SOLID_SCALE;
        orientation.current = turnByDrag(orientation.current, info.delta.x, info.delta.y);
        sfx.turn(soundEnabled, Math.hypot(info.delta.x, info.delta.y));
        draw();
      }}
      onPanEnd={(_e, info) => {
        if (!active || reducedMotion) return;
        running.current = [glide(info.velocity.x * 0.35, info.velocity.y * 0.35, 1.3, 'easeOut')];
      }}
    >
      <div ref={bodyRef} className="card-3d-body h-full w-full">
        <div className="card-3d-front h-full w-full">{children}</div>
        {solid && (
          <>
            {EDGE_LAYERS.map((depth) => (
              <div key={depth} className="card-3d-edge" style={{ transform: `translateZ(${depth}px)` }} />
            ))}
            <div className="card-3d-back">
              <svg aria-hidden="true" className="absolute inset-0 h-full w-full" style={{ color: 'var(--gold)', opacity: 0.32 }}>
                <pattern id={patternId} width="56" height="56" patternUnits="userSpaceOnUse">
                  <g fill="none" stroke="currentColor">
                    <rect x="14" y="14" width="28" height="28" />
                    <rect x="14" y="14" width="28" height="28" transform="rotate(45 28 28)" />
                    <path d="M28 0V8.2M28 47.8V56M0 28H8.2M47.8 28H56" />
                  </g>
                </pattern>
                <rect width="100%" height="100%" fill={`url(#${patternId})`} />
              </svg>
              <div className="card-3d-name">
                <p dir="rtl" lang="ar" className="card-3d-name-arabic">
                  {divineName.arabic}
                </p>
                <p className="text-2xl font-bold">{divineName.transliteration[language]}</p>
                <p className="text-xl" style={{ color: 'var(--ink-secondary)' }}>
                  {divineName.meaning[language]}
                </p>
                <p className="text-base" style={{ color: 'var(--gold-bright)' }}>
                  {formatSource(divineName.source, language)}
                </p>
                {divineName.practice && (
                  <div className="card-3d-name-practice">
                    <p>{divineName.practice.text[language]}</p>
                    <p style={{ color: 'var(--gold-bright)' }}>
                      {formatSource(divineName.practice.source, language)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
