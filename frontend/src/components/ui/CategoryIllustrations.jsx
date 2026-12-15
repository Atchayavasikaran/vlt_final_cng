import React from 'react';

/**
 * Unstop-inspired crisp layered vector illustrations (100% transparent SVGs)
 * with GPU-composited <g> group hover micro-animations ([transform-box:fill-box]).
 */

export const JobPortalIllust = ({ className = 'w-20 h-20' }) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`${className} select-none pointer-events-none overflow-visible`}
  >
    {/* Ground soft contact shadow */}
    <ellipse cx="48" cy="82" rx="30" ry="5" fill="#93C5FD" fillOpacity="0.35" />

    {/* Back document sheet */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:center] group-hover:-translate-x-0.5 group-hover:-rotate-3">
      <rect x="18" y="16" width="38" height="48" rx="6" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.5" />
      <rect x="24" y="24" width="18" height="4" rx="2" fill="#3B82F6" />
      <rect x="24" y="32" width="26" height="3" rx="1.5" fill="#CBD5E1" />
      <rect x="24" y="38" width="22" height="3" rx="1.5" fill="#CBD5E1" />
    </g>

    {/* Briefcase handle & body */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:center] group-hover:-translate-y-0.5">
      <path
        d="M40 31V27C40 24.7909 41.7909 23 44 23H56C58.2091 23 60 24.7909 60 27V31"
        stroke="#1E3A8A"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect x="25" y="31" width="50" height="38" rx="8" fill="url(#jp-case)" />
      <path
        d="M25 39C25 34.5817 28.5817 31 33 31H67C71.4183 31 75 34.5817 75 39V46C75 48.2091 73.2091 50 71 50H29C26.7909 50 25 48.2091 25 46V39Z"
        fill="url(#jp-flap)"
      />
      <rect x="46" y="45" width="8" height="10" rx="2.5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
    </g>

    {/* Verified amber badge coin */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:center] group-hover:scale-110 group-hover:-translate-y-1">
      <circle cx="71" cy="64" r="10" fill="url(#jp-coin)" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M67.5 64L70 66.5L74.5 61.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    <defs>
      <linearGradient id="jp-case" x1="25" y1="31" x2="75" y2="69" gradientUnits="userSpaceOnUse">
        <stop stopColor="#2563EB" />
        <stop offset="1" stopColor="#1E40AF" />
      </linearGradient>
      <linearGradient id="jp-flap" x1="25" y1="31" x2="75" y2="50" gradientUnits="userSpaceOnUse">
        <stop stopColor="#60A5FA" />
        <stop offset="1" stopColor="#2563EB" />
      </linearGradient>
      <linearGradient id="jp-coin" x1="61" y1="54" x2="81" y2="74" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FBBF24" />
        <stop offset="1" stopColor="#D97706" />
      </linearGradient>
    </defs>
  </svg>
);

