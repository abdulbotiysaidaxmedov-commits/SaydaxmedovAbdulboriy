import React from 'react';
import { TechId } from '../data/portfolioData';

export function TechLogo({ id, className = 'w-11 h-11' }: { id: TechId; className?: string }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M31.6 8C19.5 8 20.3 13.2 20.3 13.2V18.6H32V20.4H15.6C15.6 20.4 8 19.5 8 31.6C8 43.7 14.6 43.3 14.6 43.3H18.8V37.6C18.8 37.6 18.6 31 25.3 31H36.8C36.8 31 43 31.1 43 25V14.4C43 14.4 43.9 8 31.6 8ZM25.2 12.2C26.4 12.2 27.4 13.2 27.4 14.4C27.4 15.6 26.4 16.6 25.2 16.6C24 16.6 23 15.6 23 14.4C23 13.2 24 12.2 25.2 12.2Z"
            fill="#3776AB"
          />
          <path
            d="M32.4 56C44.5 56 43.7 50.8 43.7 50.8V45.4H32V43.6H48.4C48.4 43.6 56 44.5 56 32.4C56 20.3 49.4 20.7 49.4 20.7H45.2V26.4C45.2 26.4 45.4 33 38.7 33H27.2C27.2 33 21 32.9 21 39V49.6C21 49.6 20.1 56 32.4 56ZM38.8 51.8C37.6 51.8 36.6 50.8 36.6 49.6C36.6 48.4 37.6 47.4 38.8 47.4C40 47.4 41 48.4 41 49.6C41 50.8 40 51.8 38.8 51.8Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'colab':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M44.5 18C38.1 18 32.8 22.3 31.2 28.1L27.9 32L24.6 35.9C23 39.2 19.7 41.4 15.9 41.4C10.6 41.4 6.3 37.1 6.3 31.8C6.3 26.5 10.6 22.2 15.9 22.2C18.3 22.2 20.5 23.1 22.2 24.6L26.6 20.2C23.8 17.6 20 16 15.9 16C7.1 16 0 23.1 0 31.8C0 40.5 7.1 47.6 15.9 47.6C22.2 47.6 27.7 43.9 30.2 38.5L33.4 34.7L36.7 30.8C38.2 26.9 41.1 24.2 44.5 24.2C49.8 24.2 54.1 28.5 54.1 33.8C54.1 39.1 49.8 43.4 44.5 43.4C42.1 43.4 39.9 42.5 38.2 41L33.8 45.4C36.6 48 40.4 49.6 44.5 49.6C53.3 49.6 60.4 42.5 60.4 33.8C60.4 25.1 53.3 18 44.5 18Z"
            transform="translate(2, -1)"
            fill="#F9AB00"
          />
          <path
            d="M17.9 16C11.9 16 6.7 19.4 4.1 24.4L9.7 27.6C11.3 24.4 14.4 22.2 17.9 22.2C21.5 22.2 24.6 24.4 26.2 27.6L31.7 24.4C29.1 19.4 23.9 16 17.9 16Z"
            fill="#E8710A"
          />
          <path
            d="M46.5 49.6C52.5 49.6 57.7 46.2 60.3 41.2L54.7 38C53.1 41.2 50 43.4 46.5 43.4C42.9 43.4 39.8 41.2 38.2 38L32.7 41.2C35.3 46.2 40.5 49.6 46.5 49.6Z"
            fill="#E8710A"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M46.4 8.5L23.2 29.8L12.7 21.8L8.2 24.1V39.9L12.7 42.2L23.2 34.2L46.4 55.5L55.8 51V13L46.4 8.5ZM46.4 42.3L31.4 32L46.4 21.7V42.3Z"
            fill="#007ACC"
          />
          <path d="M46.4 8.5L55.8 13V51L46.4 55.5V8.5Z" fill="#1F9CF0" />
          <path d="M12.7 21.8L23.2 29.8L12.7 42.2L8.2 39.9V24.1L12.7 21.8Z" fill="#0065A9" />
        </svg>
      );

    case 'scratch':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="48" height="48" rx="14" fill="#FFAB19" />
          <path
            d="M20 22L26 26.5C27.8 25.8 29.8 25.4 32 25.4C34.2 25.4 36.2 25.8 38 26.5L44 22L43.2 31.2C44.5 33 45.2 35.1 45.2 37.3C45.2 43.2 39.3 47 32 47C24.7 47 18.8 43.2 18.8 37.3C18.8 35.1 19.5 33 20.8 31.2L20 22Z"
            fill="#FFFFFF"
          />
          <circle cx="27" cy="35.5" r="2.1" fill="#1E293B" />
          <circle cx="37" cy="35.5" r="2.1" fill="#1E293B" />
          <path d="M29.8 39.2H34.2L32 41.5L29.8 39.2Z" fill="#F97316" />
        </svg>
      );

    case 'tinkercad':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="10" width="14" height="14" rx="3" fill="#EF4444" />
          <rect x="25" y="10" width="14" height="14" rx="3" fill="#F97316" />
          <rect x="42" y="10" width="14" height="14" rx="3" fill="#FACC15" />
          <rect x="8" y="27" width="14" height="14" rx="3" fill="#22C55E" />
          <rect x="25" y="27" width="14" height="14" rx="3" fill="#06B6D4" />
          <rect x="42" y="27" width="14" height="14" rx="3" fill="#3B82F6" />
          <rect x="25" y="44" width="14" height="12" rx="3" fill="#A855F7" />
          <path d="M29 14H35V20H29V14Z" fill="white" fillOpacity="0.85" />
          <path d="M29 31H35V37H29V31Z" fill="white" fillOpacity="0.85" />
        </svg>
      );

    case 'programiz':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="48" height="48" rx="14" fill="#0556F3" />
          <path
            d="M23 47V17H35.5C41.8 17 45.8 20.6 45.8 26.4C45.8 32.3 41.8 35.9 35.5 35.9H29.4V47H23ZM29.4 30.5H34.9C37.9 30.5 39.6 28.9 39.6 26.4C39.6 23.9 37.9 22.3 34.9 22.3H29.4V30.5Z"
            fill="#FFFFFF"
          />
          <circle cx="43" cy="43" r="4" fill="#38BDF8" />
        </svg>
      );
  }
}

export function TelegramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M21.5 4.2L2.9 11.4C1.6 11.9 1.6 12.7 2.7 13L7.4 14.5L18.4 7.6C18.9 7.3 19.4 7.5 19 7.8L10.1 15.8L9.8 20.7C10.3 20.7 10.5 20.5 10.8 20.2L13.1 17.9L17.9 21.5C18.8 22 19.4 21.7 19.7 20.7L22.9 5.5C23.2 4.3 22.4 3.8 21.5 4.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}
