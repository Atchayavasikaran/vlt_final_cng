import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TabList, Tab, Tooltip } from '@fluentui/react-components';
import {
  ShieldCheckmarkFilled,
  CodeBlockRegular,
  VideoRegular,
  DocumentCheckmarkRegular,
  LockClosedRegular,
  PlayRegular,
  ArrowResetRegular,
  CheckmarkCircleRegular,
} from '@fluentui/react-icons';
import { EmployerMark } from '../ui/BrandMarks';
import RingChart from '@/components/ring-chart';

const AUDIO_SPECTRUM_BARS = [35, 70, 50, 90, 65, 85, 45, 75, 60, 40, 80, 55, 70, 45];
const VOICE_RUBRIC_PILLARS = ['System Design', 'Problem Solving', 'Communication'];
const SANDBOX_TRACE_STEPS = [
  'Mounting workspace read-only with cap_drop=["ALL"]…',
  'Enforcing network_mode="none" and 256 MB memory ceiling…',
  'Running python3 solution.py inside python:3.12-slim…',
  'PASS unit_suite — 4/4 deterministic test cases verified',
];
const HERO_RINGS = [
  { progress: 100, trackClassName: 'text-blue-600/15', progressClassName: 'text-[#0062D1]' },
  { progress: 85, trackClassName: 'text-emerald-600/15', progressClassName: 'text-emerald-600' },
  { progress: 72, trackClassName: 'text-indigo-600/15', progressClassName: 'text-indigo-600' },
];

const TAB_TRANSITION = { duration: 0.16, ease: [0.22, 1, 0.36, 1] };