export const ResumeScreenerIllust = ({ className = 'w-20 h-20' }) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`${className} select-none pointer-events-none overflow-visible`}
  >
    <ellipse cx="48" cy="82" rx="28" ry="5" fill="#93C5FD" fillOpacity="0.35" />

    {/* Primary Resume Sheet */}
    <rect x="20" y="14" width="46" height="60" rx="8" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.5" />
    <circle cx="33" cy="27" r="6" fill="#DBEAFE" />
    <circle cx="33" cy="25.5" r="2.2" fill="#2563EB" />
    <path d="M29 31C29.8 29.5 31.3 29 33 29C34.7 29 36.2 29.5 37 31" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />

    <rect x="43" y="23" width="16" height="3.5" rx="1.75" fill="#1E3A8A" />
    <rect x="43" y="29" width="12" height="2.5" rx="1.25" fill="#93C5FD" />

    <rect x="27" y="40" width="32" height="3" rx="1.5" fill="#E2E8F0" />
    <rect x="27" y="47" width="26" height="3" rx="1.5" fill="#E2E8F0" />
    <rect x="27" y="54" width="20" height="3" rx="1.5" fill="#DBEAFE" />
    <rect x="27" y="61" width="14" height="5" rx="2.5" fill="#10B981" fillOpacity="0.15" />
    <rect x="29" y="62.75" width="10" height="1.5" rx="0.75" fill="#059669" />

    {/* Magnifying Lens */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:center] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-105">
      <path d="M68 62L79 73" stroke="#1E3A8A" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="57" cy="51" r="14" fill="url(#rs-lens)" fillOpacity="0.92" stroke="#1D4ED8" strokeWidth="3.5" />
      <circle cx="57" cy="51" r="9.5" fill="#FFFFFF" />
      <path d="M53 51L56 54L62 48" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* Crisp Top-right NLP Score Chip */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:center] group-hover:-translate-y-1">
      <rect x="58" y="16" width="20" height="11" rx="5.5" fill="#0062D1" />
      <rect x="62" y="20.5" width="12" height="2" rx="1" fill="#FFFFFF" />
    </g>

    <defs>
      <linearGradient id="rs-lens" x1="43" y1="37" x2="71" y2="65" gradientUnits="userSpaceOnUse">
        <stop stopColor="#EFF6FF" />
        <stop offset="1" stopColor="#BFDBFE" />
      </linearGradient>
    </defs>
  </svg>
);

export const ProjectAnalyserIllust = ({ className = 'w-20 h-20' }) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`${className} select-none pointer-events-none overflow-visible`}
  >
    <ellipse cx="48" cy="82" rx="30" ry="5" fill="#93C5FD" fillOpacity="0.35" />

    {/* Main Architectural Card */}
    <rect x="15" y="18" width="58" height="48" rx="8" fill="#0F172A" />
    <circle cx="23" cy="25" r="2" fill="#EF4444" />
    <circle cx="29" cy="25" r="2" fill="#F59E0B" />
    <circle cx="35" cy="25" r="2" fill="#10B981" />

    <path d="M27 36V56" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M27 40C35 40 37 47 45 47H54" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="27" cy="36" r="3.5" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />
    <circle cx="27" cy="56" r="3.5" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />
    <circle cx="55" cy="47" r="3.5" fill="#34D399" stroke="#0F172A" strokeWidth="1.5" />

    {/* Floating Critique / Diff Badge */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:center] group-hover:translate-x-1 group-hover:-translate-y-1">
      <rect x="44" y="42" width="38" height="30" rx="7" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.5" />
      <rect x="50" y="49" width="16" height="3" rx="1.5" fill="#0062D1" />
      <rect x="50" y="55" width="26" height="2.5" rx="1.25" fill="#94A3B8" />
      <rect x="50" y="61" width="18" height="2.5" rx="1.25" fill="#CBD5E1" />
      <circle cx="74" cy="49" r="3.5" fill="#10B981" />
    </g>
  </svg>
);

export const VideoInterviewIllust = ({ className = 'w-20 h-20' }) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`${className} select-none pointer-events-none overflow-visible`}
  >
    <ellipse cx="48" cy="82" rx="32" ry="5" fill="#93C5FD" fillOpacity="0.35" />

    {/* Laptop frame */}
    <rect x="16" y="20" width="64" height="44" rx="7" fill="#0F172A" />
    <rect x="20" y="24" width="56" height="36" rx="4" fill="#EFF6FF" />
    <path d="M10 66C10 64.8954 10.8954 64 12 64H84C85.1046 64 86 64.8954 86 66V68C86 70.2091 84.2091 72 82 72H14C11.7909 72 10 70.2091 10 68V66Z" fill="#CBD5E1" />
    <rect x="40" y="65" width="16" height="2.5" rx="1.25" fill="#64748B" />

    {/* Left Candidate Frame */}
    <rect x="24" y="28" width="28" height="28" rx="4" fill="#DBEAFE" />
    <circle cx="38" cy="39" r="5" fill="#1D4ED8" />
    <path d="M30 53C31 47.5 34.5 46 38 46C41.5 46 45 47.5 46 53" fill="#2563EB" />

    {/* Live indicator */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:center] group-hover:scale-105">
      <rect x="55" y="28" width="17" height="10" rx="3" fill="#0062D1" />
      <circle cx="60" cy="33" r="2" fill="#34D399" />
      <rect x="64" y="32" width="5" height="2" rx="1" fill="#FFFFFF" />
    </g>

    {/* Audio spectrum bars */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:bottom] group-hover:scale-y-125">
      <rect x="57" y="44" width="2.5" height="9" rx="1.25" fill="#2563EB" />
      <rect x="61.5" y="41" width="2.5" height="14" rx="1.25" fill="#0062D1" />
      <rect x="66" y="45" width="2.5" height="7" rx="1.25" fill="#60A5FA" />
    </g>
  </svg>
);

