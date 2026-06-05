import React from "react";

const stats = [
  { value: "12,000+", label: "Active Jobs" },
  { value: "800+", label: "Companies" },
  { value: "50K+", label: "Candidates Hired" },
  { value: "95%", label: "Match Rate" },
];

const Header = () => {
  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-indigo-600/10 pointer-events-none" />
      <div className="absolute top-10 sm:top-20 left-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 lg:pt-16 pb-8 sm:pb-12 text-center">
        <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-wider sm:tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 sm:px-4 py-1.5 rounded-full mb-4 sm:mb-6 max-w-[90vw]">
          #1 Job Platform for Tech Talent
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl mx-auto px-1">
          Find your dream job in{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
            tech
          </span>
        </h1>
        <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed px-1">
          Browse thousands of curated openings from top companies. Filter by
          role, experience, and location — then apply in one click.
        </p>

        <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel rounded-lg sm:rounded-xl px-3 sm:px-4 py-4 sm:py-5 text-center"
            >
              <p className="text-xl sm:text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
