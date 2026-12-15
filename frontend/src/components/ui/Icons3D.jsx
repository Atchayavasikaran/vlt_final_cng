import React from 'react';

/**
 * Custom 3D sculpted SVG icons with multi-stop depth lighting, specular bevel rims,
 * and soft cast contact shadows for Role Tracks, Trust Commitments, and Sandbox Specs.
 */

export const Graduates3DIcon = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={`${className} select-none overflow-visible`}>
    <ellipse cx="32" cy="56" rx="18" ry="3.5" fill="#93C5FD" fillOpacity="0.45" />
    {/* Cap Base */}
    <path d="M16 32V42C16 46 23 49 32 49C41 49 48 46 48 42V32H16Z" fill="url(#g3d-base)" />
    {/* Cap Mortarboard Diamond 3D Extrusion */}
    <path d="M8 27L32 16L56 27L32 38L8 27Z" fill="url(#g3d-top)" stroke="#EFF6FF" strokeWidth="1.2" />
    {/* Specular Top Edge */}
    <path d="M14 27L32 18.5L50 27" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
    {/* Gold Tassel */}
    <path d="M47 31V43" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="47" cy="44" r="3.2" fill="url(#g3d-gold)" />
    <defs>
      <linearGradient id="g3d-base" x1="16" y1="32" x2="48" y2="49" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1D4ED8" />
        <stop offset="1" stopColor="#1E3A8A" />
      </linearGradient>
      <linearGradient id="g3d-top" x1="8" y1="16" x2="56" y2="38" gradientUnits="userSpaceOnUse">
        <stop stopColor="#60A5FA" />
        <stop offset="0.55" stopColor="#2563EB" />
        <stop offset="1" stopColor="#1E40AF" />
      </linearGradient>
      <linearGradient id="g3d-gold" x1="44" y1="41" x2="50" y2="47" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="1" stopColor="#D97706" />
      </linearGradient>
    </defs>
  </svg>
);

export const Recruiters3DIcon = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={`${className} select-none overflow-visible`}>
    <ellipse cx="32" cy="56" rx="18" ry="3.5" fill="#6EE7B7" fillOpacity="0.45" />
    {/* Stacked Scorecard Plates */}
    <rect x="13" y="12" width="38" height="40" rx="9" fill="url(#r3d-card)" stroke="#A7F3D0" strokeWidth="1.2" />
    <rect x="19" y="20" width="16" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.9" />
    <rect x="19" y="28" width="26" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.55" />
    <rect x="19" y="34" width="20" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.55" />
    {/* 3D Verified Rank Seal */}
    <circle cx="47" cy="43" r="10" fill="url(#r3d-seal)" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M43 43L46 46L51.5 40" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <defs>
      <linearGradient id="r3d-card" x1="13" y1="12" x2="51" y2="52" gradientUnits="userSpaceOnUse">
        <stop stopColor="#34D399" />
        <stop offset="1" stopColor="#047857" />
      </linearGradient>
      <linearGradient id="r3d-seal" x1="37" y1="33" x2="57" y2="53" gradientUnits="userSpaceOnUse">
        <stop stopColor="#3B82F6" />
        <stop offset="1" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
  </svg>
);

export const Authority3DIcon = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={`${className} select-none overflow-visible`}>
    <ellipse cx="32" cy="56" rx="17" ry="3.5" fill="#A5B4FC" fillOpacity="0.45" />
    {/* Sculpted 3D Beveled Vault Shield */}
    <path
      d="M32 10L51 17.5V32.5C51 43.8 43 51.8 32 55C21 51.8 13 43.8 13 32.5V17.5L32 10Z"
      fill="url(#a3d-shield)"
    />
    <path
      d="M32 13L48 19.2V32C48 41.2 41.4 48 32 50.8V13Z"
      fill="#FFFFFF"
      fillOpacity="0.14"
    />
    <path
      d="M24 32.5L29.5 38L40 26.5"
      stroke="#FFFFFF"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="a3d-shield" x1="13" y1="10" x2="51" y2="55" gradientUnits="userSpaceOnUse">
        <stop stopColor="#818CF8" />
        <stop offset="0.6" stopColor="#4F46E5" />
        <stop offset="1" stopColor="#312E81" />
      </linearGradient>
    </defs>
  </svg>
);

