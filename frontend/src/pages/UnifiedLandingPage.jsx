import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  Button as FluentButton,
  Menu,
  MenuTrigger,
  MenuPopover,
  MenuList,
  MenuItem,
} from '@fluentui/react-components';
import {
  SearchRegular,
  LocationRegular,
  BriefcaseRegular,
  ChevronRightRegular,
  ChevronLeftRegular,
  ChevronDownRegular,
  AddRegular,
  NavigationRegular,
  DismissRegular,
  ShieldCheckmarkFilled,
  LockClosedRegular,
  ArrowRightRegular,
  CopyRegular,
  CheckmarkRegular,
} from '@fluentui/react-icons';
import BrandLogo from '../components/BrandLogo';
import { VltFooter } from '../components/vlt';
import { EmployerMark, RuntimeMark } from '../components/ui/BrandMarks';
import {
  Graduates3DIcon,
  Recruiters3DIcon,
  Authority3DIcon,
  TrustBadge3D,
} from '../components/ui/Icons3D';
import { FeaturedOpportunityCard } from '../components/landing/FeaturedOpportunityCard';
import { RecruitmentPipelineIllustration } from '../components/landing/RecruitmentPipelineIllustration';
import { SandboxIsolationDiagram } from '../components/landing/SandboxIsolationDiagram';
import {
  JobPortalIllust,
  ResumeScreenerIllust,
  ProjectAnalyserIllust,
  VideoInterviewIllust,
  CodingSandboxIllust,
  AuthorityHubIllust,
} from '../components/ui/CategoryIllustrations';
import {
  HorizontalModuleTrack,
  ScrollProgressBar,
  StatCounter,
} from '../components/motion';

const FEATURED_JOBS = [
  {
    id: 'zoho-fs-01',
    company: 'Zoho Corporation',
    headerTint: 'bg-[#EFF6FF] border-blue-100',
    role: 'Senior Full Stack Engineer',
    location: 'Chennai, India',
    type: 'Full-Time',
    experience: '3 - 6 Years',
    salary: '₹18 - 28 LPA',
    department: 'Core SaaS Products',
    tags: ['React', 'Node.js', 'PostgreSQL', 'System Design'],
    evaluationModel: 'Code Sandbox + Technical Interview',
  },
  {
    id: 'freshworks-ai-02',
    company: 'Freshworks',
    headerTint: 'bg-[#ECFDF5] border-emerald-100',
    role: 'AI / ML Platform Engineer',
    location: 'Chennai / Bengaluru (Hybrid)',
    type: 'Full-Time',
    experience: '2 - 5 Years',
    salary: '₹22 - 35 LPA',
    department: 'Cloud & SaaS Platform',
    tags: ['Python', 'PyTorch', 'FastAPI', 'APIs'],
    evaluationModel: 'Resume Screening + Voice Interview',
  },
  {
    id: 'juspay-sys-03',
    company: 'Juspay',
    headerTint: 'bg-[#EFF6FF] border-blue-100',
    role: 'High-Throughput Systems Architect',
    location: 'Bengaluru, India',
    type: 'Full-Time',
    experience: '4 - 8 Years',
    salary: '₹28 - 45 LPA',
    department: 'Payment Gateway Infrastructure',
    tags: ['Rust', 'Go', 'Distributed Systems', 'Linux'],
    evaluationModel: 'Hardened Docker Sandbox (C++ / Go)',
  },
  {
    id: 'swiggy-fe-04',
    company: 'Swiggy',
    headerTint: 'bg-[#FFF7ED] border-orange-100',
    role: 'Frontend Infrastructure Specialist',
    location: 'Bengaluru / Remote',
    type: 'Full-Time',
    experience: '3 - 6 Years',
    salary: '₹20 - 32 LPA',
    department: 'Consumer Apps Platform',
    tags: ['Next.js', 'TypeScript', 'Performance', 'WebGL'],
    evaluationModel: 'Practical Code Review Challenge',
  },
  {
    id: 'razorpay-sec-05',
    company: 'Razorpay',
    headerTint: 'bg-[#EFF6FF] border-blue-100',
    role: 'Cloud Security & Sandbox Engineer',
    location: 'Bengaluru, India',
    type: 'Full-Time',
    experience: '3 - 7 Years',
    salary: '₹25 - 38 LPA',
    department: 'Infrastructure Security',
    tags: ['Docker', 'Kubernetes', 'SIGKILL Quotas', 'AWS'],
    evaluationModel: 'Automated Container Security Audit',
  },
  {
    id: 'cred-data-06',
    company: 'Cred',
    headerTint: 'bg-[#F8FAFC] border-slate-200',
    role: 'Data Platform & Streaming Engineer',
    location: 'Bengaluru, India',
    type: 'Full-Time',
    experience: '2 - 5 Years',
    salary: '₹24 - 36 LPA',
    department: 'Financial Intelligence Services',
    tags: ['Kafka', 'Spark', 'PostgreSQL', 'Airflow'],
    evaluationModel: 'Sprint Log Review & Deliberation',
  },
];

const CATEGORY_TILES = [
  { title: 'Seek Thozhil', subtitle: 'Direct roles', Illust: JobPortalIllust, to: '/job-portal' },
  { title: 'Resume Screener', subtitle: 'Qualification parser', Illust: ResumeScreenerIllust, to: '/candidate/resume-check' },
  { title: 'Project Analyser', subtitle: 'Sprint audit', Illust: ProjectAnalyserIllust, to: '/intern' },
  { title: 'Video Interview', subtitle: 'Voice rounds', Illust: VideoInterviewIllust, to: '/candidate' },
  { title: 'Coding Sandbox', subtitle: 'Isolated IDE', Illust: CodingSandboxIllust, to: '/candidate/coding-workspace' },
  { title: 'Authority Hub', subtitle: 'Audit sign-off', Illust: AuthorityHubIllust, to: '/authority' },
];

