// import clsx, { ClassValue } from 'clsx';
// import { twMerge } from 'tailwind-merge';

// export function cn(...args: ClassValue[]) {
//   return twMerge(clsx(args));
// }

export function simulateLoading(delay: number) {
  return new Promise(resolve => setTimeout(() => resolve(null), delay * 1000));
}