export const TrustBadge3D = ({ kind = 'openings', className = 'w-7 h-7' }) => {
  if (kind === 'openings') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
        <rect x="3" y="8" width="26" height="19" rx="5" fill="url(#tb-blue)" />
        <path d="M11 8V6C11 4.9 11.9 4 13 4H19C20.1 4 21 4.9 21 6V8" stroke="#1E40AF" strokeWidth="2.2" />
        <rect x="3" y="8" width="26" height="8" rx="4" fill="#60A5FA" fillOpacity="0.55" />
        <circle cx="16" cy="17" r="2.2" fill="#FFFFFF" />
        <defs>
          <linearGradient id="tb-blue" x1="3" y1="8" x2="29" y2="27" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (kind === 'employers') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
        <rect x="5" y="6" width="14" height="22" rx="3" fill="url(#tb-indigo)" />
        <rect x="14" y="12" width="13" height="16" rx="3" fill="url(#tb-sky)" />
        <rect x="9" y="10" width="2.5" height="2.5" rx="0.6" fill="#FFFFFF" />
        <rect x="9" y="15" width="2.5" height="2.5" rx="0.6" fill="#FFFFFF" />
        <rect x="18" y="16" width="2.5" height="2.5" rx="0.6" fill="#FFFFFF" />
        <rect x="18" y="21" width="2.5" height="2.5" rx="0.6" fill="#FFFFFF" />
        <defs>
          <linearGradient id="tb-indigo" x1="5" y1="6" x2="19" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4F46E5" />
            <stop offset="1" stopColor="#1E3A8A" />
          </linearGradient>
          <linearGradient id="tb-sky" x1="14" y1="12" x2="27" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#0284C7" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (kind === 'shield') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
        <path d="M16 3L26 7V15.5C26 21.8 21.6 26.6 16 28.5C10.4 26.6 6 21.8 6 15.5V7L16 3Z" fill="url(#tb-emerald)" />
        <path d="M12 16L14.8 18.8L20.5 13" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="tb-emerald" x1="6" y1="3" x2="26" y2="28.5" gradientUnits="userSpaceOnUse">
            <stop stopColor="#34D399" />
            <stop offset="1" stopColor="#059669" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // Fast-track bolt/rocket
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="13" fill="url(#tb-amber)" />
      <path d="M17.5 6.5L10 17.5H15.5L14 25.5L22 14.5H16.5L17.5 6.5Z" fill="#FFFFFF" />
      <defs>
        <linearGradient id="tb-amber" x1="3" y1="3" x2="29" y2="29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const SandboxSpec3DIcon = ({ kind = 'memory', className = 'w-8 h-8' }) => {
  if (kind === 'memory') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
        <rect x="6" y="7" width="20" height="18" rx="4" fill="url(#sb-mem)" />
        <rect x="10" y="11" width="12" height="10" rx="2" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="13" y="14" width="6" height="4" rx="1" fill="#0062D1" />
        <defs>
          <linearGradient id="sb-mem" x1="6" y1="7" x2="26" y2="25" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60A5FA" />
            <stop offset="1" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (kind === 'cpu') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
        <path d="M16 4L27 10V22L16 28L5 22V10L16 4Z" fill="url(#sb-cpu)" />
        <path d="M16 4L27 10L16 16L5 10L16 4Z" fill="#A5B4FC" fillOpacity="0.6" />
        <circle cx="16" cy="16" r="3.5" fill="#FFFFFF" />
        <defs>
          <linearGradient id="sb-cpu" x1="5" y1="4" x2="27" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366F1" />
            <stop offset="1" stopColor="#3730A3" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (kind === 'timeout') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
        <circle cx="16" cy="17" r="11" fill="url(#sb-time)" />
        <rect x="13" y="3" width="6" height="2.5" rx="1.25" fill="#D97706" />
        <path d="M16 11V17L20 19.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="sb-time" x1="5" y1="6" x2="27" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FBBF24" />
            <stop offset="1" stopColor="#D97706" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // Capabilities drop lock
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path d="M11 13V10C11 7.2 13.2 5 16 5C18.8 5 21 7.2 21 10V13" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="7" y="12" width="18" height="15" rx="4.5" fill="url(#sb-lock)" />
      <circle cx="16" cy="19.5" r="2.3" fill="#FFFFFF" />
      <defs>
        <linearGradient id="sb-lock" x1="7" y1="12" x2="25" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const RocketTrophy3DIcon = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={`${className} select-none overflow-visible`}>
    <ellipse cx="36" cy="63" rx="20" ry="4" fill="#93C5FD" fillOpacity="0.5" />
    {/* Cup Body */}
    <path d="M22 14H50V30C50 38.5 43.8 45 36 45C28.2 45 22 38.5 22 30V14Z" fill="url(#rt-cup)" />
    {/* Specular Shine Strip */}
    <path d="M27 17H32V33C32 37 30 39 27 40V17Z" fill="#FFFFFF" fillOpacity="0.28" />
    {/* Left & Right 3D Handles */}
    <path d="M22 19H15C13.3 19 12 20.3 12 22V26C12 29.8 15.5 32.5 20 32.5H22" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M50 19H57C58.7 19 60 20.3 60 22V26C60 29.8 56.5 32.5 52 32.5H50" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
    {/* Pedestal */}
    <rect x="32" y="44" width="8" height="9" fill="#B45309" />
    <rect x="23" y="52" width="26" height="7" rx="3.5" fill="url(#rt-pedestal)" />
    {/* Blue Verified Star */}
    <circle cx="36" cy="27" r="7" fill="#0062D1" stroke="#FFFFFF" strokeWidth="1.8" />
    <path d="M33 27L35.2 29.2L39.5 24.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <defs>
      <linearGradient id="rt-cup" x1="22" y1="14" x2="50" y2="45" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="0.55" stopColor="#F59E0B" />
        <stop offset="1" stopColor="#B45309" />
      </linearGradient>
      <linearGradient id="rt-pedestal" x1="23" y1="52" x2="49" y2="59" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1E3A8A" />
        <stop offset="1" stopColor="#0F172A" />
      </linearGradient>
    </defs>
  </svg>
);