const DOCKER_RUNTIMES = [
  {
    lang: 'Python 3.12',
    tag: 'python:3.12-slim',
    compile: 'Direct execution',
    exec: 'python3 solution.py',
    cli: 'docker run --rm --network=none --memory=256m --cpus=1.0 --cap-drop=ALL python:3.12-slim python3 solution.py',
  },
  {
    lang: 'Node.js 20',
    tag: 'node:20-slim',
    compile: 'V8 JIT compilation',
    exec: 'node solution.js',
    cli: 'docker run --rm --network=none --memory=256m --cpus=1.0 --cap-drop=ALL node:20-slim node solution.js',
  },
  {
    lang: 'C++ 17',
    tag: 'gcc:13',
    compile: 'g++ -O2 -std=c++17 -o solution',
    exec: './solution',
    cli: 'docker run --rm --network=none --memory=256m --cpus=1.0 --cap-drop=ALL gcc:13 ./solution',
  },
  {
    lang: 'Java 17',
    tag: 'eclipse-temurin:17-jdk-alpine',
    compile: 'javac Solution.java',
    exec: 'java Solution',
    cli: 'docker run --rm --network=none --memory=256m --cpus=1.0 --cap-drop=ALL eclipse-temurin:17-jdk-alpine java Solution',
  },
];

const TRENDING_TAGS = [
  'Remote Roles',
  'Full Stack Developer',
  'Python & Backend',
  'DevOps & Cloud',
  'SDE-2',
  'Fresher Opportunities',
];

const TRUST_COMMITMENTS = [
  { label: '5,000+ Verified Openings', kind: 'openings' },
  { label: '350+ Enterprise Employers', kind: 'employers' },
  { label: 'Zero Resume Spammers', kind: 'shield' },
  { label: 'Direct Fast-Track Hiring', kind: 'fast' },
];

