import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Button as FluentButton, Tooltip } from '@fluentui/react-components';
import {
  ChevronRightRegular,
  HeartRegular,
  HeartFilled,
} from '@fluentui/react-icons';
import {
  JobPortalIllust,
  ResumeScreenerIllust,
  ProjectAnalyserIllust,
  VideoInterviewIllust,
  CodingSandboxIllust,
} from '../ui/CategoryIllustrations';

const MODULES = [
  {
    id: 'seek-thozhil',
    title: 'Seek Thozhil - Job Seeking Platform',
    category: 'Career discovery',
    description: 'Enterprise job marketplace connecting verified talent with active corporate vacancies.',
    Illust: JobPortalIllust,
    metric: '5,000+ Listed Openings',
    to: '/job-portal',
    roleTag: 'Candidate and Employer',
    flow: ['Candidate Profile', 'Direct Role Filter', 'Verified Application'],
  },
  {
    id: 'resume-screener',
    title: 'Resume Screener',
    category: 'Qualification parser',
    description: 'Automated high-throughput resume parsing and multi-factor qualification match scoring.',
    Illust: ResumeScreenerIllust,
    metric: 'Sub-Second Evaluation',
    to: '/recruiter/resume-screener',
    roleTag: 'Recruiter and HR',
    flow: ['PDF / DOCX Upload', 'Skill & Rubric Parser', 'Ranked Shortlist'],
  },
  {
    id: 'project-analyser',
    title: 'Project Analyser',
    category: 'Code and sprint audit',
    description: 'Sprint log review and code diff analysis with structured architectural risk audits.',
    Illust: ProjectAnalyserIllust,
    metric: 'Sprint-Level Verification',
    to: '/recruiter/intern-logs',
    roleTag: 'Authority and Lead',
    flow: ['Commit & Sprint Log', 'Structured Risk Critique', 'Authority Sign-off'],
  },
  {
    id: 'video-interviewer',
    title: 'Video Interviewer',
    category: 'Live voice room',
    description: 'Calibrated conversational video interviews with real-time speech and proctoring analysis.',
    Illust: VideoInterviewIllust,
    metric: 'Real-Time Voice Turns',
    to: '/recruiter/interviews',
    roleTag: 'Recruiter and Candidate',
    flow: ['Device & Mic Check', 'Adaptive Voice Turns', 'Proctored Scorecard'],
  },
  {
    id: 'coding-interviewer',
    title: 'Coding Interviewer',
    category: 'Isolated sandbox',
    description: 'Air-gapped multi-language coding assessments across Python, Node, C++, and Java.',
    Illust: CodingSandboxIllust,
    metric: 'Network-Isolated Execution',
    to: '/recruiter/coding-assessments',
    roleTag: 'Technical Evaluator',
    flow: ['Monaco Problem Spec', 'Docker Sandbox Run', 'Test & Time Ledger'],
  },
];

