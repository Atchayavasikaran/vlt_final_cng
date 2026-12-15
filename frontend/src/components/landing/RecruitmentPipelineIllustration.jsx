import React from 'react';

export const RecruitmentPipelineIllustration = ({ className = 'w-64 h-auto' }) => (
  <svg
    viewBox="0 0 280 176"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`${className} select-none pointer-events-none overflow-visible`}
  >
    {/* Soft circular backdrop discs */}
    <circle cx="80" cy="76" r="56" fill="#FFFFFF" fillOpacity="0.88" stroke="#DBEAFE" strokeWidth="1" />
    <circle cx="198" cy="96" r="56" fill="#FFFFFF" fillOpacity="0.88" stroke="#DBEAFE" strokeWidth="1" />

    {/* Subtle pipeline dialogue connection arc */}
    <path
      d="M126 116C134 106 144 106 152 116"
      stroke="#0062D1"
      strokeOpacity="0.35"
      strokeWidth="1.6"
      strokeDasharray="3 3"
      strokeLinecap="round"
    />

    {/* Left Figure: Candidate / Engineer */}
    <g clipPath="url(#cta-left-disc)">
      {/* Jacket & shirt */}
      <path
        d="M36 132C38 104 54 90 74 90C94 90 108 102 126 116L119 125L103 116V138H44L36 132Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M62 92V134" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M77 92V134" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M51 104L52 134" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M90 103L118 119" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
      {/* Extending hand */}
      <path
        d="M123 116C128 116 132 118 132 121C132 124 128 125 122 124"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Neck & collar */}
      <path d="M68 83V91C71 93 76 93 79 91V83" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Head */}
      <path
        d="M66 64C66 56 72 52 79 52C86 52 90 57 90 65C90 75 84 83 77 83C70 83 66 76 66 64Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hair */}
      <path
        d="M64 66C61 59 64 49 74 47C82 45 90 48 92 55C93 58 91 61 88 61C84 61 81 58 77 58C73 58 70 62 69 67C67 68 65 67 64 66Z"
        fill="#0F172A"
      />
      {/* Ear & glasses */}
      <circle cx="66" cy="68" r="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.6" />
      <circle cx="78" cy="66" r="3.6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.4" />
      <circle cx="87" cy="66" r="3.4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.4" />
      <line x1="81.6" y1="66" x2="83.6" y2="66" stroke="#0F172A" strokeWidth="1.4" />
      <line x1="69" y1="66" x2="74.4" y2="66" stroke="#0F172A" strokeWidth="1.3" />
      {/* Smile */}
      <path d="M79 75C81 76.8 84 76.5 85.5 74.5" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
    </g>

    {/* Left Speech / Evaluation Code Bubble */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:center] group-hover/cta:-translate-y-1">
      <path
        d="M114 34C114 25.7 120.7 19 129 19C137.3 19 144 25.7 144 34C144 42.3 137.3 49 129 49C125.9 49 123.1 48 120.7 46.4L113.5 48.5L116.1 41.8C114.8 39.5 114 36.8 114 34Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="123" y1="31" x2="135" y2="31" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="123" y1="37" x2="132" y2="37" stroke="#0062D1" strokeWidth="1.8" strokeLinecap="round" />
    </g>

    {/* Right Figure: Engineering Lead / Hiring Partner */}
    <g clipPath="url(#cta-right-disc)">
      {/* Torso & sleeve */}
      <path
        d="M178 106L162 124L172 132L185 118L185 152H235L233 114C231 102 221 96 208 96C194 96 184 100 178 106Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M189 108V125" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M222 110L223 148" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M186 140H225" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
      {/* Thumbs-up hand */}
      <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:right_center] group-hover/cta:-translate-x-1 group-hover/cta:-translate-y-0.5">
        <path
          d="M162 124H151C149.2 124 148 125.2 148 127C148 128.5 149 129.6 150.5 129.8H161.5L162 124Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M155 124V117.5C155 116 157 115.8 157.5 117.5L159 124"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {/* Back hair wave */}
      <path
        d="M192 78C188 86 190 95 198 96H226C231 92 232 82 226 74C223 64 214 58 205 58C196 58 192 66 192 78Z"
        fill="#0F172A"
      />
      {/* Neck */}
      <path d="M201 89V97C204 99 209 99 211 97V89" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Face */}
      <path
        d="M196 74C196 66 201 62 208 62C214 62 217 67 217 75C217 83 212 90 205 90C199 90 196 83 196 74Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hair bang & headset mic */}
      <path
        d="M196 71C200 71 205 68 208 64C211 66 215 67 217 65C215 60 209 58 204 59C198 60 195 65 196 71Z"
        fill="#0F172A"
      />
      <circle cx="216" cy="76" r="2.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
      <path d="M207 59C212 59 216 64 216 73" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
      {/* Smile & eyes */}
      <circle cx="201" cy="74" r="1.1" fill="#0F172A" />
      <circle cx="208" cy="74" r="1.1" fill="#0F172A" />
      <path d="M201 81C202.5 82.8 205.5 82.8 207 81" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
    </g>

    {/* Right Verified Decision Speech Bubble */}
    <g className="transition-transform duration-300 ease-out [transform-box:fill-box] [transform-origin:center] group-hover/cta:-translate-y-1">
      <path
        d="M156 54C156 46.2 162.2 40 170 40C177.8 40 184 46.2 184 54C184 61.8 177.8 68 170 68C168.1 68 166.2 67.6 164.6 66.9L180.5 68.5L180.2 62.6C182.5 60.2 184 57.3 184 54Z"
        fill="#FFFFFF"
      />
      <path
        d="M156 54C156 46.2 162.2 40 170 40C177.8 40 184 46.2 184 54C184 56.6 183.3 59 182.1 61.1L184.4 67.4L177.7 65.6C175.5 67.1 172.8 68 170 68C162.2 68 156 61.8 156 54Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M164.5 54.5L168.3 58.2L175.8 50.5"
        stroke="#0062D1"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>

    <defs>
      <clipPath id="cta-left-disc">
        <circle cx="80" cy="76" r="55.5" />
      </clipPath>
      <clipPath id="cta-right-disc">
        <circle cx="198" cy="96" r="55.5" />
      </clipPath>
    </defs>
  </svg>
);

export default RecruitmentPipelineIllustration;