export default function UnifiedLandingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const jobsScrollerRef = useRef(null);
  const dragStateRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const dragCleanupRef = useRef(null);

  useEffect(() => () => dragCleanupRef.current?.(), []);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeRuntimeIdx, setActiveRuntimeIdx] = useState(0);
  const [copiedCli, setCopiedCli] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [savedJobs, setSavedJobs] = useState({});
  const [isDraggingCards, setIsDraggingCards] = useState(false);

  const handleCopyCli = async () => {
    const cliText = DOCKER_RUNTIMES[activeRuntimeIdx].cli;
    try {
      let copied = false;
      if (navigator?.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(cliText);
          copied = true;
        } catch {
          copied = false;
        }
      }
      if (!copied) {
        const el = document.createElement('textarea');
        el.value = cliText;
        el.setAttribute('readonly', '');
        el.style.position = 'absolute';
        el.style.left = '-9999px';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedCli(true);
      setTimeout(() => setCopiedCli(false), 1800);
    } catch {
      setCopiedCli(false);
    }
  };

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }
    }
  }, [location.hash]);

  const handleSectionAnchor = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `/#${sectionId}`);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.append('q', searchQuery);
    if (selectedLocation) params.append('location', selectedLocation);
    if (selectedExperience) params.append('experience', selectedExperience);
    navigate(`/job-portal?${params.toString()}`);
  };

  const handleQuickTagClick = (tag) => {
    navigate(`/job-portal?q=${encodeURIComponent(tag)}`);
  };

  const toggleSaveJob = (e, jobId) => {
    e.stopPropagation();
    setSavedJobs((prev) => ({ ...prev, [jobId]: !prev[jobId] }));
  };

  const scrollJobs = (dir) => {
    if (!jobsScrollerRef.current) return;
    jobsScrollerRef.current.scrollBy({
      left: dir === 'left' ? -360 : 360,
      behavior: 'smooth',
    });
  };

  const handleScrollerMouseDown = (e) => {
    const scroller = jobsScrollerRef.current;
    if (e.button !== 0 || !scroller) return;
    if (e.target.closest('button, input, select, textarea')) return;
    e.preventDefault();

    const startX = e.clientX;
    const startScrollLeft = scroller.scrollLeft;
    dragStateRef.current = {
      active: true,
      startX,
      scrollLeft: startScrollLeft,
      moved: false,
    };
    scroller.style.scrollBehavior = 'auto';
    setIsDraggingCards(true);

    const onMove = (ev) => {
      if (!dragStateRef.current.active || !jobsScrollerRef.current) return;
      const walk = ev.clientX - dragStateRef.current.startX;
      if (Math.abs(walk) > 6) {
        dragStateRef.current.moved = true;
      }
      jobsScrollerRef.current.scrollLeft = dragStateRef.current.scrollLeft - walk;
    };

    dragCleanupRef.current?.();
    const cleanupListeners = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      dragCleanupRef.current = null;
    };

    const onUp = () => {
      dragStateRef.current.active = false;
      if (jobsScrollerRef.current) {
        jobsScrollerRef.current.style.scrollBehavior = '';
      }
      setIsDraggingCards(false);
      cleanupListeners();
      setTimeout(() => {
        dragStateRef.current.moved = false;
      }, 0);
    };

    dragCleanupRef.current = cleanupListeners;
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const handleScrollerClickCapture = (e) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111827] font-sans selection:bg-[#0062D1] selection:text-white flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#0062D1] focus:text-white focus:text-sm focus:font-semibold focus:rounded-full"
        >
          Skip to content
        </a>

        <ScrollProgressBar />

        {/* Amplitude 01-Style Top Navigation Bar */}
        <header className="sticky top-0 z-40 h-[68px] bg-white/95 backdrop-blur-sm border-b border-[#E2E4E9]">
          <div className="max-w-[1320px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-6 min-w-0">
              <Link to="/" className="flex items-center gap-2 shrink-0">
                <BrandLogo imageClassName="h-7 sm:h-8 w-auto max-w-[155px]" />
              </Link>

              <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 text-[13px] font-medium text-[#4B5563]">
                <Link
                  to="/job-portal"
                  className="px-3 py-1.5 rounded-lg hover:bg-[#F7F8FA] hover:text-[#111827] transition-colors"
                >
                  Seek Thozhil
                </Link>
                <a
                  href="/#modules"
                  onClick={(e) => handleSectionAnchor(e, 'modules')}
                  className="px-3 py-1.5 rounded-lg hover:bg-[#F7F8FA] hover:text-[#111827] transition-colors"
                >
                  Modules
                </a>
                <a
                  href="/#sandbox"
                  onClick={(e) => handleSectionAnchor(e, 'sandbox')}
                  className="px-3 py-1.5 rounded-lg hover:bg-[#F7F8FA] hover:text-[#111827] transition-colors"
                >
                  Coding Sandbox
                </a>

                <Menu positioning="below-start">
                  <MenuTrigger disableButtonEnhancement>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-[#F7F8FA] hover:text-[#111827] transition-colors cursor-pointer"
                    >
                      <span>Candidate hub</span>
                      <ChevronDownRegular aria-hidden="true" className="w-3.5 h-3.5 text-[#6B7280]" />
                    </button>
                  </MenuTrigger>
                  <MenuPopover>
                    <MenuList>
                      <MenuItem onClick={() => navigate('/candidate/practice')}>
                        Interview Practice Room
                      </MenuItem>
                      <MenuItem onClick={() => navigate('/candidate/coding-workspace')}>
                        Monaco Code Workspace
                      </MenuItem>
                      <MenuItem onClick={() => navigate('/intern')}>
                        Intern Sprint Logs
                      </MenuItem>
                    </MenuList>
                  </MenuPopover>
                </Menu>

                <Menu positioning="below-start">
                  <MenuTrigger disableButtonEnhancement>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-[#F7F8FA] hover:text-[#111827] transition-colors cursor-pointer"
                    >
                      <span>Recruiter &amp; admin</span>
                      <ChevronDownRegular aria-hidden="true" className="w-3.5 h-3.5 text-[#6B7280]" />
                    </button>
                  </MenuTrigger>
                  <MenuPopover>
                    <MenuList>
                      <MenuItem onClick={() => navigate('/recruiter')}>
                        Recruiter Command Center
                      </MenuItem>
                      <MenuItem onClick={() => navigate('/recruiter/candidates')}>
                        Applicant Pipeline
                      </MenuItem>
                      <MenuItem onClick={() => navigate('/authority')}>
                        Authority Governance
                      </MenuItem>
                    </MenuList>
                  </MenuPopover>
                </Menu>
              </nav>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                to="/login"
                state={{ defaultTab: 'admin' }}
                className="hidden sm:inline-flex items-center px-4 py-2 rounded-full border border-[#0062D1] text-[#0062D1] hover:bg-[#EAF2FE] text-[13px] font-semibold transition-colors"
              >
                Employer Portal
              </Link>
              <Link
                to="/login"
                state={{ defaultTab: 'candidate' }}
                className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-[#0062D1] hover:bg-[#004EA8] text-white text-[13px] font-semibold transition-colors"
              >
                Candidate Sign In
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden p-2 rounded-full border border-[#E2E4E9] text-[#4B5563] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <DismissRegular className="w-5 h-5" /> : <NavigationRegular className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen ? (
            <div className="lg:hidden bg-white border-b border-[#E2E4E9] px-4 py-4 space-y-2 shadow-lg">
              <Link to="/job-portal" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-[#111827] hover:bg-[#F7F8FA]">
                Seek Thozhil
              </Link>
              <a href="/#modules" onClick={(e) => handleSectionAnchor(e, 'modules')} className="block px-3 py-2 rounded-lg text-sm font-medium text-[#111827] hover:bg-[#F7F8FA]">
                Modules
              </a>
              <a href="/#sandbox" onClick={(e) => handleSectionAnchor(e, 'sandbox')} className="block px-3 py-2 rounded-lg text-sm font-medium text-[#111827] hover:bg-[#F7F8FA]">
                Coding Sandbox
              </a>
              <Link to="/candidate/practice" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-[#4B5563] hover:bg-[#F7F8FA]">
                Interview Practice Room
              </Link>
              <Link to="/recruiter" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-[#4B5563] hover:bg-[#F7F8FA]">
                Recruiter Command Center
              </Link>
              <div className="pt-2 flex gap-2">
                <Link to="/login" state={{ defaultTab: 'admin' }} className="flex-1 text-center px-3 py-2 rounded-full border border-[#0062D1] text-[#0062D1] text-xs font-semibold">
                  Employer Portal
                </Link>
                <Link to="/login" state={{ defaultTab: 'candidate' }} className="flex-1 text-center px-3 py-2 rounded-full bg-[#0062D1] text-white text-xs font-semibold">
                  Candidate Sign In
                </Link>
              </div>
            </div>
          ) : null}
        </header>

        <main id="main" tabIndex="-1" className="flex-1 focus-visible:outline-none">
          {/* 1. AMPLITUDE 01-STYLE CENTERED HERO WITH ARCHITECTURAL GEOMETRY FLANKS */}
          <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFF] to-[#FFFFFF] pt-12 pb-12 sm:pt-16 sm:pb-14 border-b border-[#E2E4E9]">
            {/* Left Geometric Architectural Shapes (Amplitude 01 visual signature) */}
            <svg
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute -left-8 top-6 w-56 h-72 select-none opacity-85"
              viewBox="0 0 220 280"
              fill="none"
            >
              <circle cx="32" cy="70" r="34" fill="#99F6E4" />
              <rect x="0" y="96" width="96" height="44" fill="#FCE7F3" />
              <rect x="0" y="140" width="44" height="44" fill="#BFDBFE" />
              <path d="M168 96 A58 58 0 1 0 110 154 L110 96 Z" fill="#BAE6FD" />
              <path d="M110 38 A58 58 0 0 1 168 96 L110 96 Z" fill="#F0F9FF" />
            </svg>

            {/* Right Geometric Architectural Shapes (Amplitude 01 visual signature) */}
            <svg
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute -right-8 top-6 w-56 h-72 select-none opacity-85"
              viewBox="0 0 220 280"
              fill="none"
            >
              <path d="M20 132 L110 42 L110 132 Z" fill="#FCE7F3" />
              <rect x="110" y="42" width="52" height="44" fill="#FFFFFF" stroke="#E2E4E9" />
              <rect x="162" y="42" width="58" height="44" fill="#99F6E4" />
              <circle cx="164" cy="148" r="56" fill="#BAE6FD" />
            </svg>

            <div className="relative z-10 max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <h1 className="text-[36px] sm:text-[50px] lg:text-[56px] font-semibold tracking-[-0.03em] leading-[1.09] text-[#0F172A] max-w-[20ch] mx-auto">
                  Find careers that value your actual skills.{' '}
                  <span className="font-serif italic font-normal text-[#0062D1] text-[1.08em] tracking-[-0.015em]">
                    Evaluated honestly, hired directly.
                  </span>
                </h1>

                <p className="text-[15px] sm:text-[17px] text-[#475569] leading-[1.68] max-w-[54ch] mx-auto font-normal">
                  Connect verified engineering talent with active hiring teams through air-gapped technical evaluations and structured video interviews.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <Link
                    to="/job-portal"
                    className="px-6 py-2.5 rounded-full bg-[#0062D1] hover:bg-[#004EA8] text-white text-sm font-semibold transition-colors shadow-xs"
                  >
                    Browse active opportunities
                  </Link>
                  <Link
                    to="/login"
                    state={{ defaultTab: 'admin' }}
                    className="px-6 py-2.5 rounded-full bg-white hover:bg-[#F7F8FA] text-[#0062D1] border border-[#0062D1] text-sm font-semibold transition-colors"
                  >
                    Employer Portal
                  </Link>
                </div>
              </motion.div>

              {/* Direct Search & Filter Bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="bg-white border border-[#E2E4E9] rounded-2xl shadow-[0_6px_24px_rgba(16,24,40,0.05)] p-3 flex flex-col md:flex-row items-stretch md:items-center gap-2.5 text-left max-w-[920px] mx-auto"
              >
                <div className="flex-[1.3] relative flex items-center">
                  <SearchRegular aria-hidden="true" className="w-4 h-4 text-[#6B7280] absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    name="q"
                    autoComplete="off"
                    aria-label="Search skills, designations, or companies"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Skills, designations, companies…"
                    className="w-full pl-10 pr-4 py-2 text-[13px] font-medium bg-[#F7F8FA] focus:bg-white rounded-full border border-[#E2E4E9] focus-visible:border-[#0062D1] focus-visible:ring-2 focus-visible:ring-[#0062D1]/25 focus-visible:outline-none text-[#111827] placeholder:text-[#9CA3AF]"
                  />
                </div>

                <div className="flex-1 relative flex items-center">
                  <BriefcaseRegular aria-hidden="true" className="w-4 h-4 text-[#6B7280] absolute left-3.5 pointer-events-none" />
                  <select
                    name="experience"
                    value={selectedExperience}
                    onChange={(e) => setSelectedExperience(e.target.value)}
                    aria-label="Experience level"
                    className="w-full pl-10 pr-4 py-2 text-[13px] font-medium bg-[#F7F8FA] focus:bg-white rounded-full border border-[#E2E4E9] focus-visible:border-[#0062D1] focus-visible:ring-2 focus-visible:ring-[#0062D1]/25 focus-visible:outline-none text-[#4B5563] cursor-pointer"
                  >
                    <option value="">Experience (All)</option>
                    <option value="fresher">Fresher / Graduate</option>
                    <option value="1-3">1 - 3 Years</option>
                    <option value="3-5">3 - 5 Years</option>
                    <option value="5+">5+ Years</option>
                  </select>
                </div>

                <div className="flex-1 relative flex items-center">
                  <LocationRegular aria-hidden="true" className="w-4 h-4 text-[#6B7280] absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    name="location"
                    autoComplete="off"
                    aria-label="Job location"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    placeholder="Location…"
                    className="w-full pl-10 pr-4 py-2 text-[13px] font-medium bg-[#F7F8FA] focus:bg-white rounded-full border border-[#E2E4E9] focus-visible:border-[#0062D1] focus-visible:ring-2 focus-visible:ring-[#0062D1]/25 focus-visible:outline-none text-[#111827] placeholder:text-[#9CA3AF]"
                  />
                </div>

                <FluentButton type="submit" appearance="primary" shape="circular" className="shrink-0">
                  Search roles
                </FluentButton>
              </form>

              <div className="flex flex-wrap items-center justify-center gap-1.5 text-[12px]">
                <span className="text-[#4B5563] font-medium mr-1">Trending:</span>
                {TRENDING_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleQuickTagClick(tag)}
                    className="px-3 py-1 rounded-full bg-white border border-[#E2E4E9] hover:border-[#0062D1] hover:text-[#0062D1] focus-visible:ring-2 focus-visible:ring-[#0062D1]/30 focus-visible:outline-none text-[#4B5563] font-medium transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 2. AMPLITUDE 01-STYLE CONTINUOUS RUNNING TRUSTED PARTNER MARQUEE */}
          <section aria-label="Trusted hiring partners" className="bg-[#F7F8FA] border-b border-[#E2E4E9] py-6">
            <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-center">
              <p className="text-xs font-semibold text-[#111827]">
                Trusted hiring partners
              </p>
              <div className="thozhil-marquee-wrapper relative py-1">
                <div className="thozhil-marquee-track">
                  {[0, 1].map((copyIdx) => (
                    <div
                      key={copyIdx}
                      aria-hidden={copyIdx === 1}
                      className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12 shrink-0"
                    >
                      {FEATURED_JOBS.map((job) => (
                        <button
                          key={`${copyIdx}-${job.id}`}
                          type="button"
                          tabIndex={copyIdx === 1 ? -1 : undefined}
                          onClick={() => navigate(`/job-portal?q=${encodeURIComponent(job.company)}`)}
                          className="inline-flex items-center gap-2.5 text-[#374151] hover:text-[#0062D1] px-2.5 py-1.5 rounded-xl hover:bg-white/90 border border-transparent hover:border-[#E2E4E9] transition-colors cursor-pointer shrink-0 focus-visible:ring-2 focus-visible:ring-[#0062D1]/30 focus-visible:outline-none"
                        >
                          <EmployerMark company={job.company} className="w-8 h-8 shrink-0" />
                          <span className="text-sm font-semibold tracking-tight whitespace-nowrap">{job.company}</span>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 3. SKY-FRAMED INTERACTIVE PRODUCT STUDIO SHOWCASE */}
          <section className="py-12 sm:py-16 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2.5 max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-[34px] font-semibold tracking-[-0.025em] leading-[1.16] text-[#0F172A]">
                Verified evaluation architecture
              </h2>
              <p className="text-[15px] text-[#475569] leading-[1.62]">
                Explore every core module and verify container isolation, voice rooms, and resume screening live.
              </p>
            </div>

            {/* Signature Sky-Blue Framed App Window */}
            <div className="rounded-2xl border-[5px] border-[#BAE6FD]/85 bg-white shadow-[0_20px_50px_rgba(0,98,209,0.09)] overflow-hidden">
              {/* App Chrome Header */}
              <div className="px-4 sm:px-6 py-3 bg-[#F7F8FA] border-b border-[#E2E4E9] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Link
                    to="/authority"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0062D1] hover:bg-[#004EA8] text-white text-xs font-semibold transition-colors"
                  >
                    <AddRegular className="w-3.5 h-3.5" />
                    <span>Create</span>
                  </Link>
                  <span className="hidden sm:inline text-xs font-medium text-[#475569]">
                    THOZHIL Platform Studio
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to="/job-portal"
                    className="text-xs font-semibold text-[#0062D1] hover:underline"
                  >
                    Open Job Portal
                  </Link>
                </div>
              </div>

              {/* Full-Width 6 Category Tiles + Trust Commitments */}
              <div className="p-5 sm:p-7 space-y-5 bg-white">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
                  {CATEGORY_TILES.map((tile, idx) => {
                    const Illust = tile.Illust;
                    return (
                      <motion.div
                        key={tile.title}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.32, delay: 0.08 + idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Link
                          to={tile.to}
                          className="relative bg-gradient-to-b from-[#EFF6FF] to-[#DBEAFE]/75 border border-blue-200/80 hover:border-[#0062D1] rounded-2xl pt-4 pb-3 px-3 flex flex-col items-center justify-between text-center min-h-[154px] transition-[border-color,box-shadow] duration-200 hover:shadow-[0_12px_26px_rgba(0,98,209,0.12)] group overflow-hidden focus-visible:ring-2 focus-visible:ring-[#0062D1]/40 focus-visible:outline-none"
                        >
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-6 -right-6 w-24 h-32 bg-white/50 rotate-[28deg] rounded-xl transition-transform duration-500 ease-out group-hover:-translate-x-10"
                          />
                          <div className="relative z-10 space-y-0.5">
                            <span className="block text-[13.5px] font-semibold tracking-[-0.01em] text-[#0F172A] group-hover:text-[#0062D1] transition-colors leading-snug">
                              {tile.title}
                            </span>
                            <span className="block text-[11.5px] font-medium text-[#64748B]">
                              {tile.subtitle}
                            </span>
                          </div>
                          <div className="relative z-10 mt-1.5">
                            <Illust className="w-[82px] h-[72px]" />
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Trust Commitments Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[12px] font-medium text-[#475569]">
                  {TRUST_COMMITMENTS.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 bg-[#F7F8FA] border border-[#E2E4E9] rounded-xl px-3.5 py-2.5"
                    >
                      <TrustBadge3D kind={item.kind} className="w-7 h-7 shrink-0" />
                      <span className="text-[#0F172A] font-semibold leading-tight">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-16">
            {/* 4. FEATURED HIGH-IMPACT OPPORTUNITIES (Horizontal Carousel) */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 pt-6 border-t border-[#E2E4E9]"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111827] flex items-center gap-3">
                    <span className="w-1 h-6 bg-[#0062D1] rounded-full shrink-0" />
                    <span>Featured High-Impact Opportunities</span>
                  </h2>
                  <p className="text-sm text-[#4B5563] mt-1 pl-4">
                    Direct recruitment pipeline across verified engineering teams
                  </p>
                </div>

                <Link
                  to="/job-portal"
                  className="inline-flex items-center gap-1.5 self-start sm:self-center px-4 py-1.5 rounded-full bg-white border border-[#E2E4E9] hover:border-[#0062D1] text-[13px] font-semibold text-[#0062D1] transition-colors"
                >
                  <span>Browse all 500+ open positions</span>
                </Link>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => scrollJobs('left')}
                  aria-label="Scroll opportunities left"
                  className="hidden md:flex absolute -left-3 top-[118px] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-sm border border-[#E2E4E9] items-center justify-center text-[#4B5563] hover:text-[#0062D1] transition-colors cursor-pointer"
                >
                  <ChevronLeftRegular className="w-5 h-5" />
                </button>

                <div
                  ref={jobsScrollerRef}
                  onMouseDown={handleScrollerMouseDown}
                  onDragStart={(e) => e.preventDefault()}
                  onClickCapture={handleScrollerClickCapture}
                  className={`flex gap-5 overflow-x-auto pt-2 pb-2 select-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${
                    isDraggingCards
                      ? 'scroll-auto cursor-grabbing'
                      : 'scroll-smooth cursor-grab'
                  }`}
                >
                  {FEATURED_JOBS.map((job) => (
                    <FeaturedOpportunityCard
                      key={job.id}
                      job={job}
                      isSaved={!!savedJobs[job.id]}
                      onToggleSave={toggleSaveJob}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollJobs('right')}
                  aria-label="Scroll opportunities right"
                  className="flex absolute right-0 sm:-right-3 top-[118px] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-sm border border-[#E2E4E9] items-center justify-center text-[#4B5563] hover:text-[#0062D1] transition-colors cursor-pointer"
                >
                  <ChevronRightRegular className="w-5 h-5" />
                </button>
              </div>
            </motion.section>

            {/* 5. FIVE CORE TALENT MODULES (#modules Interactive Master-Detail Showcase) */}
            <HorizontalModuleTrack />

            {/* 6. HOW THOZHIL SERVES EACH ROLE */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 pt-2"
            >
              <div className="max-w-3xl space-y-3">
                <h2 className="font-display text-[26px] sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.15] text-[#0F172A] flex items-center gap-3">
                  <span className="w-1 h-7 bg-[#0062D1] rounded-full shrink-0" />
                  <span>Traditional hiring black holes are broken.</span>
                </h2>
                <p className="font-sans text-[16px] sm:text-[18.5px] font-normal tracking-[-0.015em] leading-[1.58] text-[#334155] max-w-[54ch] pl-4">
                  THOZHIL powers verified applications through{' '}
                  <span className="font-semibold text-[#0F172A]">air-gapped Docker coding</span>{' '}
                  and{' '}
                  <span className="font-semibold text-[#0F172A]">structured technical interviews.</span>
                </p>
                <div className="pl-4 pt-0.5 flex items-center gap-2 font-sans text-[13.5px] font-medium tracking-[-0.005em] text-[#475569]">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0" />
                  <span>From discovery to offer deliberation, transparent, objective, and verified.</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                  className="group/role bg-white border border-[#E2E4E9] hover:border-[#0062D1]/70 hover:shadow-[0_18px_36px_rgba(0,98,209,0.09)] rounded-2xl overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-200"
                >
                  <div className="relative px-6 pt-6 pb-5 bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFF] to-[#DBEAFE]/65 border-b border-blue-100/80 overflow-hidden">
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-3 -bottom-4 w-36 h-32 text-blue-500/10 transition-transform duration-500 ease-out group-hover/role:scale-110"
                      viewBox="0 0 140 120"
                      fill="none"
                    >
                      <circle cx="105" cy="90" r="46" stroke="currentColor" strokeWidth="14" />
                      <circle cx="105" cy="90" r="24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
                    </svg>
                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <div className="relative overflow-hidden w-[68px] h-[68px] rounded-2xl bg-gradient-to-b from-white to-[#EFF6FF] border border-blue-200/80 group-hover/role:border-[#0062D1]/70 flex items-center justify-center p-2 shadow-[0_10px_22px_rgba(0,98,209,0.1)] transition-[border-color,box-shadow] duration-200">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-5 -right-5 w-14 h-24 bg-white/75 rotate-[28deg] rounded-lg transition-transform duration-500 ease-out group-hover/role:-translate-x-8"
                        />
                        <Graduates3DIcon className="w-12 h-12 relative z-10" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#0062D1]/80 bg-white/90 border border-blue-200/70 px-2.5 py-1 rounded-full tabular-nums">
                        01
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <h3 className="font-display text-[17.5px] font-bold tracking-[-0.02em] leading-[1.28] text-[#0F172A] group-hover/role:text-[#0062D1] transition-colors">
                        For Job Seekers &amp; Graduates
                      </h3>
                      <p className="font-sans text-[13.5px] text-[#475569] leading-[1.68]">
                        One unified verified profile. Complete technical assessments once in an air-gapped IDE and interview directly in structured voice rooms without waiting weeks for initial recruiter responses.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E2E4E9]/70 flex items-center justify-between">
                      <Link
                        to="/job-portal"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EAF2FE] hover:bg-[#0062D1] text-[#0062D1] hover:text-white text-[13px] font-semibold transition-colors w-fit focus-visible:ring-2 focus-visible:ring-[#0062D1]/40 focus-visible:outline-none"
                      >
                        <span>Explore opportunities</span>
                        <ArrowRightRegular aria-hidden="true" className="w-3.5 h-3.5 transition-transform duration-200 group-hover/role:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                  className="group/role bg-white border border-[#E2E4E9] hover:border-[#059669]/70 hover:shadow-[0_18px_36px_rgba(5,150,105,0.09)] rounded-2xl overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-200"
                >
                  <div className="relative px-6 pt-6 pb-5 bg-gradient-to-br from-[#ECFDF5] via-[#F6FEF9] to-[#D1FAE5]/65 border-b border-emerald-100/80 overflow-hidden">
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-3 -bottom-4 w-36 h-32 text-emerald-500/10 transition-transform duration-500 ease-out group-hover/role:scale-110"
                      viewBox="0 0 140 120"
                      fill="none"
                    >
                      <circle cx="105" cy="90" r="46" stroke="currentColor" strokeWidth="14" />
                      <circle cx="105" cy="90" r="24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
                    </svg>
                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <div className="relative overflow-hidden w-[68px] h-[68px] rounded-2xl bg-gradient-to-b from-white to-[#ECFDF5] border border-emerald-200/80 group-hover/role:border-[#059669]/70 flex items-center justify-center p-2 shadow-[0_10px_22px_rgba(5,150,105,0.1)] transition-[border-color,box-shadow] duration-200">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-5 -right-5 w-14 h-24 bg-white/75 rotate-[28deg] rounded-lg transition-transform duration-500 ease-out group-hover/role:-translate-x-8"
                        />
                        <Recruiters3DIcon className="w-12 h-12 relative z-10" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#059669]/80 bg-white/90 border border-emerald-200/70 px-2.5 py-1 rounded-full tabular-nums">
                        02
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <h3 className="font-display text-[17.5px] font-bold tracking-[-0.02em] leading-[1.28] text-[#0F172A] group-hover/role:text-[#059669] transition-colors">
                        For Recruiters &amp; Talent Teams
                      </h3>
                      <p className="font-sans text-[13.5px] text-[#475569] leading-[1.68]">
                        Zero resume spam. Our qualification screener extracts skills and runs structured technical evaluations systematically, presenting ranked candidate scorecards with transparent proctoring logs.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E2E4E9]/70 flex items-center justify-between">
                      <Link
                        to="/login"
                        state={{ defaultTab: 'admin' }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ECFDF5] hover:bg-[#059669] text-[#059669] hover:text-white text-[13px] font-semibold transition-colors w-fit focus-visible:ring-2 focus-visible:ring-[#059669]/40 focus-visible:outline-none"
                      >
                        <span>Open recruiter portal</span>
                        <ArrowRightRegular aria-hidden="true" className="w-3.5 h-3.5 transition-transform duration-200 group-hover/role:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                  className="group/role bg-white border border-[#E2E4E9] hover:border-[#4F46E5]/70 hover:shadow-[0_18px_36px_rgba(79,70,229,0.09)] rounded-2xl overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-200"
                >
                  <div className="relative px-6 pt-6 pb-5 bg-gradient-to-br from-[#EEF2FF] via-[#F7F8FF] to-[#E0E7FF]/65 border-b border-indigo-100/80 overflow-hidden">
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-3 -bottom-4 w-36 h-32 text-indigo-500/10 transition-transform duration-500 ease-out group-hover/role:scale-110"
                      viewBox="0 0 140 120"
                      fill="none"
                    >
                      <circle cx="105" cy="90" r="46" stroke="currentColor" strokeWidth="14" />
                      <circle cx="105" cy="90" r="24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
                    </svg>
                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <div className="relative overflow-hidden w-[68px] h-[68px] rounded-2xl bg-gradient-to-b from-white to-[#EEF2FF] border border-indigo-200/80 group-hover/role:border-[#4F46E5]/70 flex items-center justify-center p-2 shadow-[0_10px_22px_rgba(79,70,229,0.1)] transition-[border-color,box-shadow] duration-200">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-5 -right-5 w-14 h-24 bg-white/75 rotate-[28deg] rounded-lg transition-transform duration-500 ease-out group-hover/role:-translate-x-8"
                        />
                        <Authority3DIcon className="w-12 h-12 relative z-10" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#4F46E5]/80 bg-white/90 border border-indigo-200/70 px-2.5 py-1 rounded-full tabular-nums">
                        03
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <h3 className="font-display text-[17.5px] font-bold tracking-[-0.02em] leading-[1.28] text-[#0F172A] group-hover/role:text-[#4F46E5] transition-colors">
                        For Engineering Leads &amp; Authorities
                      </h3>
                      <p className="font-sans text-[13.5px] text-[#475569] leading-[1.68]">
                        Review real sprint code submissions through the Project Analyser, inspect structured code critiques, and record hiring decisions cleanly on a transparent, auditable candidate ledger.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E2E4E9]/70 flex items-center justify-between">
                      <Link
                        to="/login"
                        state={{ defaultTab: 'admin' }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EEF2FF] hover:bg-[#4F46E5] text-[#4F46E5] hover:text-white text-[13px] font-semibold transition-colors w-fit focus-visible:ring-2 focus-visible:ring-[#4F46E5]/40 focus-visible:outline-none"
                      >
                        <span>Access authority room</span>
                        <ArrowRightRegular aria-hidden="true" className="w-3.5 h-3.5 transition-transform duration-200 group-hover/role:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.section>

            {/* 7. MULTI-LANGUAGE DOCKER SANDBOX (#sandbox Split Editorial Showcase) */}
            <motion.section
              id="sandbox"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-[76px] pt-8 border-t border-[#E2E4E9]"
            >
              <div className="relative flex flex-col lg:flex-row items-stretch">
                {/* Left Tinted Diagram & Editorial Copy Card (Reference Left Panel) */}
                <div className="lg:w-[40%] rounded-2xl bg-gradient-to-br from-[#F4F7FC] via-[#F9FBFF] to-[#EEF4FD] border border-[#E2E8F0] p-6 sm:p-7 lg:pr-12 flex flex-col justify-between gap-4 relative z-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DBEAFE] font-sans text-[11.5px] font-semibold text-[#0062D1] shadow-2xs">
                      <ShieldCheckmarkFilled aria-hidden="true" className="w-3.5 h-3.5" />
                      <span>Isolated execution</span>
                    </span>
                  </div>

                  <SandboxIsolationDiagram runtime={DOCKER_RUNTIMES[activeRuntimeIdx]} />

                  <div className="space-y-2">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] leading-[1.2] text-[#0F172A]">
                      Multi-Language Docker Sandbox
                    </h2>
                    <p className="font-sans text-[13.5px] text-[#475569] leading-[1.62]">
                      Zero network access, root privilege dropping, hard 256MB memory ceilings, and strict CPU quotas ensure candidate code runs in an isolated, tamper-proof environment.
                    </p>
                  </div>
                </div>

                {/* Right Overlapping White Container Directory Card (Reference Right Panel) */}
                <div className="mt-4 lg:mt-0 lg:w-[64%] lg:-ml-6 bg-white border border-[#E2E8F0] rounded-2xl shadow-[0_14px_38px_rgba(15,23,42,0.06)] p-5 sm:p-7 relative z-10 flex flex-col justify-between space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#0F172A]">
                      Container runtimes &amp; policy
                    </h3>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 rounded-full">
                      <LockClosedRegular aria-hidden="true" className="w-3.5 h-3.5 text-[#0062D1]" />
                      <span>network_mode: &quot;none&quot;</span>
                    </span>
                  </div>

                  {/* 2x2 Pill-Bordered Runtime Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {DOCKER_RUNTIMES.map((r, i) => {
                      const isActive = i === activeRuntimeIdx;
                      return (
                        <button
                          key={r.lang}
                          type="button"
                          onClick={() => setActiveRuntimeIdx(i)}
                          aria-pressed={isActive}
                          className={`rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-[#0062D1]/35 focus-visible:outline-none ${
                            isActive
                              ? 'border-2 border-[#0062D1] bg-[#F8FAFF] shadow-[0_6px_16px_rgba(0,98,209,0.08)]'
                              : 'border border-[#E2E8F0] bg-white hover:border-[#0062D1]/60 hover:bg-[#F8FAFC]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center shrink-0 p-1">
                              <RuntimeMark lang={r.lang} className="w-8 h-8" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-display text-[15px] font-bold tracking-[-0.015em] text-[#0F172A] tabular-nums truncate">
                                  {r.lang}
                                </span>
                                {isActive ? (
                                  <span className="px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#137333] font-sans text-[10px] font-semibold shrink-0">
                                    Active
                                  </span>
                                ) : null}
                              </div>
                              <div className="font-mono text-[11px] font-medium text-[#64748B] truncate mt-0.5">
                                {r.tag}
                              </div>
                            </div>
                          </div>
                          <ChevronRightRegular
                            aria-hidden="true"
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isActive ? 'text-[#0062D1] translate-x-0.5' : 'text-[#94A3B8]'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Runtime Compile / Execute / CLI Strip */}
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3.5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <div>
                          <span className="font-sans font-medium text-[#64748B]">Compile: </span>
                          <span
                            className={
                              /^(g\+\+|javac)\b/.test(DOCKER_RUNTIMES[activeRuntimeIdx].compile)
                                ? 'font-mono font-medium text-[#0F172A]'
                                : 'font-sans font-medium text-[#0F172A]'
                            }
                          >
                            {DOCKER_RUNTIMES[activeRuntimeIdx].compile}
                          </span>
                        </div>
                        <div>
                          <span className="font-sans font-medium text-[#64748B]">Execute: </span>
                          <code className="font-mono font-medium text-[#0F172A]">
                            {DOCKER_RUNTIMES[activeRuntimeIdx].exec}
                          </code>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] font-medium text-[#475569] tabular-nums">
                        <span className="px-2 py-0.5 rounded bg-white border border-[#E2E8F0]">256 MB</span>
                        <span className="px-2 py-0.5 rounded bg-white border border-[#E2E8F0]">1.0 vCPU</span>
                        <span className="px-2 py-0.5 rounded bg-white border border-[#E2E8F0]">10s SIGKILL</span>
                        <span className="px-2 py-0.5 rounded bg-white border border-[#E2E8F0]">cap_drop=[&quot;ALL&quot;]</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2.5 border-t border-[#E2E8F0]">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="px-2 py-0.5 rounded bg-[#E6F4EA] text-[#137333] text-[10.5px] font-sans font-semibold shrink-0">
                          Verified
                        </span>
                        <AnimatePresence mode="wait">
                          <motion.code
                            key={DOCKER_RUNTIMES[activeRuntimeIdx].tag}
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -3 }}
                            transition={{ duration: 0.12 }}
                            className="truncate font-mono text-[11.5px] font-medium tracking-[-0.015em] text-[#0F172A]"
                            title={DOCKER_RUNTIMES[activeRuntimeIdx].cli}
                          >
                            {DOCKER_RUNTIMES[activeRuntimeIdx].cli}
                          </motion.code>
                        </AnimatePresence>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyCli}
                        aria-live="polite"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#EAF2FE] text-[#0F172A] hover:text-[#0062D1] border border-[#D0D5DD] text-xs font-sans font-semibold transition-colors cursor-pointer shrink-0 focus-visible:ring-2 focus-visible:ring-[#0062D1]/30 focus-visible:outline-none"
                      >
                        {copiedCli ? (
                          <>
                            <CheckmarkRegular aria-hidden="true" className="w-3.5 h-3.5 text-[#137333]" />
                            <span className="text-[#137333]">Copied</span>
                          </>
                        ) : (
                          <>
                            <CopyRegular aria-hidden="true" className="w-3.5 h-3.5 text-[#0062D1]" />
                            <span>Copy policy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-center pt-0.5">
                    <Link
                      to="/candidate/coding-workspace"
                      className="inline-flex items-center gap-1 font-sans text-[13.5px] font-semibold text-[#0062D1] hover:underline"
                    >
                      <span>Open Coding Sandbox</span>
                      <ChevronRightRegular aria-hidden="true" className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* 8. PLATFORM FIGURES */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="py-6 border-y border-[#E2E4E9]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E4E9] text-[#111827]">
                <div className="py-3 sm:py-0 sm:pr-6">
                  <StatCounter value="5" suffix="" label="Integrated Assessment Modules" />
                </div>
                <div className="py-3 sm:py-0 sm:px-6">
                  <StatCounter value="4" suffix=" Runtimes" label="Air-Gapped Docker Execution" />
                </div>
                <div className="py-3 sm:py-0 sm:px-6">
                  <StatCounter value="6" suffix=" Stages" label="Structured Recruitment Machine" />
                </div>
                <div className="py-3 sm:py-0 sm:pl-6">
                  <StatCounter value="100" suffix="%" label="Zero Host Network Leakage" />
                </div>
              </div>
            </motion.section>

            {/* 9. CALL TO ACTION */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group/cta p-7 sm:p-10 bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFF] to-[#EAF2FE]/80 border border-blue-200/80 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-8"
            >
              <RecruitmentPipelineIllustration className="w-56 sm:w-64 lg:w-72 h-auto shrink-0" />
              <div className="flex-1 flex flex-col xl:flex-row xl:items-center justify-between gap-6 w-full">
                <div className="space-y-2 max-w-xl">
                  <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-[-0.025em] leading-[1.2] text-[#0F172A]">
                    Transform your recruitment pipeline today.
                  </h2>
                  <p className="font-sans text-[#475569] text-sm sm:text-[15px] leading-[1.64]">
                    Explore opportunities across top technology leaders, or launch automated evaluation suites for your hiring pipeline.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    to="/job-portal"
                    className="px-5 py-2.5 rounded-full bg-[#0062D1] hover:bg-[#004EA8] text-white font-semibold text-sm transition-colors"
                  >
                    Browse active opportunities
                  </Link>
                  <Link
                    to="/login"
                    state={{ defaultTab: 'admin' }}
                    className="px-5 py-2.5 rounded-full bg-white hover:bg-[#F5F7FA] text-[#111827] border border-[#E2E4E9] font-semibold text-sm transition-colors"
                  >
                    Employer sign in
                  </Link>
                </div>
              </div>
            </motion.section>
          </div>
        </main>

        <VltFooter />
      </div>
    </MotionConfig>
  );
}
