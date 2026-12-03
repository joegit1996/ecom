import { ReactNode } from 'react';

export function Marquee({ children, className, fast }: { children: ReactNode; className?: string; fast?: boolean }) {
  return (
    <div className={`flex overflow-hidden whitespace-nowrap ${className ?? ''}`}>
      <div className={`inline-flex ${fast ? 'animate-marquee-fast' : 'animate-marquee'} shrink-0`}>{children}{children}</div>
    </div>
  );
}
