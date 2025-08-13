import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getFunctionName(code: string) {
  const match = code.match(/function\s+([a-zA-Z0-9_]+)/);
  return match ? match[1] : '';
}
