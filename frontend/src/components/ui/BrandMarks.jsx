import React from 'react';
import zohoLogo from '../../assets/companies/zoho.svg';
import freshworksLogo from '../../assets/companies/freshworks.png';
import juspayLogo from '../../assets/companies/juspay.png';
import swiggyLogo from '../../assets/companies/swiggy.svg';
import razorpayLogo from '../../assets/companies/razorpay.svg';
import credLogo from '../../assets/companies/cred.png';

/**
 * Official brand logos for Verified Employers and vector marks for Docker Runtimes.
 */

const EMPLOYER_LOGOS = [
  { key: 'zoho', src: zohoLogo, alt: 'Zoho Corporation', imgClass: 'w-full h-full object-contain' },
  { key: 'freshworks', src: freshworksLogo, alt: 'Freshworks', imgClass: 'w-full h-full object-contain' },
  { key: 'juspay', src: juspayLogo, alt: 'Juspay', imgClass: 'w-full h-full object-contain' },
  { key: 'swiggy', src: swiggyLogo, alt: 'Swiggy', imgClass: 'w-full h-full object-contain' },
  { key: 'razorpay', src: razorpayLogo, alt: 'Razorpay', imgClass: 'w-full h-full object-contain' },
  { key: 'cred', src: credLogo, alt: 'CRED', imgClass: 'w-full h-full object-contain rounded-[4px]' },
];

export const EmployerMark = ({ company, className = 'w-10 h-10' }) => {
  const key = (company || '').toLowerCase();
  const match = EMPLOYER_LOGOS.find((item) => key.includes(item.key));

  if (match) {
    return (
      <span
        className={`inline-flex items-center justify-center bg-white border border-slate-200/90 rounded-[10px] p-1.5 overflow-hidden select-none ${className}`}
      >
        <img
          src={match.src}
          alt={match.alt}
          draggable="false"
          className={match.imgClass}
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center bg-white border border-slate-200/90 rounded-[10px] p-1.5 overflow-hidden select-none ${className}`}
    >
      <img
        src={credLogo}
        alt={company || 'Enterprise Partner'}
        draggable="false"
        className="w-full h-full object-contain rounded-[4px]"
      />
    </span>
  );
};

export const RuntimeMark = ({ lang, className = 'w-8 h-8' }) => {
  const key = (lang || '').toLowerCase();

  if (key.includes('python')) {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
        <rect x="2" y="2" width="32" height="32" rx="9" fill="url(#rm-py-bg)" stroke="#93C5FD" />
        <path d="M18 8C13.8 8 14 9.8 14 9.8V12.2H18.2V13.2H11.8C9.8 13.2 8.2 14.8 8.2 17.4C8.2 20 9.6 21.5 11.5 21.5H13.4V19.1C13.4 17.2 15 15.8 17.1 15.8H21.6C23.2 15.8 24.4 14.5 24.4 12.9V10.3C24.4 8.8 22.8 8 18 8Z" fill="url(#rm-py-top)" />
        <path d="M18 28C22.2 28 22 26.2 22 26.2V23.8H17.8V22.8H24.2C26.2 22.8 27.8 21.2 27.8 18.6C27.8 16 26.4 14.5 24.5 14.5H22.6V16.9C22.6 18.8 21 20.2 18.9 20.2H14.4C12.8 20.2 11.6 21.5 11.6 23.1V25.7C11.6 27.2 13.2 28 18 28Z" fill="url(#rm-py-bot)" />
        <defs>
          <linearGradient id="rm-py-bg" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EFF6FF" />
            <stop offset="1" stopColor="#DBEAFE" />
          </linearGradient>
          <linearGradient id="rm-py-top" x1="8" y1="8" x2="24" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="rm-py-bot" x1="11" y1="14" x2="27" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FBBF24" />
            <stop offset="1" stopColor="#D97706" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
        <rect x="2" y="2" width="32" height="32" rx="9" fill="url(#rm-nd-bg)" stroke="#6EE7B7" />
        <path d="M18 7L27.5 12.3V23.7L18 29L8.5 23.7V12.3L18 7Z" fill="url(#rm-nd-hex)" />
        <path d="M18 7L27.5 12.3L18 17.5L8.5 12.3L18 7Z" fill="#FFFFFF" fillOpacity="0.18" />
        <path d="M14.5 14.5V21L18 22.8L21.5 21V14.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="rm-nd-bg" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ECFDF5" />
            <stop offset="1" stopColor="#D1FAE5" />
          </linearGradient>
          <linearGradient id="rm-nd-hex" x1="8.5" y1="7" x2="27.5" y2="29" gradientUnits="userSpaceOnUse">
            <stop stopColor="#10B981" />
            <stop offset="1" stopColor="#047857" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (key.includes('c++')) {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
        <rect x="2" y="2" width="32" height="32" rx="9" fill="url(#rm-cpp-bg)" stroke="#93C5FD" />
        <path d="M18 7L27.5 12.3V23.7L18 29L8.5 23.7V12.3L18 7Z" fill="url(#rm-cpp-hex)" />
        <path d="M18 7L27.5 12.3L18 17.5L8.5 12.3L18 7Z" fill="#FFFFFF" fillOpacity="0.18" />
        <path d="M16.2 14C13.8 14 12.4 15.7 12.4 18C12.4 20.3 13.8 22 16.2 22" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M19.5 18H23.8M21.6 15.8V20.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <defs>
          <linearGradient id="rm-cpp-bg" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EFF6FF" />
            <stop offset="1" stopColor="#DBEAFE" />
          </linearGradient>
          <linearGradient id="rm-cpp-hex" x1="8.5" y1="7" x2="27.5" y2="29" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#1E3A8A" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // Java
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="32" height="32" rx="9" fill="url(#rm-jv-bg)" stroke="#FDBA74" />
      <path d="M12.5 17H22.5V22C22.5 24.5 20.5 26.5 18 26.5H17C14.5 26.5 12.5 24.5 12.5 22V17Z" fill="url(#rm-jv-cup)" />
      <path d="M22.5 18.2H24.2C25.2 18.2 26 19 26 20C26 21 25.2 21.8 24.2 21.8H22.5" stroke="#EA580C" strokeWidth="2" />
      <path d="M15.8 10.5C15.8 12.2 17.5 12.8 17.5 14.5M19.5 10C19.5 11.7 21.2 12.3 21.2 14" stroke="#0062D1" strokeWidth="1.8" strokeLinecap="round" />
      <defs>
        <linearGradient id="rm-jv-bg" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF7ED" />
          <stop offset="1" stopColor="#FFEDD5" />
        </linearGradient>
        <linearGradient id="rm-jv-cup" x1="12.5" y1="17" x2="22.5" y2="26.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FB923C" />
          <stop offset="1" stopColor="#C2410C" />
        </linearGradient>
      </defs>
    </svg>
  );
};
