/**
 * CategoryIcon — refined single-stroke line icons for each category.
 * Deliberately monochrome. Inherit currentColor. No emojis.
 */
export function CategoryIcon({ id, className = 'w-6 h-6' }: { id: string; className?: string }) {
  const props = { className, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.6', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (id) {
    case 'phones':
      return <svg {...props}><rect x="7" y="2" width="10" height="20" rx="2.4"/><line x1="11" y1="18.5" x2="13" y2="18.5"/></svg>;
    case 'laptops':
      return <svg {...props}><rect x="4" y="5" width="16" height="10" rx="1.4"/><path d="M2 19h20"/></svg>;
    case 'audio':
      return <svg {...props}><path d="M4 13a8 8 0 0 1 16 0v5a2 2 0 0 1-2 2h-1v-7h3M4 13v5a2 2 0 0 0 2 2h1v-7H4"/></svg>;
    case 'wearables':
      return <svg {...props}><rect x="7" y="6" width="10" height="12" rx="2.4"/><path d="M9 6l1-3h4l1 3M9 18l1 3h4l1-3"/></svg>;
    case 'gaming':
      return <svg {...props}><rect x="3" y="8" width="18" height="10" rx="4"/><line x1="7.5" y1="13" x2="9.5" y2="13"/><line x1="8.5" y1="12" x2="8.5" y2="14"/><circle cx="15" cy="12" r="0.9" fill="currentColor" stroke="none"/><circle cx="17" cy="14" r="0.9" fill="currentColor" stroke="none"/></svg>;
    case 'cameras':
      return <svg {...props}><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13" r="3.2"/></svg>;
    case 'tv':
      return <svg {...props}><rect x="3" y="5" width="18" height="12" rx="1.6"/><path d="M8 21h8M12 17v4"/></svg>;
    case 'accessories':
      return <svg {...props}><path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z"/></svg>;
    default:
      return <svg {...props}><rect x="4" y="4" width="16" height="16" rx="2"/></svg>;
  }
}
