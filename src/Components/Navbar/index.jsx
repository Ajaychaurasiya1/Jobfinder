import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const navLinks = ["Find Jobs", "Companies", "Salaries", "Resources"];

const Navbar = ({ onSignIn, onSignUp, onPostJob }) => {
  const { user, logOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleSignIn = () => {
    closeMenu();
    onSignIn();
  };

  const handleSignUp = () => {
    closeMenu();
    onSignUp();
  };

  const handlePostJob = () => {
    closeMenu();
    onPostJob();
  };

  const handleSignOut = () => {
    closeMenu();
    logOut();
  };

  const displayName =
    user?.displayName || user?.email?.split("@")[0] || "User";

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="h-14 sm:h-16 flex items-center justify-between gap-4">
          <a
            href="#"
            className="text-lg sm:text-xl font-bold tracking-tight shrink-0"
            onClick={closeMenu}
          >
            <span className="text-violet-400">Job</span>Portal
          </a>

          <ul className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            {navLinks.map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-violet-300 transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            {user ? (
              <>
                <span className="text-sm text-slate-400 max-w-[140px] truncate">
                  Hi, <span className="text-slate-200">{displayName}</span>
                </span>
                <button
                  onClick={handleSignOut}
                  className="text-sm text-slate-400 hover:text-white transition-colors px-3 py-2"
                >
                  Sign Out
                </button>
                <button
                  onClick={handlePostJob}
                  className="text-sm font-semibold bg-violet-600 hover:bg-violet-500 transition-colors px-4 py-2 rounded-lg whitespace-nowrap"
                >
                  Post a Job
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleSignIn}
                  className="text-sm text-slate-400 hover:text-white transition-colors px-4 py-2"
                >
                  Sign In
                </button>
                <button
                  onClick={handleSignUp}
                  className="text-sm font-semibold text-violet-400 border border-violet-500/50 hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-colors px-4 py-2 rounded-lg whitespace-nowrap"
                >
                  Sign Up
                </button>
                <button
                  onClick={handlePostJob}
                  className="text-sm font-semibold bg-violet-600 hover:bg-violet-500 transition-colors px-4 py-2 rounded-lg whitespace-nowrap"
                >
                  Post a Job
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            className="md:hidden p-2 -mr-2 text-slate-400 hover:text-white transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-800 py-4 space-y-4">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    onClick={closeMenu}
                    className="block px-2 py-2.5 text-sm text-slate-300 hover:text-violet-300 hover:bg-slate-800/50 rounded-lg transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-800">
              {user ? (
                <>
                  <p className="px-2 text-sm text-slate-400">
                    Signed in as{" "}
                    <span className="text-slate-200">{displayName}</span>
                  </p>
                  <button
                    onClick={handlePostJob}
                    className="w-full text-sm font-semibold bg-violet-600 hover:bg-violet-500 transition-colors py-2.5 rounded-lg"
                  >
                    Post a Job
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="w-full text-sm text-slate-300 hover:text-white transition-colors py-2.5 rounded-lg border border-slate-700"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleSignIn}
                    className="w-full text-sm text-slate-300 hover:text-white transition-colors py-2.5 rounded-lg border border-slate-700"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={handleSignUp}
                    className="w-full text-sm font-semibold text-violet-400 border border-violet-500/50 hover:bg-violet-600 hover:text-white transition-colors py-2.5 rounded-lg"
                  >
                    Sign Up
                  </button>
                  <button
                    onClick={handlePostJob}
                    className="w-full text-sm font-semibold bg-violet-600 hover:bg-violet-500 transition-colors py-2.5 rounded-lg"
                  >
                    Post a Job
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
