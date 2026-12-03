export type PhoneBrand = 'apple' | 'samsung' | 'google' | 'nothing' | 'oneplus' | 'xiaomi' | 'honor' | 'generic';

export function brandKey(name: string): PhoneBrand {
  const n = name.toLowerCase();
  if (n.includes('apple')) return 'apple';
  if (n.includes('samsung')) return 'samsung';
  if (n.includes('google')) return 'google';
  if (n.includes('nothing')) return 'nothing';
  if (n.includes('oneplus') || n.includes('one plus')) return 'oneplus';
  if (n.includes('xiaomi')) return 'xiaomi';
  if (n.includes('honor')) return 'honor';
  return 'generic';
}
