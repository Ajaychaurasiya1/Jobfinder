import { useState, useMemo, useEffect, useCallback } from "react";
import Navbar from "./Components/Navbar/index";
import Header from "./Components/Header/index";
import Searchbar from "./Components/Searchbar/index";
import Categories from "./Components/Categories/index";
import JobCard from "./Components/Jobcard/index";
import FeaturedCompanies from "./Components/FeaturedCompanies/index";
import Footer from "./Components/Footer/index";
import AuthModal from "./Components/AuthModal/index";
import PostJobModal from "./Components/PostJobModal/index";
import JobDummyData from "./JobDummyData";
import { useAuth } from "./context/AuthContext";
import { getPostedJobs } from "./utils/localAuth";

const initialFilters = {
  role: "",
  type: "",
  location: "",
  experience: "",
};

function App() {
  const { user } = useAuth();
  const [filters, setFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);
  const [postedJobs, setPostedJobs] = useState([]);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState("signin");
  const [postJobModalOpen, setPostJobModalOpen] = useState(false);
  const [pendingPostJob, setPendingPostJob] = useState(false);

  const fetchPostedJobs = useCallback(() => {
    setPostedJobs(getPostedJobs());
  }, []);

  useEffect(() => {
    fetchPostedJobs();
  }, [fetchPostedJobs]);

  useEffect(() => {
    if (user && pendingPostJob) {
      setPostJobModalOpen(true);
      setPendingPostJob(false);
    }
  }, [user, pendingPostJob]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    setAppliedFilters({ ...filters });
  };

  const handleReset = () => {
    setFilters(initialFilters);
    setAppliedFilters(initialFilters);
  };

  const openSignIn = () => {
    setAuthMode("signin");
    setAuthModalOpen(true);
  };

  const openSignUp = () => {
    setAuthMode("signup");
    setAuthModalOpen(true);
  };

  const handlePostJobClick = () => {
    if (user) {
      setPostJobModalOpen(true);
    } else {
      setPendingPostJob(true);
      setAuthMode("signup");
      setAuthModalOpen(true);
    }
  };

  const allJobs = useMemo(
    () => [...postedJobs, ...JobDummyData],
    [postedJobs]
  );

  const filteredJobs = useMemo(() => {
    return allJobs.filter((job) => {
      if (appliedFilters.role && job.title !== appliedFilters.role) return false;
      if (appliedFilters.type && job.type !== appliedFilters.type) return false;
      if (appliedFilters.location && job.location !== appliedFilters.location)
        return false;
      if (
        appliedFilters.experience &&
        job.experience !== appliedFilters.experience
      )
        return false;
      return true;
    });
  }, [allJobs, appliedFilters]);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar
        onSignIn={openSignIn}
        onSignUp={openSignUp}
        onPostJob={handlePostJobClick}
      />

      <AuthModal
        open={authModalOpen}
        onClose={() => {
          setAuthModalOpen(false);
          setPendingPostJob(false);
        }}
        initialMode={authMode}
      />

      <PostJobModal
        open={postJobModalOpen}
        onClose={() => setPostJobModalOpen(false)}
        onJobPosted={fetchPostedJobs}
      />

      <main className="flex-1 w-full">
        <Header />
        <Searchbar
          filters={filters}
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          onReset={handleReset}
        />
        <Categories />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-10 sm:pb-14 w-full">
          <div className="mb-5 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Latest Openings
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {filteredJobs.length} job
              {filteredJobs.length !== 1 ? "s" : ""} found
              {postedJobs.length > 0 && (
                <span> · {postedJobs.length} user-posted</span>
              )}
            </p>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="space-y-3 sm:space-y-4">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} {...job} />
              ))}
            </div>
          ) : (
            <div className="glass-panel rounded-xl p-8 sm:p-12 text-center">
              <p className="text-slate-400 text-base sm:text-lg">
                No jobs match your filters.
              </p>
              <button
                onClick={handleReset}
                className="mt-4 text-sm text-violet-400 hover:text-violet-300 font-medium transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>

        <FeaturedCompanies />
      </main>
      <Footer />
    </div>
  );
}

export default App;
