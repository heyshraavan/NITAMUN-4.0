/*
 * From Uiverse.io by adamgiebl - https://uiverse.io/adamgiebl/new-bird-34
 * MIT License, Copyright (c) adamgiebl (Adam Giebl)
 */

import React from 'react';
import { cn } from '../lib/utils';

export interface HeroUiverseButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'crimson' | 'ivory';
  children: React.ReactNode;
}

export const HeroUiverseButton: React.FC<HeroUiverseButtonProps> = ({
  variant,
  className,
  children,
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      className={cn(
        'hero-uiverse-btn font-heading font-semibold tracking-wide text-sm sm:text-[15px]',
        variant === 'crimson'
          ? 'hero-uiverse-btn--crimson'
          : 'hero-uiverse-btn--ivory',
        className
      )}
      {...props}
    >
      {/* Base visible label on primary background */}
      <span className="hero-uiverse-label">{children}</span>

      {/* Animated icon container & contrast-matched hover reveal layer */}
      <span className="hero-uiverse-pill" aria-hidden="true">
        <span className="hero-uiverse-pill-label">{children}</span>
        <span className="hero-uiverse-arrow">
          <svg
            height="20"
            width="20"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            className="hero-uiverse-arrow-icon"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M0 0h24v24H0z" fill="none" />
            <path
              d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z"
              fill="currentColor"
            />
          </svg>
        </span>
      </span>
    </button>
  );
};