export const CodingSandboxIllust = ({ className = 'w-20 h-20' }) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`${className} select-none pointer-events-none overflow-visible`}
  >
    <ellipse cx="48" cy="82" rx="30" ry="5" fill="#93C5FD" fillOpacity="0.35" />

    {/* Container Terminal Frame */}
    <rect x="14" y="18" width="60" height="48" rx="8" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
    <rect x="14" y="18" width="60" height="11" rx="8" fill="#0F172A" />
    <circle cx="22" cy="23.5" r="2" fill="#64748B" />
    <circle cx="28" cy="23.5" r="2" fill="#64748B" />

    <path d="M34 40L28 45L34 50" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M46 40L52 45L46 50" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M42 38L38 52" stroke="#93C5FD" strokeWidth="2.2" strokeLinecap="round" />

    {/* Container Isolation Shield Seal */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:center] group-hover:scale-110 group-hover:-translate-y-1">
      <path
        d="M70 43L82 47.5V56.5C82 64.5 76.5 70.2 70 72.5C63.5 70.2 58 64.5 58 56.5V47.5L70 43Z"
        fill="url(#cs-shield)"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <path d="M65.5 57.5L68.5 60.5L74.5 54" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    <defs>
      <linearGradient id="cs-shield" x1="58" y1="43" x2="82" y2="72.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#2563EB" />
        <stop offset="1" stopColor="#004EA8" />
      </linearGradient>
    </defs>
  </svg>
);

export const AuthorityHubIllust = ({ className = 'w-20 h-20' }) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`${className} select-none pointer-events-none overflow-visible`}
  >
    <ellipse cx="48" cy="82" rx="28" ry="5" fill="#93C5FD" fillOpacity="0.35" />

    <rect x="18" y="18" width="44" height="52" rx="7" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.5" />
    <rect x="25" y="27" width="22" height="3.5" rx="1.75" fill="#1E3A8A" />
    <rect x="25" y="34" width="28" height="2.5" rx="1.25" fill="#CBD5E1" />
    <rect x="25" y="40" width="24" height="2.5" rx="1.25" fill="#CBD5E1" />
    <rect x="25" y="46" width="18" height="2.5" rx="1.25" fill="#CBD5E1" />

    {/* Governance Seal Shield */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:center] group-hover:scale-110 group-hover:-translate-y-1">
      <path
        d="M64 32L80 38.5V51C80 61.5 73 69.2 64 72C55 69.2 48 61.5 48 51V38.5L64 32Z"
        fill="url(#ah-shield)"
        stroke="#FFFFFF"
        strokeWidth="2.2"
      />
      <path d="M58 51.5L62 55.5L70.5 47" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    <circle cx="31" cy="58" r="5" fill="#FBBF24" />
    <path d="M29 58L30.5 59.5L33.5 56.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

    <defs>
      <linearGradient id="ah-shield" x1="48" y1="32" x2="80" y2="72" gradientUnits="userSpaceOnUse">
        <stop stopColor="#2563EB" />
        <stop offset="1" stopColor="#1E3A8A" />
      </linearGradient>
    </defs>
  </svg>
);