export const HeroVerificationWorkbench = ({ partners = [], className = 'lg:col-span-6' }) => {
  const [heroTab, setHeroTab] = useState('sandbox');
  const [traceStage, setTraceStage] = useState(SANDBOX_TRACE_STEPS.length);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    if (!isSimulating) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTraceStage(SANDBOX_TRACE_STEPS.length);
      setIsSimulating(false);
      return;
    }

    const timer = setInterval(() => {
      setTraceStage((prev) => {
        if (prev >= SANDBOX_TRACE_STEPS.length) {
          setIsSimulating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 360);

    return () => clearInterval(timer);
  }, [isSimulating]);

  const handleRunTrace = () => {
    setTraceStage(1);
    setIsSimulating(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`${className} bg-white border border-[#E2E4E9] rounded-xl shadow-[0_2px_10px_rgba(16,24,40,0.04)] overflow-hidden`}
    >
      <div className="px-4 py-3 bg-[#F7F8FA] border-b border-[#E2E4E9] flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111827]">
          <ShieldCheckmarkFilled aria-hidden="true" className="w-4 h-4 text-[#0062D1]" />
          <span>Live verification preview</span>
        </span>
        <Link
          to="/job-portal"
          className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EAF2FE] text-[#0062D1] border border-blue-200 text-[11px] font-semibold hover:border-[#0062D1] transition-colors focus-visible:ring-2 focus-visible:ring-[#0062D1]/30 focus-visible:outline-none"
        >
          5,000+ Verified Openings
        </Link>
      </div>

      <div className="px-3 pt-2 border-b border-[#E5E7EB] bg-white">
        <TabList
          selectedValue={heroTab}
          onTabSelect={(_, data) => setHeroTab(String(data.value))}
          size="small"
          aria-label="Preview verification module"
        >
          <Tab value="sandbox" icon={<CodeBlockRegular />}>Sandbox IDE</Tab>
          <Tab value="video" icon={<VideoRegular />}>AI Video</Tab>
          <Tab value="resume" icon={<DocumentCheckmarkRegular />}>Resume NLP</Tab>
        </TabList>
      </div>

      <div className="p-4">
        {heroTab === 'sandbox' ? (
            <motion.div
              key="sandbox"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={TAB_TRANSITION}
              className="space-y-3"
            >
              <div className="rounded-xl bg-[#0F172A] text-slate-100 p-3.5 font-mono text-[11px] space-y-2.5">
                <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                  <span>python:3.12-slim</span>
                  <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                    <LockClosedRegular aria-hidden="true" className="w-3 h-3" />
                    <span>network_mode: &quot;none&quot;</span>
                  </span>
                </div>
                <div className="space-y-1 min-h-[72px]" aria-live="polite">
                  {SANDBOX_TRACE_STEPS.slice(0, traceStage).map((step, index) => {
                    const isFinal = index === SANDBOX_TRACE_STEPS.length - 1;
                    return (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.18 }}
                        className={`flex items-start gap-1.5 leading-relaxed ${
                          isFinal ? 'text-emerald-400 font-semibold' : 'text-slate-300'
                        }`}
                      >
                        <span className="text-sky-400 shrink-0">&gt;</span>
                        <span>{step}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-[#4B5563] px-0.5">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={handleRunTrace}
                  disabled={isSimulating}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F7FA] hover:bg-[#EAF2FE] text-[#111827] hover:text-[#0062D1] border border-[#E5E7EB] text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-[#0062D1]/30 focus-visible:outline-none"
                >
                  {isSimulating ? (
                    <>
                      <ArrowResetRegular aria-hidden="true" className="w-3.5 h-3.5 animate-spin" />
                      <span>Tracing…</span>
                    </>
                  ) : (
                    <>
                      <PlayRegular aria-hidden="true" className="w-3.5 h-3.5 text-[#0062D1]" />
                      <span>Run check trace</span>
                    </>
                  )}
                </motion.button>
                <Link
                  to="/candidate/coding-workspace"
                  className="font-semibold text-[#0062D1] hover:underline focus-visible:ring-2 focus-visible:ring-[#0062D1]/30 focus-visible:outline-none rounded"
                >
                  Open IDE
                </Link>
              </div>
            </motion.div>
          ) : null}

          {heroTab === 'video' ? (
            <motion.div
              key="video"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={TAB_TRANSITION}
              className="space-y-3"
            >
              <div className="rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#111827]">Conversational Voice Room</span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
                    <motion.span
                      aria-hidden="true"
                      animate={{ opacity: [1, 0.35, 1] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                    />
                    <span>Proctored</span>
                  </span>
                </div>
                <div className="flex items-end gap-1 h-8 px-1" aria-hidden="true">
                  {AUDIO_SPECTRUM_BARS.map((h, idx) => (
                    <motion.span
                      key={idx}
                      className="flex-1 rounded-full bg-[#0062D1]/85 origin-bottom"
                      style={{ height: `${h}%` }}
                      animate={{ scaleY: [0.45, 1, 0.55, 0.9, 0.45] }}
                      transition={{
                        duration: 1.15 + (idx % 4) * 0.18,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                        delay: idx * 0.05,
                      }}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-[11px] font-medium text-[#4B5563]">
                  {VOICE_RUBRIC_PILLARS.map((pillar) => (
                    <span
                      key={pillar}
                      className="bg-white border border-[#E5E7EB] rounded-lg px-2 py-1 text-center truncate"
                    >
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-[#4B5563] px-0.5">
                <span>Real-time speech &amp; rubric evaluation</span>
                <Link to="/candidate/practice" className="font-semibold text-[#0062D1] hover:underline">
                  Try practice
                </Link>
              </div>
            </motion.div>
          ) : null}

          {heroTab === 'resume' ? (
            <motion.div
              key="resume"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={TAB_TRANSITION}
              className="space-y-3"
            >
              <div className="flex items-center gap-4 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl p-3">
                <div className="shrink-0 scale-90 -m-2">
                  <RingChart
                    size={52}
                    width={9}
                    gap={3}
                    className="bg-white border border-[#E5E7EB] rounded-2xl"
                    rings={HERO_RINGS}
                  />
                </div>
                <div className="min-w-0 space-y-1.5 flex-1 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4B5563] truncate flex items-center gap-1.5">
                      <CheckmarkCircleRegular aria-hidden="true" className="w-3.5 h-3.5 text-[#0062D1] shrink-0" />
                      <span>Air-gapped isolation</span>
                    </span>
                    <span className="font-mono font-semibold text-[#111827] tabular-nums">100%</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4B5563] truncate flex items-center gap-1.5">
                      <CheckmarkCircleRegular aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Docker sandbox runtimes</span>
                    </span>
                    <span className="font-mono font-semibold text-[#111827] tabular-nums">4 Active</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4B5563] truncate flex items-center gap-1.5">
                      <CheckmarkCircleRegular aria-hidden="true" className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                      <span>Recruitment stages</span>
                    </span>
                    <span className="font-mono font-semibold text-[#111827] tabular-nums">6 Stages</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-[#4B5563] px-0.5">
                <span>Multi-factor qualification extraction</span>
                <Link to="/candidate/resume-check" className="font-semibold text-[#0062D1] hover:underline">
                  Screen resume
                </Link>
              </div>
            </motion.div>
          ) : null}

        <div className="flex items-center justify-between gap-2 pt-3 mt-3 border-t border-[#E5E7EB]/80">
          <span className="text-[11px] font-medium text-[#4B5563]">
            Verified hiring partners
          </span>
          <div className="flex items-center gap-1.5">
            {partners.map((job) => (
              <Tooltip key={job.id} content={`${job.company} — ${job.department}`} relationship="label">
                <Link
                  to={`/job-portal?company=${encodeURIComponent(job.company)}`}
                  aria-label={`${job.company} opportunities`}
                  className="inline-flex rounded-[10px] hover:-translate-y-0.5 transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-[#0062D1]/40 focus-visible:outline-none"
                >
                  <EmployerMark company={job.company} className="w-7 h-7" />
                </Link>
              </Tooltip>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroVerificationWorkbench;
