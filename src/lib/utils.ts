import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export function formatReadTime(minutes: number) {
  return `${minutes} min read`;
}

export function getImgUrl(topic: string, width = 600, height = 400) {
  const topics: Record<string, string> = {
    health: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56',
    technology: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176',
    family: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a',
    lifestyle: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136',
    finance: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f',
    safety: 'https://images.unsplash.com/photo-1581578731548-c6a0c3f2f6c5',
    social: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',
    wellness: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b',
  };

  const baseUrl = topics[topic] || topics.health;
  return `${baseUrl}?w=${width}&h=${height}&fit=crop`;
}

export function generateSlug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

export function scrollToElement(elementId: string, offset = 0) {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  }
}

export function copyToClipboard(text: string) {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text);
  }
  // Fallback for older browsers
  const textArea = document.createElement('textarea');
  textArea.value = text;
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
  } catch (err) {
    console.error('Failed to copy text: ', err);
  }
  document.body.removeChild(textArea);
}

// Senior-specific utility functions
export function formatPhoneNumber(phone: string) {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function getAccessibilityLevel() {
  if (typeof window === 'undefined') return 'normal';
  
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prefersHighContrast = window.matchMedia('(prefers-contrast: high)').matches;
  
  if (prefersHighContrast) return 'high-contrast';
  if (prefersReducedMotion) return 'reduced-motion';
  return 'normal';
}
