import React from "react";
import dayjs from "dayjs";

const JobCard = (props) => {
  const date1 = dayjs(Date.now());
  const diffInDays = date1.diff(props.postedOn, "day");

  return (
    <article className="glass-panel rounded-xl p-4 sm:p-6 hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-200 group">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 sm:gap-5">
        <div className="flex-1 space-y-3 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2.5 py-0.5 rounded-full">
              {props.category}
            </span>
            <span className="text-xs text-slate-500">
              Posted {diffInDays} days ago
            </span>
          </div>

          <div>
            <h2 className="text-base sm:text-lg font-semibold text-white group-hover:text-violet-300 transition-colors break-words">
              {props.title}
            </h2>
            <p className="text-sm text-slate-400 mt-0.5 break-words">
              {props.company} · {props.type} · {props.experience}
            </p>
          </div>

          <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 sm:line-clamp-3">
            {props.description}
          </p>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {props.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs text-slate-400 bg-slate-800 border border-slate-700 px-2 sm:px-2.5 py-1 rounded-md"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-3 sm:gap-4 md:min-w-[140px] lg:min-w-[160px] pt-3 md:pt-0 border-t md:border-t-0 border-slate-800/60 md:border-none shrink-0">
          <div className="text-left md:text-right">
            <p className="text-sm font-semibold text-emerald-400 whitespace-nowrap">
              {props.salary}
            </p>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1 md:justify-end">
              <svg
                className="w-3.5 h-3.5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {props.location}
            </p>
          </div>
          <a
            href={props.job_link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-auto md:w-full"
          >
            <button className="w-full text-sm font-semibold text-violet-400 border border-violet-500/50 hover:bg-violet-600 hover:text-white hover:border-violet-600 px-4 sm:px-6 py-2 rounded-lg transition-all whitespace-nowrap">
              Apply Now
            </button>
          </a>
        </div>
      </div>
    </article>
  );
};

export default JobCard;
