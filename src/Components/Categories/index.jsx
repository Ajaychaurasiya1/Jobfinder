import React from "react";

const categories = [
  { name: "Web Development", count: 3200, icon: "🌐" },
  { name: "Mobile Apps", count: 1800, icon: "📱" },
  { name: "AI / ML", count: 950, icon: "🤖" },
  { name: "DevOps", count: 740, icon: "⚙️" },
  { name: "Design", count: 620, icon: "🎨" },
  { name: "DevRel", count: 280, icon: "🎤" },
];

const Categories = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-white">Browse by Category</h2>
        <p className="text-slate-500 mt-2 text-xs sm:text-sm px-2">
          Explore roles across the most in-demand tech domains
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {categories.map((cat) => (
          <button
            key={cat.name}
            className="glass-panel rounded-lg sm:rounded-xl p-3 sm:p-4 text-center hover:border-violet-500/40 hover:bg-slate-800/60 transition-all group min-h-[100px] sm:min-h-0 flex flex-col items-center justify-center"
          >
            <span className="text-xl sm:text-2xl block mb-1.5 sm:mb-2">{cat.icon}</span>
            <p className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-violet-300 transition-colors leading-tight">
              {cat.name}
            </p>
            <p className="text-[10px] sm:text-xs text-slate-500 mt-1">{cat.count}+ jobs</p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default Categories;