export const HorizontalModuleTrack = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [savedIds, setSavedIds] = useState({});

  const activeMod = MODULES[selectedIdx];
  const ActiveIllust = activeMod.Illust;
  const isSaved = !!savedIds[activeMod.id];

  const handleModuleClick = (targetPath, roleTag) => {
    if (!isAuthenticated) {
      const lower = (roleTag || '').toLowerCase();
      const defaultTab = lower.includes('candidate') && !lower.includes('recruiter') ? 'candidate' : 'admin';
      navigate('/login', { state: { from: { pathname: targetPath }, defaultTab } });
    } else {
      navigate(targetPath);
    }
  };

  const toggleSave = (id) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <motion.section
      id="modules"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-[72px] w-full py-10 border-t border-[#E5E7EB]"
    >
      <div className="space-y-6 pt-4">
        
        {/* Clean Single-Tone Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-1.5">
            <h2 className="text-2xl sm:text-[30px] font-semibold tracking-[-0.025em] leading-[1.18] text-[#0F172A] flex items-center gap-3">
              <span className="w-1 h-6 bg-[#0062D1] rounded-full shrink-0" />
              <span>Five Core Talent Modules.</span>
            </h2>
            <p className="text-[15px] text-[#475569] leading-[1.62] pl-4">
              Each engine powers a specific phase of candidate intake, evaluation, and verified hiring without disconnected third-party tools.
            </p>
          </div>
          <span className="text-xs font-medium text-[#64748B] self-start md:self-auto">
            5 Core Modules
          </span>
        </div>

        {/* Interactive Master-Detail Directory (Distinct architectural treatment) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E5E7EB] rounded-2xl overflow-hidden bg-white">
          
          {/* Left Index List */}
          <div className="lg:col-span-5 divide-y divide-[#E5E7EB] border-b lg:border-b-0 lg:border-r border-[#E5E7EB]">
            {MODULES.map((mod, idx) => {
              const isSelected = idx === selectedIdx;
              const ModIllust = mod.Illust;
              return (
                <motion.button
                  key={mod.id}
                  type="button"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  onClick={() => setSelectedIdx(idx)}
                  className={`group w-full text-left px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer relative ${
                    isSelected
                      ? 'bg-[#EAF2FE]/75'
                      : 'bg-white hover:bg-[#F7FAFF]'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="active-module-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 top-2 bottom-2 w-1 bg-[#0062D1] rounded-r-full"
                    />
                  ) : null}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <motion.div
                      animate={isSelected ? { scale: 1.04, y: -1 } : { scale: 1, y: 0 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                      className={`relative overflow-hidden w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-b from-[#EFF6FF] to-[#DBEAFE]/80 border flex items-center justify-center shrink-0 p-1 transition-[border-color,box-shadow] duration-200 ${
                        isSelected
                          ? 'border-[#0062D1] shadow-[0_8px_18px_rgba(0,98,209,0.14)]'
                          : 'border-blue-200/80 group-hover:border-[#0062D1]/70 group-hover:shadow-[0_6px_14px_rgba(0,98,209,0.09)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-4 -right-4 w-10 h-16 bg-white/55 rotate-[28deg] rounded-lg transition-transform duration-500 ease-out group-hover:-translate-x-5"
                      />
                      <ModIllust className="w-11 h-11 relative z-10" />
                    </motion.div>
                    <div className="min-w-0">
                      <div className={`text-sm font-semibold truncate transition-colors ${isSelected ? 'text-[#0062D1]' : 'text-[#111827] group-hover:text-[#0062D1]'}`}>
                        {mod.title}
                      </div>
                      <div className="text-xs text-[#4B5563] mt-0.5 truncate">
                        {mod.category}
                      </div>
                    </div>
                  </div>
                  <ChevronRightRegular
                    aria-hidden="true"
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isSelected ? 'text-[#0062D1] translate-x-0.5' : 'text-[#9CA3AF] group-hover:text-[#0062D1] group-hover:translate-x-0.5'
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Right Spotlight Preview Stage */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white overflow-hidden">
            <motion.div
              key={activeMod.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col justify-between"
            >
                <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 border-b border-[#E5E7EB]/70 bg-gradient-to-br from-[#EAF2FE]/70 via-white to-[#F8FAFC]">
                  <motion.div
                    initial={{ scale: 0.9, y: 6, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    whileHover={{ y: -4, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="group relative overflow-hidden w-28 h-28 rounded-2xl bg-gradient-to-b from-[#EFF6FF] to-[#DBEAFE]/80 border border-blue-200/80 hover:border-[#0062D1] flex items-center justify-center shrink-0 p-2 shadow-[0_10px_24px_rgba(0,98,209,0.1)] transition-[border-color,box-shadow] duration-200"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-6 -right-6 w-20 h-32 bg-white/55 rotate-[28deg] rounded-xl transition-transform duration-500 ease-out group-hover:-translate-x-10"
                    />
                    <ActiveIllust className="w-24 h-24 relative z-10" />
                  </motion.div>
                  <div className="space-y-1.5 min-w-0">
                    <div className="text-xs font-semibold text-[#0062D1]">
                      {activeMod.category}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#0F172A]">
                      {activeMod.title}
                    </h3>
                    <p className="text-[14.5px] text-[#475569] leading-[1.62] max-w-[54ch]">
                      {activeMod.description}
                    </p>
                  </div>
                </div>

                {/* Structured Input -> Engine -> Verified Output Architecture Strip */}
                <div className="px-6 sm:px-8 py-5 bg-[#F8FAFC] border-b border-[#E5E7EB]/70">
                  <div className="text-[11px] font-semibold text-[#4B5563] mb-3">
                    Execution pipeline
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(activeMod.flow || []).map((stage, sIdx) => (
                      <motion.div
                        key={stage}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: sIdx * 0.06 }}
                        className="flex items-center gap-2.5 bg-white border border-[#E5E7EB] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#111827]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#EAF2FE] text-[#0062D1] font-mono text-[11px] flex items-center justify-center shrink-0">
                          {sIdx + 1}
                        </span>
                        <span className="truncate">{stage}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

            <div className="p-6 sm:px-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#E5E7EB] px-3 py-1 text-xs font-medium text-[#111827] bg-[#F5F7FA]">
                  {activeMod.metric}
                </span>
                <span className="rounded-full border border-[#E5E7EB] px-3 py-1 text-xs font-medium text-[#4B5563] bg-white">
                  {activeMod.roleTag}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Tooltip content={isSaved ? 'Remove bookmark' : 'Bookmark module'} relationship="label">
                  <button
                    type="button"
                    onClick={() => toggleSave(activeMod.id)}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark module'}
                    aria-pressed={isSaved}
                    className={`p-2 rounded-full border transition-colors cursor-pointer flex items-center justify-center focus-visible:ring-2 focus-visible:ring-[#0062D1]/30 focus-visible:outline-none ${
                      isSaved
                        ? 'border-blue-200 bg-blue-50 text-[#0062D1]'
                        : 'border-[#E5E7EB] text-[#6B7280] hover:text-[#0062D1] hover:border-blue-200'
                    }`}
                  >
                    {isSaved ? <HeartFilled className="w-4 h-4" /> : <HeartRegular className="w-4 h-4" />}
                  </button>
                </Tooltip>

                <FluentButton
                  appearance="primary"
                  shape="circular"
                  onClick={() => handleModuleClick(activeMod.to, activeMod.roleTag)}
                >
                  Open module
                </FluentButton>
              </div>
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
};

export default HorizontalModuleTrack;
