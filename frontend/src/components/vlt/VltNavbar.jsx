import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Cpu, ArrowUpRight } from 'lucide-react';
import BrandLogo from '../BrandLogo';

export const VltNavbar = ({ isDark = false }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleSectionAnchor = (e, sectionId) => {
    if (location.pathname === '/') {
      e.preventDefault();
      setMobileMenuOpen(false);
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `/#${sectionId}`);
      }
    }
  };

  const navClasses = [
    'fixed top-0 left-0 right-0 z-50 transition-all duration-200',
    scrolled
      ? isDark
        ? 'bg-[#0F172A]/95 backdrop-blur-sm border-b border-slate-800 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.2)]'
        : 'bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0] shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)]'
      : isDark
      ? 'bg-[#0F172A]/90 backdrop-blur-sm border-b border-slate-800/60'
      : 'bg-white border-b border-[#E2E8F0]',
  ].join(' ');

  const linkClass = isDark
    ? 'inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200'
    : 'inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium text-[#475569] hover:text-[#0073E6] hover:bg-blue-50/70 transition-all duration-200';

  return (
    <header className={navClasses} style={{ height: 'var(--nav-h, 72px)' }}>
      <div className="max-w-[1360px] mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        
        {/* Brand Identity */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <BrandLogo
            imageClassName={`h-7 sm:h-8 w-auto max-w-[165px] ${isDark ? 'brightness-0 invert' : ''}`}
            caption="Enterprise Platform"
            className="gap-2.5"
          />
        </Link>

        {/* Primary Desktop Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1.5">
          <Link to="/job-portal" className={linkClass}>
            Seek Thozhil
          </Link>
          <a
            href="/#modules"
            onClick={(e) => handleSectionAnchor(e, 'modules')}
            className={linkClass}
          >
            Modules
          </a>
          <a
            href="/#sandbox"
            onClick={(e) => handleSectionAnchor(e, 'sandbox')}
            className={linkClass}
          >
            <Cpu className="w-3.5 h-3.5 text-[#94A3B8]" />
            <span>Coding Sandbox</span>
          </a>
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <Link
            to="/login"
            state={{ defaultTab: 'candidate' }}
            className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-all duration-200 ${
              isDark
                ? 'border-slate-700 text-slate-200 hover:border-white hover:text-white'
                : 'border-[#E2E8F0] text-[#0F172A] hover:border-blue-300 hover:text-[#0073E6] bg-white hover:bg-blue-50/40'
            }`}
          >
            Candidate Sign In
          </Link>

          <Link
            to="/login"
            state={{ defaultTab: 'admin' }}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#0073E6] hover:bg-[#005BB5] text-white text-[13px] font-semibold shadow-xs transition-all duration-200"
          >
            <span>Employer Portal</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden p-2 rounded-full transition-colors duration-200 ${isDark ? 'text-white hover:bg-white/10' : 'text-[#0F172A] hover:bg-[#F8FAFC]'}`}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden fixed inset-x-0 top-[72px] min-h-[calc(100vh-72px)] p-6 flex flex-col justify-between border-t ${
            isDark ? 'bg-[#0F172A] text-white border-slate-800' : 'bg-white text-[#0F172A] border-[#E2E8F0]'
          }`}
          data-lenis-prevent
        >
          <nav className="flex flex-col gap-2 pt-2">
            <Link
              to="/job-portal"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-2xl text-sm font-semibold text-[#0F172A] hover:bg-blue-50 hover:text-[#0073E6] transition-colors"
            >
              Seek Thozhil - Job Platform
            </Link>
            <a
              href="/#modules"
              onClick={(e) => handleSectionAnchor(e, 'modules')}
              className="px-4 py-3 rounded-2xl text-sm font-semibold text-[#0F172A] hover:bg-blue-50 hover:text-[#0073E6] transition-colors"
            >
              Capabilities &amp; Modules
            </a>
            <a
              href="/#sandbox"
              onClick={(e) => handleSectionAnchor(e, 'sandbox')}
              className="px-4 py-3 rounded-2xl text-sm font-semibold text-[#0F172A] hover:bg-blue-50 hover:text-[#0073E6] transition-colors"
            >
              Coding Sandbox
            </a>
          </nav>

          <div className="flex flex-col gap-3 pb-8">
            <Link
              to="/login"
              state={{ defaultTab: 'admin' }}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-full bg-[#0073E6] hover:bg-[#005BB5] text-white text-center text-sm font-semibold transition-colors"
            >
              Sign In as Employer / Admin
            </Link>
            <Link
              to="/login"
              state={{ defaultTab: 'candidate' }}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-full border border-[#E2E8F0] text-[#0F172A] text-center text-sm font-semibold"
            >
              Sign In as Candidate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default VltNavbar;
