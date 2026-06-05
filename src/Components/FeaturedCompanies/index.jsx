import React from "react";

const companies = [
  { name: "Google", openings: 142, color: "from-blue-500/20 to-green-500/20" },
  { name: "Amazon", openings: 218, color: "from-orange-500/20 to-yellow-500/20" },
  { name: "Microsoft", openings: 176, color: "from-cyan-500/20 to-blue-500/20" },
  { name: "Apple", openings: 89, color: "from-slate-500/20 to-slate-400/20" },
  { name: "Meta", openings: 134, color: "from-indigo-500/20 to-violet-500/20" },
  { name: "Netflix", openings: 47, color: "from-red-500/20 to-rose-500/20" },
];

const FeaturedCompanies = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 border-t border-slate-800/60">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">Top Hiring Companies</h2>
          <p className="text-slate-500 mt-1 sm:mt-2 text-xs sm:text-sm">
            Trusted by industry leaders actively recruiting right now
          </p>
        </div>
        <a
          href="#"
          className="text-sm text-violet-400 hover:text-violet-300 font-medium transition-colors shrink-0"
        >
          View all companies →
        </a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {companies.map((company) => (
          <div
            key={company.name}
            className={`glass-panel rounded-lg sm:rounded-xl p-4 sm:p-5 text-center bg-gradient-to-br ${company.color}`}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-base sm:text-lg font-bold text-white mb-2 sm:mb-3">
              {company.name[0]}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-white">{company.name}</p>
            <p className="text-[10px] sm:text-xs text-slate-500 mt-1">
              {company.openings} open roles
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCompanies;
