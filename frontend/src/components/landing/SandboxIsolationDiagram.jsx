import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const SandboxIsolationDiagram = ({ runtime }) => {
  const fileLabel = runtime.exec.split(' ').pop() || 'solution';

  return (
    <div className="py-2 flex items-center justify-center">
      <svg
        viewBox="0 0 284 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-full max-w-[276px] h-auto select-none pointer-events-none overflow-visible"
      >
        {/* Staggered circular editorial backdrop discs */}
        <circle cx="84" cy="80" r="56" fill="#FFFFFF" fillOpacity="0.92" stroke="#DBEAFE" strokeWidth="1" />
        <circle cx="198" cy="96" r="56" fill="#FFFFFF" fillOpacity="0.92" stroke="#DBEAFE" strokeWidth="1" />

        {/* Subtle execution stream connector between container and verifier */}
        <path
          d="M129 84C139 74 148 74 157 84"
          stroke="#0062D1"
          strokeWidth="1.7"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        <path
          d="M153 80.5L157.8 84.5L152.5 87.5"
          stroke="#0062D1"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Back layer of left container perimeter (dashed air-gap shell) */}
        <rect
          x="38"
          y="42"
          width="86"
          height="74"
          rx="12"
          fill="#F8FAFC"
          stroke="#64748B"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />

        {/* Foreground editorial ink-line Code Terminal */}
        <rect
          x="45"
          y="49"
          width="80"
          height="62"
          rx="9"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <line x1="45" y1="62" x2="125" y2="62" stroke="#0F172A" strokeWidth="1.5" />
        <circle cx="53.5" cy="55.5" r="1.7" fill="#0F172A" />
        <circle cx="59.5" cy="55.5" r="1.7" fill="#94A3B8" />
        <circle cx="65.5" cy="55.5" r="1.7" fill="#CBD5E1" />

        {/* Active file indicator inside terminal header */}
        <AnimatePresence mode="wait">
          <motion.text
            key={fileLabel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            x="119"
            y="58"
            textAnchor="end"
            fill="#475569"
            fontSize="7.5"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            {fileLabel}
          </motion.text>
        </AnimatePresence>

        {/* Crisp terminal prompt & code syntax lines */}
        <path
          d="M54 71L58 74L54 77"
          stroke="#0062D1"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="62" y="72.5" width="38" height="3.2" rx="1.6" fill="#0F172A" />
        <rect x="54" y="82.5" width="52" height="3.2" rx="1.6" fill="#94A3B8" />
        <rect x="54" y="91.5" width="28" height="3.2" rx="1.6" fill="#0062D1" fillOpacity="0.85" />
        <rect x="86" y="91.5" width="14" height="3.2" rx="1.6" fill="#CBD5E1" />
        <rect x="54" y="100" width="20" height="3.2" rx="1.6" fill="#CBD5E1" />

        {/* Floating top-left Runtime Pill overlapping terminal frame */}
        <AnimatePresence mode="wait">
          <motion.g
            key={runtime.lang}
            initial={{ opacity: 0, y: 2 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -2 }}
            transition={{ duration: 0.14 }}
          >
            <rect x="56" y="27" width="82" height="19" rx="9.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
            <circle cx="66.5" cy="36.5" r="2.8" fill="#0062D1" />
            <text
              x="101.5"
              y="39.5"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {runtime.lang}
            </text>
          </motion.g>
        </AnimatePresence>

        {/* Bottom-left Air-Gap Shield Badge (network blocked) */}
        <g>
          <rect x="36" y="106" width="58" height="19" rx="9.5" fill="#FFF1F2" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="46.5" cy="115.5" r="4.5" fill="#BE123C" />
          <path d="M44.8 113.8L48.2 117.2M48.2 113.8L44.8 117.2" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
          <text
            x="69.5"
            y="118.5"
            textAnchor="middle"
            fill="#9F1239"
            fontSize="8"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            no-net
          </text>
        </g>

        {/* Right Side: Stacked Deterministic Verification Card */}
        <rect x="167" y="59" width="72" height="66" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.4" />
        <rect
          x="159"
          y="65"
          width="76"
          height="68"
          rx="10"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Verification Test Case Check Rows */}
        <circle cx="171" cy="79" r="4.5" fill="#ECFDF5" stroke="#059669" strokeWidth="1.3" />
        <path d="M169 79L170.5 80.5L173.2 77.5" stroke="#047857" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="180" y="77.2" width="42" height="3.5" rx="1.75" fill="#0F172A" />

        <circle cx="171" cy="92" r="4.5" fill="#ECFDF5" stroke="#059669" strokeWidth="1.3" />
        <path d="M169 92L170.5 93.5L173.2 90.5" stroke="#047857" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="180" y="90.2" width="36" height="3.5" rx="1.75" fill="#64748B" />

        <circle cx="171" cy="105" r="4.5" fill="#ECFDF5" stroke="#059669" strokeWidth="1.3" />
        <path d="M169 105L170.5 106.5L173.2 103.5" stroke="#047857" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="180" y="103.2" width="44" height="3.5" rx="1.75" fill="#94A3B8" />

        {/* Bottom Exit Status Strip */}
        <rect x="167" y="114" width="60" height="13" rx="6.5" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.1" />
        <text
          x="197"
          y="123"
          textAnchor="middle"
          fill="#047857"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="IBM Plex Mono, monospace"
        >
          exit 0 · 256M
        </text>

        {/* Editorial Check Speech Bubble floating above verifier card */}
        <g>
          <path
            d="M174 42C174 33.7 180.7 27 189 27C197.3 27 204 33.7 204 42C204 50.3 197.3 57 189 57C186.1 57 183.4 56.2 181.1 54.7L174.5 56.8L176.9 50.3C175.1 47.9 174 45.1 174 42Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M183.5 42.3L187.3 46L194.8 38.3"
            stroke="#0062D1"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
};

export default SandboxIsolationDiagram;
