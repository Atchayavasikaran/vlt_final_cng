import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge as FluentBadge, Tooltip } from '@fluentui/react-components';
import {
  CheckmarkStarburstFilled,
  LocationRegular,
  ShieldCheckmarkFilled,
  ArrowRightRegular,
  HeartRegular,
  HeartFilled,
} from '@fluentui/react-icons';
import { EmployerMark } from '../ui/BrandMarks';

export const FeaturedOpportunityCard = ({ job, isSaved, onToggleSave }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      className="snap-start shrink-0 w-[305px] sm:w-[338px] flex flex-col group/card"
    >
      <div className="rounded-2xl bg-white border border-[#E5E7EB] group-hover/card:border-[#0062D1] group-hover/card:shadow-[0_14px_32px_rgba(0,98,209,0.09)] overflow-hidden transition-[border-color,box-shadow] duration-200 flex-1 flex flex-col justify-between">
        {/* Editorial Unstop-style Campaign Poster Header */}
        <div className={`relative px-5 pt-4 pb-4 border-b overflow-hidden ${job.headerTint || 'bg-[#F8FAFC] border-[#E5E7EB]'}`}>
          {/* Architectural SVG contour geometry */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-full w-36 text-white/60 transition-transform duration-500 ease-out group-hover/card:scale-110"
            viewBox="0 0 140 120"
            fill="none"
          >
            <circle cx="115" cy="95" r="46" stroke="currentColor" strokeWidth="14" />
            <circle cx="115" cy="95" r="22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
          </svg>

          <div className="relative z-10 flex items-start justify-between gap-2 mb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <EmployerMark company={job.company} className="w-10 h-10 shrink-0 shadow-xs rounded-[10px]" />
              <div className="min-w-0">
                <div className="flex items-center gap-1 min-w-0">
                  <h4 className="text-[13px] font-semibold text-[#111827] truncate">{job.company}</h4>
                  <Tooltip content="Verified Enterprise Employer" relationship="label">
                    <CheckmarkStarburstFilled aria-label="Verified Employer" className="w-3.5 h-3.5 text-[#0062D1] shrink-0" />
                  </Tooltip>
                </div>
                <span className="text-[11px] font-medium text-[#4B5563] block truncate">{job.department}</span>
              </div>
            </div>
            <FluentBadge appearance="tint" color="brand" shape="rounded" className="shrink-0">
              {job.type}
            </FluentBadge>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/95 border border-slate-200/80 text-[11px] font-semibold text-[#111827] tabular-nums">
              {job.salary}
            </span>
            <span className="text-[11px] font-medium text-[#4B5563] tabular-nums">
              {job.experience}
            </span>
          </div>
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-semibold tracking-[-0.015em] text-[#111827] mb-3 leading-snug group-hover/card:text-[#0062D1] transition-colors">
              {job.role}
            </h3>

            <div className="space-y-1.5 text-[12px] text-[#4B5563] mb-4">
              <div className="flex items-center gap-2">
                <LocationRegular aria-hidden="true" className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                <span className="truncate">{job.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheckmarkFilled aria-hidden="true" className="w-3.5 h-3.5 text-[#0062D1] shrink-0" />
                <span className="truncate" title={job.evaluationModel}>{job.evaluationModel}</span>
              </div>
            </div>
          </div>

          <div className="pt-3.5 border-t border-[#E5E7EB]/80 flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-[#4B5563]">
              Verified pipeline
            </span>
            <Link
              to={`/job-portal?role=${encodeURIComponent(job.role)}`}
              className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#0062D1] hover:bg-[#004EA8] text-white text-[12px] font-semibold transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-[#0062D1]/40 focus-visible:outline-none"
            >
              <span>Apply</span>
              <ArrowRightRegular
                aria-hidden="true"
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover/card:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-2.5 px-1 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-hidden">
          {job.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#E5E7EB] px-3 py-1 text-xs font-medium text-[#4B5563] bg-white truncate"
            >
              {tag}
            </span>
          ))}
        </div>
        <Tooltip content={isSaved ? 'Remove bookmark' : 'Bookmark opportunity'} relationship="label">
          <motion.button
            whileTap={{ scale: 0.84 }}
            type="button"
            onClick={(e) => onToggleSave(e, job.id)}
            aria-label={isSaved ? 'Remove bookmark' : 'Bookmark opportunity'}
            aria-pressed={isSaved}
            className={`p-1.5 rounded-full transition-colors cursor-pointer shrink-0 flex items-center justify-center focus-visible:ring-2 focus-visible:ring-[#0062D1]/30 focus-visible:outline-none ${
              isSaved ? 'text-[#0062D1] bg-[#EAF2FE]' : 'text-[#9CA3AF] hover:text-[#0062D1]'
            }`}
          >
            <motion.span
              animate={isSaved ? { scale: [1, 1.28, 1] } : { scale: 1 }}
              transition={{ duration: 0.25 }}
              className="flex items-center justify-center"
            >
              {isSaved ? <HeartFilled className="w-4 h-4" /> : <HeartRegular className="w-4 h-4" />}
            </motion.span>
          </motion.button>
        </Tooltip>
      </div>
    </motion.div>
  );
};

export default FeaturedOpportunityCard;
