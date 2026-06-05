import React from "react";

const selectClass =
  "w-full py-3 px-4 bg-slate-800/80 text-slate-200 text-sm sm:text-base font-medium rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-colors cursor-pointer appearance-none";

const Searchbar = ({ filters, onFilterChange, onSearch, onReset }) => {
  const handleChange = (field) => (e) => {
    onFilterChange(field, e.target.value);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 sm:-mt-4">
      <div className="glass-panel rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-2xl shadow-black/40">
        <p className="text-sm font-semibold text-slate-300 mb-3 sm:mb-4">
          Search & Filter Jobs
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <select
            className={selectClass}
            value={filters.role}
            onChange={handleChange("role")}
          >
            <option value="">All Roles</option>
            <option value="iOS Developer">iOS Developer</option>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Backend Engineer">Backend Engineer</option>
            <option value="Android Developer">Android Developer</option>
            <option value="Developer Advocate">Developer Advocate</option>
            <option value="Machine Learning Engineer">
              Machine Learning Engineer
            </option>
            <option value="UI/UX Designer">UI/UX Designer</option>
            <option value="DevOps Engineer">DevOps Engineer</option>
          </select>

          <select
            className={selectClass}
            value={filters.type}
            onChange={handleChange("type")}
          >
            <option value="">All Types</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Contract">Contract</option>
          </select>

          <select
            className={selectClass}
            value={filters.location}
            onChange={handleChange("location")}
          >
            <option value="">All Locations</option>
            <option value="Remote">Remote</option>
            <option value="In-Office">In-Office</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <select
            className={selectClass}
            value={filters.experience}
            onChange={handleChange("experience")}
          >
            <option value="">All Experience</option>
            <option value="Fresher">Fresher</option>
            <option value="Junior Level">Junior Level</option>
            <option value="Mid Level">Mid Level</option>
            <option value="Senior Level">Senior Level</option>
          </select>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:flex sm:flex-wrap gap-3 mt-3">
          <button
            onClick={onSearch}
            className="w-full sm:flex-1 lg:flex-none lg:w-auto bg-violet-600 hover:bg-violet-500 text-white text-sm sm:text-base font-semibold py-3 px-6 sm:px-8 rounded-lg transition-colors"
          >
            Search Jobs
          </button>
          <button
            onClick={onReset}
            className="w-full sm:flex-1 lg:flex-none lg:w-auto text-slate-400 hover:text-white text-sm sm:text-base font-medium py-3 px-6 rounded-lg border border-slate-700 hover:border-slate-500 transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Searchbar;
