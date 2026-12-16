import type { PortfolioEnv } from './data';

export const CONTACT_FALLBACKS: PortfolioEnv = {
  github: 'https://github.com/Thundergod2000',
  linkedIn: 'https://www.linkedin.com/in/madhu-dora',
  email: 'madhudhora123@gmail.com',
  location: 'Mumbai, India',
};

function resolveEmail(value: string | undefined): string {
  const trimmed = value?.trim();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) || /@example\.(com|org|net)$/i.test(trimmed)) {
    return CONTACT_FALLBACKS.email;
  }
  return trimmed;
}

function resolveLocation(value: string | undefined): string {
  const trimmed = value?.trim();
  if (!trimmed || /\bremote\b/i.test(trimmed)) {
    return CONTACT_FALLBACKS.location;
  }
  return trimmed;
}

function resolveLink(value: string | undefined, fallback: string, pattern: RegExp): string {
  const trimmed = value?.trim();
  if (!trimmed || !pattern.test(trimmed)) {
    return fallback;
  }
  return trimmed;
}

export function resolveContactEnv(
  env: Pick<ImportMetaEnv, 'VITE_GITHUB' | 'VITE_LINKEDIN' | 'VITE_EMAIL' | 'VITE_LOCATION'>,
): PortfolioEnv {
  return {
    github: resolveLink(env.VITE_GITHUB, CONTACT_FALLBACKS.github, /^https:\/\/(www\.)?github\.com\/[^\s]+$/i),
    linkedIn: resolveLink(
      env.VITE_LINKEDIN,
      CONTACT_FALLBACKS.linkedIn,
      /^https:\/\/www\.linkedin\.com\/in\/[^\s/]+\/?$/i,
    ),
    email: resolveEmail(env.VITE_EMAIL),
    location: resolveLocation(env.VITE_LOCATION),
  };
}
