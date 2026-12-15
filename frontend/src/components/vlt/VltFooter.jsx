import React from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from '../BrandLogo';

export const VltFooter = () => {
  return (
    <footer className="bg-[#F5F7FA] text-[#111827] border-t border-[#E5E7EB] pt-14 pb-10">
      <div className="max-w-[1360px] mx-auto px-6 md:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-[#E5E7EB]">
          
          <div className="lg:col-span-2 pr-0 lg:pr-8">
            <Link to="/" className="inline-block mb-3.5">
              <BrandLogo
                imageClassName="h-8 w-auto max-w-[180px]"
                caption="Enterprise Talent Operating System"
                className="gap-3 text-[#111827]"
              />
            </Link>
            <p className="text-[#4B5563] text-sm leading-[1.6] max-w-sm">
              THOZHIL unites job discovery, resume parsing, work-log review, conversational video interviewing, and hardened Docker coding evaluation into one unified hiring engine.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#111827] mb-3.5">
              Platform modules
            </h3>
            <ul className="space-y-2.5 text-[13px] font-medium">
              <li>
                <Link to="/job-portal" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Seek Thozhil - Job Seeking Platform
                </Link>
              </li>
              <li>
                <Link to="/recruiter/resume-screener" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Resume Screener
                </Link>
              </li>
              <li>
                <Link to="/recruiter/intern-logs" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Project Analyser
                </Link>
              </li>
              <li>
                <Link to="/recruiter/interviews" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Video Interviewer
                </Link>
              </li>
              <li>
                <Link to="/recruiter/coding-assessments" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Coding Interviewer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#111827] mb-3.5">
              Candidate hub
            </h3>
            <ul className="space-y-2.5 text-[13px] font-medium">
              <li>
                <Link to="/job-portal" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Explore Opportunities
                </Link>
              </li>
              <li>
                <Link to="/candidate/practice" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Interview Practice Room
                </Link>
              </li>
              <li>
                <Link to="/candidate/coding-workspace" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Monaco Code Workspace
                </Link>
              </li>
              <li>
                <Link to="/intern" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Intern Sprint Logs
                </Link>
              </li>
              <li>
                <Link to="/login" state={{ defaultTab: 'candidate' }} className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Candidate Portal Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#111827] mb-3.5">
              Recruiter &amp; admin
            </h3>
            <ul className="space-y-2.5 text-[13px] font-medium">
              <li>
                <Link to="/recruiter" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Recruiter Command Center
                </Link>
              </li>
              <li>
                <Link to="/recruiter/candidates" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Applicant Pipeline
                </Link>
              </li>
              <li>
                <Link to="/authority" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Authority Governance
                </Link>
              </li>
              <li>
                <Link to="/recruiter/analytics" className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Evaluation Scorecards
                </Link>
              </li>
              <li>
                <Link to="/login" state={{ defaultTab: 'admin' }} className="text-[#4B5563] hover:text-[#0062D1] transition-colors">
                  Employer Sign In
                </Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <div>
            &copy; {new Date().getFullYear()} THOZHIL Ecosystem. All rights reserved.
          </div>
          <div>
            Chennai, Bengaluru, Hyderabad
          </div>
        </div>

      </div>
    </footer>
  );
};

export default VltFooter;
